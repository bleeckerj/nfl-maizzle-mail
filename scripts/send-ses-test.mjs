#!/usr/bin/env node
import { resolve } from 'node:path';
import process from 'node:process';

import dotenv from 'dotenv';

import { sendSesTestEmail } from '../lib/email-send/ses-test-mailer.mjs';

// The legacy entry takes an HTML file. For a compiled newsletter pair, pass
// --text, --subject and --to, then use the dry-run SHA-256 for the live test.
dotenv.config({ quiet: true });

const DEFAULT_HTML_PATH = 'workflow-test.html';
if (process.argv.includes('--allow-broken-links-for-visual-test')) {
  console.error(
    'Refusing to send: --allow-broken-links-for-visual-test is not permitted for outbound email sends.'
  );
  process.exit(1);
}
const htmlArg = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const htmlPath = resolve(process.cwd(), htmlArg ?? DEFAULT_HTML_PATH);
const skipLinkValidation = process.argv.includes('--skip-link-validation');
const dryRun = process.argv.includes('--dry-run');
const option = (name) => process.argv.slice(2).find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const textArg = option('text');
const expectedRecipient = option('to');
const approvedRevision = option('revision');
const subjectLine = option('subject');

for (const name of ['text', 'to', 'revision', 'subject']) {
  if (process.argv.includes(`--${name}`) || option(name) === '') {
    console.error(`Use --${name}=VALUE for the SES test sender.`);
    process.exit(1);
  }
}
if ((expectedRecipient || approvedRevision) && !textArg) {
  console.error('The --to and --revision options require --text=PATH.');
  process.exit(1);
}

if (skipLinkValidation && !dryRun) {
  console.warn('Skipping rendered HTML link validation for this live SES send by explicit request.');
}

async function main() {
  await sendSesTestEmail({
    htmlPath,
    textPath: textArg ? resolve(process.cwd(), textArg) : undefined,
    expectedRecipient,
    approvedRevision,
    subjectLine,
    preferSubjectLine: Boolean(subjectLine),
    dryRun,
    validateLinks: !skipLinkValidation,
  });
}

main().catch((error) => {
  console.error('Failed to send test email via SES:', error.message || error);
  process.exit(1);
});
