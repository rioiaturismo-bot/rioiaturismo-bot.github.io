/* Rio IA · atribución de puntos y parceros (30/11/2026)
   Guarda en el celular del cliente el código del QR/link (ej. #IPA-BRQ-RUSSO77 o ?p=PAR-PALETA)
   durante 12 meses. Regla: vale el PRIMER código (el que trajo al cliente).
   Todos los botones de WhatsApp del site reemplazan "📍 SITE" por "📍 CÓDIGO". */
(function () {
  var KEY = "rioia-ref", DAYS = 365, LANGS = { pt: 1, es: 1, en: 1, fr: 1, de: 1, ja: 1, zh: 1 };
  function clean(s) { return String(s || "").replace(/[^A-Za-z0-9_-]/g, "").toUpperCase().slice(0, 24); }
  var now = "";
  try {
    var q = new URLSearchParams(location.search);
    if (q.get("ref") === "reset") { try { localStorage.removeItem(KEY); } catch (e) {} } /* para pruebas: rioiaturismo.com.br/?ref=reset */
    else now = clean(q.get("p") || q.get("ref") || "");
  } catch (e) {}
  if (!now) {
    var h = (location.hash || "").replace(/^#/, "");
    if (h && !LANGS[h.toLowerCase()] && /^[A-Za-z]{2,4}-[A-Za-z0-9_-]{2,20}$/.test(h)) now = clean(h);
  }
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  if (saved && (!saved.c || Date.now() - (+saved.t || 0) > DAYS * 864e5)) saved = null;
  if (!saved && now) {
    saved = { c: now, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  }
  window.rioiaRef = function () { return (saved && saved.c) || now || ""; };
  function fix() {
    var r = window.rioiaRef(); if (!r) return;
    var links = document.querySelectorAll('a[href*="wa.me/5521973236999"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], u = a.getAttribute("href");
      if (u.indexOf("%F0%9F%93%8D%20SITE") > -1) a.setAttribute("href", u.split("%F0%9F%93%8D%20SITE").join("%F0%9F%93%8D%20" + encodeURIComponent(r)));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix); else fix();
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest('a[href*="wa.me/"]'); if (a) fix(); }, true);
})();
