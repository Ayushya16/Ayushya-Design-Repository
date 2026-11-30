/* Applies text edits made in /admin. Edits are matched on the original text and written
   as plain text (never HTML). Add ?original=1 to a page URL to see it without edits. */
(function () {
  var script = document.currentScript;
  var page = (script && script.getAttribute('data-page')) || 'home';
  if (/[?&]original=1\b/.test(location.search)) return;

  var map = null;
  var busy = false;
  var observer = null;
  var norm = function (t) { return t.replace(/\s+/g, ' ').trim(); };
  var has = Object.prototype.hasOwnProperty;

  function apply() {
    if (!map || busy) return;
    busy = true;
    if (observer) observer.disconnect();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || parent.closest('#intro, script, style, textarea, [data-no-edit]')) continue;
      var key = norm(node.nodeValue);
      if (key && has.call(map, key)) {
        var lead = node.nodeValue.match(/^\s*/)[0];
        var trail = node.nodeValue.match(/\s*$/)[0];
        var next = lead + map[key] + trail;
        if (node.nodeValue !== next) node.nodeValue = next;
      }
    }
    if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    busy = false;
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; apply(); });
  }

  fetch('/api/content?page=' + encodeURIComponent(page), { credentials: 'omit' })
    .then(function (r) { return r.ok ? r.json() : { items: {} }; })
    .then(function (data) {
      var items = data && data.items;
      if (!items || !Object.keys(items).length) return;
      map = items;
      observer = new MutationObserver(schedule);
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
      else schedule();
    })
    .catch(function () {});
})();
