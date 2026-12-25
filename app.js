(function () {
  'use strict';
  var S = window.Statuses, $ = function (id) { return document.getElementById(id); }, cls = 0;
  function el(tag, c, text) { var e = document.createElement(tag); if (c) e.className = c; if (text != null) e.textContent = text; return e; }
  [[0, 'All']].concat(Object.keys(S.CLASSES).map(function (k) { return [Number(k), k + 'xx ' + S.CLASSES[k]]; })).forEach(function (f) {
    var b = el('button', null, f[1]); b.type = 'button'; b.dataset.c = f[0]; b.onclick = function () { cls = f[0]; render(); }; $('filters').appendChild(b);
  });
  var start = (location.hash || '').replace('#', ''); if (/^\d{3}$/.test(start)) $('q').value = start;
  function card(s) {
    var d = el('article', 'code c' + Math.floor(s.code / 100)); d.id = 'c' + s.code;
    var h = el('h3'); h.appendChild(el('span', 'n', String(s.code))); h.appendChild(el('span', null, s.name)); if (!s.official) h.appendChild(el('span', 'tag', 'unofficial'));
    d.appendChild(h); d.appendChild(el('p', null, s.meaning));
    var dl = el('dl'); [['Common causes', s.causes], ['What to do', s.fix], ['Defined in', s.spec]].forEach(function (x) { dl.appendChild(el('dt', null, x[0])); dl.appendChild(el('dd', null, x[1])); });
    d.appendChild(dl);
    var tags = el('div'); s.tags.forEach(function (t) { var b = el('button', 'tag', t); b.type = 'button'; b.onclick = function () { $('q').value = t; render(); }; tags.appendChild(b); tags.appendChild(document.createTextNode(' ')); }); d.appendChild(tags);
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
  render();
})();
