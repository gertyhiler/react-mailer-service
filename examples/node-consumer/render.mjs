import assert from 'node:assert/strict';
import { catalog, renderTemplate } from '@email-kit/emails';
import { verificationCode } from '@email-kit/emails/templates/verification-code';
const { html, text } = await renderTemplate(
  catalog,
  'account/auth/verification-code',
  verificationCode.example,
);
assert.ok(html.includes('123456'));
assert.ok(text.includes('10 minutes'));
console.log(text);
