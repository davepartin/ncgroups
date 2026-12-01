import assert from 'node:assert/strict';
import test from 'node:test';
import { OPT_OUT_FOOTER, OPT_OUT_FOOTER_TEXT } from '../server/services/sms-opt-out.js';

test('opt-out footer says STOP applies to all NC texts', () => {
  assert.equal(OPT_OUT_FOOTER_TEXT, 'Reply STOP to opt out of all NC texts');
  assert.equal(OPT_OUT_FOOTER, `\n\n${OPT_OUT_FOOTER_TEXT}`);
  assert.match(OPT_OUT_FOOTER_TEXT, /all NC texts/);
  assert.equal(OPT_OUT_FOOTER_TEXT.length, 37);
  assert.equal(OPT_OUT_FOOTER.length, 39);
});
