(function () {
  'use strict';
  var S = window.Statuses, $ = function (id) { return document.getElementById(id); }, cls = 0;
  function el(tag, c, text) { var e = document.createElement(tag); if (c) e.className = c; if (text != null) e.textContent = text; return e; }
  [[0, 'All']].concat(Object.keys(S.CLASSES).map(function (k) { return [Number(k), k + 'xx ' + S.CLASSES[k]]; })).forEach(function (f) {
    var b = el('button', null, f[1]); b.type = 'button'; b.dataset.c = f[0]; b.onclick = function () { cls = f[0]; render(); }; $('filters').appendChild(b);
  });
  var lang = 'express'; try { lang = localStorage.getItem('http-lang') || 'express'; } catch (e) {}
  if (!S.LANGS[lang]) lang = 'express';
  var start = (location.hash || '').replace('#', ''); if (/^\d{3}$/.test(start)) $('q').value = start;
  function card(s) {
    var d = el('article', 'code c' + Math.floor(s.code / 100)); d.id = 'c' + s.code;
    var h = el('h3'); h.appendChild(el('span', 'n', String(s.code))); h.appendChild(el('span', null, s.name)); if (!s.official) h.appendChild(el('span', 'tag', 'unofficial'));
    d.appendChild(h); d.appendChild(el('p', null, s.meaning));
    var dl = el('dl'); [['Common causes', s.causes], ['What to do', s.fix], ['Defined in', s.spec]].forEach(function (x) { dl.appendChild(el('dt', null, x[0])); dl.appendChild(el('dd', null, x[1])); });
    d.appendChild(dl);
    var tags = el('div'); s.tags.forEach(function (t) { var b = el('button', 'tag', t); b.type = 'button'; b.onclick = function () { $('q').value = t; render(); }; tags.appendChild(b); tags.appendChild(document.createTextNode(' ')); }); d.appendChild(tags);
    var det = el('details', 'send'), sum = el('summary', null, 'Send or check this code'), sel = el('select'), pre = el('pre'), cp = el('button', null, 'Copy'), ln = el('button', null, 'Copy link');
    cp.type = ln.type = 'button'; sel.setAttribute('aria-label', 'Language for ' + s.code);
    Object.keys(S.LANGS).forEach(function (k) { var o = el('option', null, S.LANGS[k]); o.value = k; sel.appendChild(o); });
    sel.value = lang; pre.textContent = S.snippet(s.code, lang);
    sel.onchange = function () { lang = sel.value; try { localStorage.setItem('http-lang', lang); } catch (e) {} pre.textContent = S.snippet(s.code, lang); };
    cp.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent); cp.textContent = 'Copied'; };
    ln.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(location.href.split('#')[0] + '#' + s.code); ln.textContent = 'Link copied'; };
    det.appendChild(sum); det.appendChild(sel); det.appendChild(pre); var r = el('div', 'row'); r.appendChild(cp); r.appendChild(ln); det.appendChild(r); d.appendChild(det);
    return d;
  }
  function render() {
    Array.prototype.forEach.call($('filters').children, function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.c) === cls)); });
    var res = S.search($('q').value, { cls: cls || null, officialOnly: $('official').checked }), box = $('list'); box.textContent = '';
    res.forEach(function (s) { box.appendChild(card(s)); });
    $('count').textContent = res.length ? res.length + ' code' + (res.length === 1 ? '' : 's') : 'No codes match. Try a number like 404 or a word like "timeout".';
    var q = $('q').value.trim(); try { history.replaceState(null, '', /^\d{3}$/.test(q) ? '#' + q : location.pathname); } catch (e) {}
  }
  $('q').addEventListener('input', render); $('official').addEventListener('change', render);
  function tab(name) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-panel]'), function (p) { p.hidden = p.dataset.panel !== name; });
    Array.prototype.forEach.call($('tabs').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === name)); });
    if (name === 'quiz' && !q) nextQ();
  }
  Array.prototype.forEach.call($('tabs').children, function (b) { b.onclick = function () { tab(b.dataset.tab); }; });
  // response checker
  function checkRaw() {
    var hops = S.parseResponse($('raw').value), box = $('hops'); box.textContent = '';
    if (!hops.length) { box.appendChild(el('p', 'error', 'No status line found. It should start like "HTTP/1.1 200 OK" or "HTTP/2 404".')); return; }
    if (hops.length > 1) box.appendChild(el('p', 'note', hops.length + ' responses: ' + hops.map(function (x) { return x.code; }).join(' → ')));
    hops.forEach(function (hp, i) {
      var info = S.get(hp.code), d = el('div', 'hop c' + Math.floor(hp.code / 100)), h = el('h3');
      h.appendChild(el('span', 'n', String(hp.code))); h.appendChild(el('span', null, info ? info.name : (hp.reason || 'Unknown code'))); d.appendChild(h);
      if (info) d.appendChild(el('p', null, info.meaning));
      if (hp.headers.location) d.appendChild(el('p', 'note', 'Goes to: ' + hp.headers.location));
      var ws = S.audit(hp, hops), ul = el('ul', ws.length ? 'warn' : 'okl');
      if (!ws.length) ul.appendChild(el('li', null, 'Nothing to fix here.'));
      ws.forEach(function (w) { ul.appendChild(el('li', null, w)); }); d.appendChild(ul);
      if (info) { var b = el('button', null, 'Open ' + hp.code + ' in the guide'); b.type = 'button'; b.onclick = function () { $('q').value = String(hp.code); render(); tab('guide'); }; d.appendChild(b); }
      box.appendChild(d);
    });
  }
  $('checkBtn').onclick = checkRaw;
  $('sampleBtn').onclick = function () { $('raw').value = 'HTTP/1.1 301 Moved Permanently\nLocation: http://www.example.com/\n\nHTTP/1.1 302 Found\nLocation: https://www.example.com/home\n\nHTTP/2 200\ncontent-type: text/html; charset=utf-8\nstrict-transport-security: max-age=63072000'; checkRaw(); };
  // picker
  S.PICK.forEach(function (p, i) { var o = el('option', null, p.situation); o.value = i; $('situation').appendChild(o); });
  function pick() { var p = S.PICK[+$('situation').value], info = S.get(p.code), box = $('pickOut'); box.textContent = ''; var h = el('p', 'pick'); h.appendChild(el('span', 'n c' + Math.floor(p.code / 100), String(p.code))); h.appendChild(document.createTextNode(' ' + info.name)); box.appendChild(h); box.appendChild(el('p', null, p.tip)); box.appendChild(el('pre', null, S.snippet(p.code, lang))); }
  $('situation').addEventListener('change', pick); pick();
  // redirects
  S.REDIRECTS.forEach(function (r) { var tr = el('tr'); [r.code + ' ' + S.get(r.code).name, r.permanent ? 'Yes' : 'No', r.keepsMethod ? 'Yes' : 'No', r.cached ? 'Yes' : 'No', r.use].forEach(function (v) { tr.appendChild(el('td', null, v)); }); $('redirBody').appendChild(tr); });
  // quiz
  var q = null, right = 0, asked = 0;
  function nextQ() {
    q = S.quiz(Math.floor(Math.random() * 4294967295)); $('qCode').textContent = String(q.code); $('qMsg').textContent = ''; var box = $('qOpts'); box.textContent = '';
    q.options.forEach(function (o) { var b = el('button', null, o); b.type = 'button'; b.onclick = function () {
      if (q.done) return; q.done = true; asked++; if (o === q.answer) { right++; b.className = 'right'; $('qMsg').textContent = 'Right. ' + S.get(q.code).meaning; }
      else { b.className = 'wrong'; Array.prototype.forEach.call(box.children, function (x) { if (x.textContent === q.answer) x.className = 'right'; }); $('qMsg').textContent = 'It is ' + q.answer + '. ' + S.get(q.code).meaning; }
      $('qScore').textContent = right + ' of ' + asked + ' right';
    }; box.appendChild(b); });
  }
  $('qNext').onclick = nextQ;
  render();
})();
