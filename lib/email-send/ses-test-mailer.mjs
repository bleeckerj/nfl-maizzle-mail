import { readFile } from 'node:fs/promises';
import process from 'node:process';

import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

import { assertRenderedSpeculativeJobs } from '../newsletter-core/speculative-job-validation.mjs';
import { validateRenderedHtmlLinks } from '../newsletter-core/index.mjs';
import {
  fingerprintSesTestPayload,
  prepareMultipartTestDelivery,
  verifyMultipartTestLinks,
} from './multipart-test-delivery.mjs';

export function resolveSesTestConfig({ subjectLine, preferSubjectLine = false } = {}) {
  const fromAddress = process.env.SES_FROM;
  const toAddresses = process.env.SES_TO?.split(',').map((entry) => entry.trim()).filter(Boolean) ?? [];
  const region = process.env.AWS_REGION || 'us-west-2';
  const resolvedSubject = preferSubjectLine && subjectLine
    ? subjectLine
    : process.env.SES_SUBJECT || subjectLine || 'Newsletter Test from Maizzle Workflow';

  if (!fromAddress || toAddresses.length === 0) {
    throw new Error('Missing SES_FROM or SES_TO environment variables.');
  }

  return {
    fromAddress,
    toAddresses,
    region,
    subjectLine: resolvedSubject,
  };
}

export async function sendSesTestEmail({
  htmlPath,
  textPath,
  expectedRecipient,
  approvedRevision,
  subjectLine,
  preferSubjectLine = false,
  dryRun = false,
  validateLinks = true,
  logger = console,
} = {}) {
  if (!htmlPath) {
    throw new Error('htmlPath is required for SES test sends.');
  }

  logger.log(`Preparing SES test email from ${htmlPath}`);
  const html = await readFile(htmlPath, 'utf8');
  assertRenderedSpeculativeJobs(html);
  const config = resolveSesTestConfig({ subjectLine, preferSubjectLine });
  let htmlBody = html;
  let textBody;
  if (textPath) {
    if (!validateLinks) throw new Error('Multipart test sends require link validation.');
    const text = await readFile(textPath, 'utf8');
    ({ htmlBody, textBody } = prepareMultipartTestDelivery(html, text, config, expectedRecipient));
  }

  // Construct the actual SES request before the dry-run branch. The revision
  // binds both bodies after substitution and the exact approved addresses.
  const command = new SendEmailCommand({
    Source: config.fromAddress,
    Destination: { ToAddresses: config.toAddresses },
    Message: {
      Subject: { Data: config.subjectLine },
      Body: {
        Html: { Data: htmlBody, Charset: 'UTF-8' },
        ...(textPath ? { Text: { Data: textBody, Charset: 'UTF-8' } } : {}),
      },
    },
  });
  const revision = textPath && fingerprintSesTestPayload(command.input);
  if (textPath && !dryRun && approvedRevision !== revision) {
    throw new Error('Live multipart tests require the approved --revision from a dry run of this exact payload.');
  }
  logger.log(
    `SES test target: ${config.toAddresses.length} recipient(s), region ${config.region}, subject "${config.subjectLine}"`,
  );
  if (textPath) {
    const checks = await verifyMultipartTestLinks({ htmlBody, textBody });
    logger.log(`Verified ${checks.destinations} public destinations and ${checks.images} hosted images in both MIME alternatives.`);
    logger.log(`Sender: ${config.fromAddress}\nRecipient: ${config.toAddresses[0]}\nText: ${textPath}`);
    logger.log(`Multipart payload SHA-256: ${revision}`);
  } else if (validateLinks) {
    logger.log('Validating rendered HTML links before SES send');
    await validateRenderedHtmlLinks(htmlBody, { logger });
  } else {
    logger.log('Skipping rendered HTML link validation');
  }

  if (dryRun) {
    logger.log(
      `Dry run: ${htmlPath} is ready to send to ${config.toAddresses.join(', ')} via SES (${config.region}) with subject "${config.subjectLine}".`,
    );
    return { ...config, htmlPath, ...(textPath ? { textPath, revision } : {}), dryRun: true };
  }

  logger.log('Sending test email via SES');
  // A failed or timed-out multipart submission requires reconciliation
  // before a retry. Keep the legacy credential precedence for HTML callers.
  const clientConfig = { region: config.region, ...(textPath ? { maxAttempts: 1 } : {}) };
  if (!textPath && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
    clientConfig.credentials = {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    };
  }
  const client = new SESClient(clientConfig);
  const { MessageId: messageId } = await client.send(command);
  if (textPath) {
    logger.log(`SES accepted ${htmlPath} for ${config.toAddresses.join(', ')} (${config.region}). Message ID: ${messageId || 'unavailable'}.`);
  } else {
    logger.log(`Sent ${htmlPath} to ${config.toAddresses.join(', ')} via SES (${config.region}).`);
  }
  return { ...config, htmlPath, ...(textPath ? { textPath, revision } : {}), messageId, dryRun: false };
}
