import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { SESClient } from '@aws-sdk/client-ses';

import { sendSesTestEmail } from '../../lib/email-send/ses-test-mailer.mjs';
import { fingerprintSesTestPayload, verifyMultipartTestLinks } from '../../lib/email-send/multipart-test-delivery.mjs';

test('the guarded SES path sends one UTF-8 HTML and text pair matching the dry-run revision', async (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), 'ses-multipart-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const htmlPath = path.join(directory, 'issue.html');
  const textPath = path.join(directory, 'issue.txt');
  const html = '<a href="https://example.com/read">Read</a><img src="https://example.com/ad.png" alt="Ad"><a href="[unsubscribe]">Unsubscribe</a>';
  const text = 'Café\n\nhttps://example.com/read\n\nUnsubscribe\n[unsubscribe]\n';
  writeFileSync(htmlPath, html);
  writeFileSync(textPath, text);
  const env = { SES_FROM: 'sender@example.com', SES_TO: 'review@example.com' };
  const configBefore = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => {
    for (const [key, value] of Object.entries(configBefore)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  t.mock.method(globalThis, 'fetch', async (url) => new Response(null, {
    status: 200, headers: { 'content-type': url.pathname.endsWith('.png') ? 'image/png' : 'text/html' },
  }));
  const send = t.mock.method(SESClient.prototype, 'send', async () => ({ MessageId: 'ses-test-1' }));
  const options = {
    htmlPath,
    textPath,
    expectedRecipient: env.SES_TO,
    subjectLine: '[TEST] Strategic Signals No. 1',
    preferSubjectLine: true,
    logger: { log() {} },
  };

  const dry = await sendSesTestEmail({ ...options, dryRun: true });
  assert.match(dry.revision, /^[a-f0-9]{64}$/);
  assert.equal(send.mock.callCount(), 0);
  await assert.rejects(sendSesTestEmail({ ...options, approvedRevision: 'different' }), /exact payload/);
  await assert.rejects(sendSesTestEmail({ ...options, dryRun: true, validateLinks: false }), /require link validation/);
  await assert.rejects(sendSesTestEmail({ ...options, dryRun: true, expectedRecipient: 'other@example.com' }), /only address in SES_TO/);

  const delivered = await sendSesTestEmail({ ...options, approvedRevision: dry.revision });
  assert.equal(delivered.messageId, 'ses-test-1');
  assert.equal(send.mock.callCount(), 1);
  const { input } = send.mock.calls[0].arguments[0];
  assert.deepEqual(input.Destination.ToAddresses, [env.SES_TO]);
  assert.equal(input.Source, env.SES_FROM);
  assert.equal(input.Message.Subject.Data, options.subjectLine);
  assert.equal(fingerprintSesTestPayload(input), dry.revision);
  const optOut = 'mailto:sender@example.com?subject=Newsletter%20test%20unsubscribe';
  assert.deepEqual(input.Message.Body, {
    Html: { Data: html.replace('[unsubscribe]', optOut), Charset: 'UTF-8' },
    Text: { Data: text.replace('[unsubscribe]', optOut), Charset: 'UTF-8' },
  });

  // Older callers still get their original HTML body without a Text member.
  await sendSesTestEmail({ htmlPath, validateLinks: false, logger: options.logger });
  assert.deepEqual(send.mock.calls[1].arguments[0].input.Message.Body, { Html: { Data: html, Charset: 'UTF-8' } });
});

test('multipart link validation rejects broken, private, and mismatched destinations', async () => {
  const checkUrl = async () => ({ valid: false, status: 404 });
  await assert.rejects(verifyMultipartTestLinks({
    htmlBody: '<a href="https://example.com/read">Read</a>', textBody: 'https://example.com/read',
  }, { checkUrl }), /HTTP 404/);
  await assert.rejects(verifyMultipartTestLinks({
    htmlBody: '<a href="https://example.com/read">Read</a>', textBody: 'https://example.com/different',
  }, { checkUrl }), /missing from the matching HTML/);
  await assert.rejects(verifyMultipartTestLinks({
    htmlBody: '<img src="http://192.168.1.20/a.png">', textBody: 'Ad',
  }, { checkUrl }), /public HTTPS URL/);
});
