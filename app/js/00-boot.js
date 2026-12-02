// Aplica el tema guardado antes del primer dibujo (evita el destello blanco). Se carga en <head>.
'use strict';
try {
  var t = window.Android ? Android.preference('theme-cache') : localStorage.getItem('mq-theme-cache');
  if (t) {
    var r = document.documentElement;
    r.dataset.theme = t === 'light' ? 'light' : 'dark';
    if (t === 'amoled') r.classList.add('amoled');
  }
} catch (e) {}
