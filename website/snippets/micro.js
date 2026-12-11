/* Optimaa micro-interactions, shared by every page. Styles in /micro.css.
   - press: anything you can press sinks ~3px and springs back (pointer and keyboard)
   - haptics: a short tick on touch devices that support it, for buttons
   - arrows: arrow icons lean the way they point on hover
   - forms: a field that fails validation shakes; checkboxes and switches pop
   - articles: a reading-progress line and copyable section links
   - optimaaTip(el, text): a small confirmation bubble any page can call
   Nothing here changes what a control does; it only answers the user faster. */
(function () {
  'use strict';
  if (window.__optimaaMicro) return;
  window.__optimaaMicro = true;

  var doc = document, root = doc.documentElement;
  var isReactPage = !!doc.getElementById('root');
  var PRESS = 'button, a[href], [role="button"], [role="tab"], [role="menuitem"], [role="switch"], summary, input[type="submit"], input[type="button"], input[type="reset"], label[for]';

  function pressTarget(el) {
    var t = el && el.closest ? el.closest(PRESS) : null;
    if (!t || t.disabled || t.getAttribute('aria-disabled') === 'true' || t.closest('[data-no-press]')) return null;
    return t;
  }

  // ---------- 1. Press ----------
  var down = null;
  function press(t) {
    var r = t.getBoundingClientRect();
    if (!r.width || r.width > 900) return;
    var big = Math.max(r.width, r.height);
    t.style.setProperty('--mi-s', String(1 - Math.min(0.04, 6 / big)));
    t.classList.add('mi-pressable');
    t.classList.add('mi-down');
    down = t;
  }
  function release() { if (down) { down.classList.remove('mi-down'); down = null; } }
  doc.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    var t = pressTarget(e.target);
    if (t) press(t);
  }, { passive: true, capture: true });
  ['pointerup', 'pointercancel', 'dragstart'].forEach(function (n) { doc.addEventListener(n, release, { passive: true, capture: true }); });
  window.addEventListener('blur', release);
  doc.addEventListener('keydown', function (e) {
    if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
    var t = pressTarget(e.target);
    if (!t || t !== e.target) return;
    press(t);
    setTimeout(release, 110);
  }, true);

  // ---------- 2. Haptics on touch (Android browsers; others ignore it) ----------
  var lastPointer = 'mouse';
  doc.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; }, { passive: true, capture: true });
  doc.addEventListener('click', function (e) {
    if (lastPointer !== 'touch' || !navigator.vibrate) return;
    var t = pressTarget(e.target);
    if (t && t.tagName !== 'A') { try { navigator.vibrate(6); } catch (err) { /* blocked */ } }
  }, true);

  // ---------- 3. Arrows lean the way they point ----------
  var DIRS = [
    [/lucide-(arrow-up-right|move-up-right|external-link|square-arrow-out-up-right)\b/, 'ur'],
    [/lucide-(arrow-right|chevron-right|chevrons-right|move-right)\b/, 'r'],
    [/lucide-(arrow-left|chevron-left)\b/, 'l'],
    [/lucide-(arrow-down|chevron-down)\b/, 'd']
  ];
  var TEXT = { '→': 'r', '↗': 'ur', '←': 'l', '↓': 'd' };
  function tagArrows(scope) {
    var svgs = scope.querySelectorAll('a svg, button svg');
    for (var i = 0; i < svgs.length; i++) {
      var s = svgs[i];
      if (s.hasAttribute('data-dir')) continue;
      var cls = s.getAttribute('class') || '';
      for (var j = 0; j < DIRS.length; j++) if (DIRS[j][0].test(cls)) { s.setAttribute('data-dir', DIRS[j][1]); break; }
      if (!s.hasAttribute('data-dir')) s.setAttribute('data-dir', '');
    }
    // Text arrows ("Read the post →") on static pages only: React owns its text nodes.
    if (isReactPage) return;
    var links = scope.querySelectorAll('a, button');
    for (var k = 0; k < links.length; k++) {
      var a = links[k];
      if (a.__miText) continue;
      a.__miText = true;
      var walker = doc.createTreeWalker(a, NodeFilter.SHOW_TEXT);
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var m = /[→↗←↓]/.exec(node.nodeValue);
        if (!m || (node.parentNode && node.parentNode.classList && node.parentNode.classList.contains('mi-arrow'))) return;
        var after = node.splitText(m.index), rest = after.splitText(1);
        var span = doc.createElement('span');
        span.className = 'mi-arrow'; span.setAttribute('data-dir', TEXT[m[0]]); span.setAttribute('aria-hidden', 'true');
        span.style.display = 'inline-block';
        span.textContent = m[0];
        after.parentNode.replaceChild(span, after);
        void rest;
      });
    }
  }

  // ---------- 4. Forms ----------
  doc.addEventListener('invalid', function (e) {
    var f = e.target;
    if (!f || !f.classList) return;
    f.classList.remove('mi-shake'); void f.offsetWidth; f.classList.add('mi-shake');
    setTimeout(function () { f.classList.remove('mi-shake'); }, 400);
  }, true);
  doc.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'INPUT' || (t.type !== 'checkbox' && t.type !== 'radio')) return;
    t.classList.remove('mi-pop'); void t.offsetWidth; t.classList.add('mi-pop');
    setTimeout(function () { t.classList.remove('mi-pop'); }, 300);
  }, true);

  // ---------- 5. Confirmation bubble ----------
  window.optimaaTip = function (el, text) {
    var r = el.getBoundingClientRect(), tip = doc.createElement('div');
    tip.className = 'mi-tip'; tip.setAttribute('role', 'status'); tip.textContent = text;
    tip.style.left = Math.round(r.left + r.width / 2) + 'px';
    tip.style.top = Math.max(8, Math.round(r.top - 34)) + 'px';
    doc.body.appendChild(tip);
    setTimeout(function () { tip.remove(); }, 1400);
  };
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-copy]');
    if (!t || !navigator.clipboard) return;
    navigator.clipboard.writeText(t.getAttribute('data-copy')).then(function () { window.optimaaTip(t, t.getAttribute('data-copied') || 'Copied'); });
  });

  // ---------- 6. Articles: reading progress and section links ----------
  function article() {
    var a = doc.querySelector('article');
    if (!a || !a.querySelector('h1') || isReactPage) return;
    var bar = doc.createElement('div');
    bar.className = 'mi-progress'; bar.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(bar);
    var q = 0;
    function update() {
      q = 0;
      var r = a.getBoundingClientRect(), total = r.height - innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.setProperty('--mi-p', p.toFixed(4));
    }
    addEventListener('scroll', function () { if (!q) q = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update);
    update();

    var hs = a.querySelectorAll('h2[id], h3[id]');
    for (var i = 0; i < hs.length; i++) {
      (function (h) {
        var b = doc.createElement('button');
        b.type = 'button'; b.className = 'mi-anchor'; b.textContent = '#';
        b.setAttribute('aria-label', 'Copy a link to the section ' + h.textContent.trim());
        b.addEventListener('click', function () {
          var url = location.origin + location.pathname + '#' + h.id;
          history.replaceState(null, '', '#' + h.id);
          var done = function () { window.optimaaTip(b, 'Link copied'); };
          if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, done); else done();
        });
        h.appendChild(b);
      })(hs[i]);
    }
  }

  function boot() {
    tagArrows(doc);
    article();
    var pending = 0;
    new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () { pending = 0; tagArrows(doc); });
    }).observe(doc.body, { childList: true, subtree: true });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot); else boot();
  void root;
})();
