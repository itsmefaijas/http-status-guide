const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const S = require('../statuses.js');
// RFC 9110 renamed these two; Node still uses the older names
const RENAMED = { 413: 'Payload Too Large', 422: 'Unprocessable Entity' };

test('every Node status code is covered with a matching name', () => {
  for (const [code, name] of Object.entries(http.STATUS_CODES)) {
    const s = S.get(code); assert.ok(s, 'missing ' + code);
    assert.equal(RENAMED[code] || s.name, name, code);
  }
});

test('records are complete and unique', () => {
  const seen = new Set();
  for (const s of S.LIST) {
    assert.ok(!seen.has(s.code)); seen.add(s.code);
    for (const k of ['name', 'meaning', 'causes', 'fix', 'spec']) assert.ok(s[k].length >= 2, s.code + ' ' + k);
  }
});

test('search', () => {
  assert.deepEqual(S.search('40').map(s => s.code).slice(0, 3), [400, 401, 402]);
  assert.ok(S.search('5xx').every(s => s.code >= 500));
  assert.deepEqual(S.search('cookies').map(s => s.code), [400, 431]);
  assert.ok(S.search('', { cls: 3 }).every(s => s.cls === 'Redirection'));
  assert.ok(S.search('cloudflare', { officialOnly: true }).every(s => s.official && s.code < 520));
});
