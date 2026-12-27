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

test('read curl -I output and audit it', () => {
  const raw = 'HTTP/1.1 301 Moved Permanently\r\nLocation: http://www.example.com/\r\n\r\nHTTP/1.1 302 Found\r\nlocation: https://www.example.com/home\r\n\r\nHTTP/2 200\r\ncontent-type: text/html; charset=utf-8\r\nstrict-transport-security: max-age=63072000\r\nSet-Cookie: a=1\r\nset-cookie: b=2\r\n';
  const hops = S.parseResponse(raw);
  assert.deepEqual(hops.map(h => h.code), [301, 302, 200]);
  assert.equal(hops[2].version, 'HTTP/2'); assert.equal(hops[2].headers['set-cookie'], 'a=1, b=2');
  const a0 = S.audit(hops[0], hops);
  assert.ok(a0.some(w => /http:\/\//.test(w)) && a0.some(w => /2 redirects/.test(w)));
  assert.ok(S.audit(hops[1], hops).some(w => /temporary/.test(w)));
  const a2 = S.audit(hops[2], hops);
  assert.ok(a2.some(w => /nosniff/.test(w)) && a2.some(w => /Cache-Control/.test(w)) && !a2.some(w => /Strict/.test(w)));
  assert.ok(S.audit(S.parseResponse('HTTP/1.1 429 Too Many Requests')[0]).some(w => /Retry-After/.test(w)));
  assert.ok(S.audit(S.parseResponse('HTTP/1.1 302 Found')[0]).some(w => /Location/.test(w)));
  assert.deepEqual(S.audit(S.parseResponse('HTTP/1.1 404 Not Found\ncache-control: no-store')[0]), []);
});

test('snippets, picker, quiz', () => {
  assert.equal(S.snippet(301, 'express'), "res.redirect(301, 'https://example.com/new-page');");
  assert.equal(S.snippet(404, 'php'), 'http_response_code(404);');
  assert.match(S.snippet(308, 'nginx'), /return 308 https:/);
  assert.equal(S.snippet(204, 'flask'), "return '', 204");
  for (const l of Object.keys(S.LANGS)) assert.ok(S.snippet(500, l));
  assert.ok(S.PICK.every(p => S.get(p.code)));
  assert.deepEqual(S.REDIRECTS.map(r => r.code), [301, 302, 303, 307, 308]);
  const q = S.quiz(42); assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4); assert.ok(q.options.includes(q.answer));
  assert.equal(S.get(q.code).name, q.answer); assert.deepEqual(S.quiz(42), q);
});
