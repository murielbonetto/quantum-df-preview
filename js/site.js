// Filtro de publicaciones (mejora progresiva: sin JS la lista completa se ve igual).
(function () {
  var f = document.querySelector('[data-pubfilter]');
  if (!f) return;
  var q = f.querySelector('input'), sel = f.querySelector('select'), cnt = f.querySelector('.count');
  var items = document.querySelectorAll('.publist:not(.thesis) .pub'), blocks = document.querySelectorAll('[data-yearblock]');
  var g = '';
  var m = location.hash.match(/g=(\w+)/); if (m) { g = m[1]; sel.value = g; }
  function apply() {
    var s = q.value.toLowerCase(), n = 0;
    items.forEach(function (li) {
      var ok = (!g || li.dataset.groups.split(' ').indexOf(g) >= 0) && (!s || li.textContent.toLowerCase().indexOf(s) >= 0);
      li.hidden = !ok; if (ok) n++;
    });
    blocks.forEach(function (b) { b.hidden = !b.querySelector('.pub:not([hidden])'); });
    cnt.textContent = n + ' ' + (cnt.dataset.shown || 'shown');
  }
  q.addEventListener('input', apply);
  sel.addEventListener('change', function () { g = sel.value; apply(); });
  apply();
})();

// Cambio de idioma: conserva el ancla (#g=..., #noticia) al pasar a la otra versión.
document.querySelectorAll('a[data-keephash]').forEach(function (a) {
  a.addEventListener('click', function () { if (location.hash) a.href = a.href.split('#')[0] + location.hash; });
});

// Galería: abre la foto en grande (mejora progresiva: sin JS el enlace abre la imagen sola).
(function () {
  var dlg = document.querySelector('dialog.lightbox');
  if (!dlg || !dlg.showModal) return;
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
  var img = dlg.querySelector('img'), i = 0;
  function show(k) { i = (k + links.length) % links.length; img.src = links[i].href; }
  links.forEach(function (a, k) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(k); dlg.showModal(); });
  });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.lb-prev').addEventListener('click', function () { show(i - 1); });
  dlg.querySelector('.lb-next').addEventListener('click', function () { show(i + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
