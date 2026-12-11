/* ============================================================================
   erik-liquid-glass · glas-biegung.js
   ----------------------------------------------------------------------------
   Echtes Liquid Glass biegt, was dahinter liegt: Text und Kanten unter einem
   Glas-Element dehnen sich am Rand, wie durch den dicken Rand einer Linse.
   Unschärfe allein kann das nicht. Dieses Skript macht es mit einer
   SVG-Verschiebungskarte (feDisplacementMap).

   Sicher gebaut:
   - kein Netzwerk (kein fetch, kein XHR, keine nachgeladenen Dateien),
   - kein Speicher (weder Web-Storage noch Cookies),
   - keine Code-Auswertung zur Laufzeit, kein HTML aus Zeichenketten,
   - die Kopie im Spiegel-Modus nimmt keine Formularwerte, Videos, Audios,
     iframes, Canvas oder Skripte mit und ist für Tastatur und Screenreader
     unsichtbar.

   Zwei Modi, pro Element gewählt:
   1. live (Chromium: Chrome, Edge, Opera, Android-WebView, Electron,
      Tauri unter Windows): Der Filter läuft als backdrop-filter und biegt
      alles dahinter, auch beim Scrollen.
   2. spiegel (alle Browser) für Elemente mit data-biegen-quelle="#id":
      Safari und Firefox können keine url()-Filter in backdrop-filter. Das
      Skript legt deshalb eine Kopie der Quelle ins Glas, hält sie bei jedem
      Frame deckungsgleich und biegt die Kopie mit einem normalen CSS-Filter.
      Für Glas, das ganz über einer bekannten, eher ruhigen Fläche liegt.
   Ohne beides bleibt normales Unschärfe-Glas. Bei "Transparenz reduzieren"
   wird nichts gebogen.

   Benutzung
     <script src="assets/glas-biegung.js" defer></script>
     <nav class="glas" data-biegen>…</nav>
     <div class="glas-klar" data-biegen data-biegen-quelle="#held">…</div>

   Einstellungen als Attribute (alle optional)
     data-biegen="0.8"              Stärke 0–2 (Standard 1, 0 = aus)
     data-biegen-rand="16"          Breite des Randbands in px
                                    (Standard: halber Eckenradius, 8–20)
     data-biegen-blur="4"           Unschärfe nach dem Biegen in px
                                    (Standard 10, bei .glas-klar 0.5)
     data-biegen-farbsaum="0.06"    Farbsaum am Rand 0–0.2 (Standard 0.04)
     data-biegen-zoom="0.05"        leichte Vergrößerung zur Mitte 0–0.2 (Standard 0)
   Das Element bekommt die Klasse .biegt, solange gebogen wird.
   Teile der Quelle mit data-nicht-spiegeln kommen nicht in die Kopie.

   Steuerung
     ErikGlas.aktualisieren()   nach dem Einfügen neuer Glas-Elemente
     ErikGlas.modus(el)         'live', 'spiegel' oder null
     ErikGlas.live              true, wenn der Browser live biegen kann

   Nicht für Elemente, die ständig ihre Größe ändern: Jede neue Größe
   zeichnet die Karte neu.
   ========================================================================== */

(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.ErikGlas) return;                     // nur einmal laden

  var SVG_NS = 'http://www.w3.org/2000/svg';       // nur ein Namensraum, keine Anfrage
  var XLINK_NS = 'http://www.w3.org/1999/xlink';
  var aktive = new Map();                          // Element -> Zustand
  var zaehler = 0;
  var ablage = null;
  var abgleichLaeuft = false;

  /* ---- Fähigkeiten -------------------------------------------------------- */

  function istChromium() {
    var d = navigator.userAgentData;
    if (d && d.brands && d.brands.length) {
      return d.brands.some(function (b) { return b.brand === 'Chromium'; });
    }
    var ua = navigator.userAgent || '';
    // Chrome-Kennung, aber nicht Firefox und nicht die WebKit-Hüllen auf iOS
    return /Chrome\/\d/.test(ua) && !/Firefox|FxiOS|CriOS|EdgiOS/.test(ua);
  }

  var LIVE = istChromium() && !!(window.CSS && CSS.supports) &&
    (CSS.supports('backdrop-filter', 'url(#a)') || CSS.supports('-webkit-backdrop-filter', 'url(#a)'));

  var mqTransparenz = window.matchMedia
    ? window.matchMedia('(prefers-reduced-transparency: reduce)')
    : null;

  function wenigerTransparenz() {
    return (mqTransparenz && mqTransparenz.matches) ||
      document.documentElement.hasAttribute('data-weniger-transparenz');
  }

  /* ---- kleine Helfer ------------------------------------------------------ */

  function zahl(el, name, standard) {
    var v = parseFloat(el.getAttribute(name));
    return isFinite(v) ? v : standard;
  }

  function grenze(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function quelleVon(el) {
    var sel = el.getAttribute('data-biegen-quelle');
    if (!sel) return null;
    var q = null;
    try { q = document.querySelector(sel); } catch (e) { return null; }
    // Die Quelle darf nicht das Glas selbst sein und nicht darin liegen.
    if (!q || q === el || el.contains(q)) return null;
    return q;
  }

  function svgKnoten(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    return n;
  }

  function ablageHolen() {
    if (ablage && ablage.isConnected) return ablage;
    var svg = svgKnoten('svg', { width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    ablage = document.createElementNS(SVG_NS, 'defs');
    svg.appendChild(ablage);
    document.body.appendChild(svg);
    return ablage;
  }

  /* ---- Verschiebungskarte --------------------------------------------------
     Rot = Verschiebung in x, Grün = in y, 128 = keine. Für jeden Pixel wird
     der Abstand zur Kontur eines abgerundeten Rechtecks bestimmt (Kapseln und
     Kreise sind Sonderfälle davon). Im Randband zeigt der Pixel Inhalt von
     weiter innen, an der Kontur am stärksten. */
  function karteZeichnen(b, h, radius, band, zoom) {
    var leinwand = document.createElement('canvas');
    leinwand.width = b;
    leinwand.height = h;
    var ctx = leinwand.getContext('2d');
    var bild = ctx.createImageData(b, h);
    var px = bild.data;
    var hb = b / 2, hh = h / 2;
    var kx = hb - radius, ky = hh - radius;   // Mittelpunkte der Eckkreise

    for (var y = 0; y < h; y++) {
      var my = y + 0.5 - hh;
      var sy = my < 0 ? -1 : 1;
      var qy = Math.abs(my) - ky;
      for (var x = 0; x < b; x++) {
        var mx = x + 0.5 - hb;
        var sx = mx < 0 ? -1 : 1;
        var qx = Math.abs(mx) - kx;
        var abstand, nx, ny;
        if (qx > 0 && qy > 0) {               // in einer runden Ecke
          var l = Math.sqrt(qx * qx + qy * qy);
          abstand = l - radius;
          nx = sx * qx / l;
          ny = sy * qy / l;
        } else if (qx > qy) {                 // an einer senkrechten Seite
          abstand = qx - radius; nx = sx; ny = 0;
        } else {                              // an einer waagerechten Seite
          abstand = qy - radius; nx = 0; ny = sy;
        }

        var vx = 0, vy = 0;
        var innen = -abstand;                 // wie weit innerhalb der Kontur
        if (innen < band) {
          // t: 0 am inneren Ende des Bandes, 1 an der Kontur. Die Potenz
          // macht den Zug außen steil und innen flach, wie bei einem dicken
          // gewölbten Rand.
          var t = 1 - Math.max(0, innen) / band;
          var zug = Math.pow(t, 1.8);
          vx = -nx * zug;                     // nach innen greifen
          vy = -ny * zug;
        }
        if (zoom > 0) {                       // leichte Vergrößerung zur Mitte
          vx -= (mx / hb) * zoom;
          vy -= (my / hh) * zoom;
        }

        var i = (y * b + x) * 4;
        px[i]     = Math.round(128 + grenze(vx, -1, 1) * 127);
        px[i + 1] = Math.round(128 + grenze(vy, -1, 1) * 127);
        px[i + 2] = 128;
        px[i + 3] = 255;
      }
    }
    ctx.putImageData(bild, 0, 0);
    return leinwand.toDataURL('image/png');   // bleibt im Speicher der Seite
  }

  /* ---- SVG-Filter ---------------------------------------------------------- */

  function filterBauen(id, b, h, karte, band, weite, saum) {
    var f = svgKnoten('filter', {
      id: id, x: 0, y: 0, width: b, height: h,
      filterUnits: 'userSpaceOnUse',
      'color-interpolation-filters': 'sRGB'
    });
    var bildKnoten = svgKnoten('feImage', {
      href: karte, x: 0, y: 0, width: b, height: h,
      preserveAspectRatio: 'none', result: 'roh'
    });
    bildKnoten.setAttributeNS(XLINK_NS, 'xlink:href', karte);   // ältere WebKit-Versionen
    f.appendChild(bildKnoten);
    // Karte leicht weichzeichnen, damit der Zug an Ecken und Kapsel-Enden
    // sanft wechselt statt einen dunklen Knoten zu bilden.
    f.appendChild(svgKnoten('feGaussianBlur', {
      in: 'roh', stdDeviation: Math.max(1.5, band * 0.25).toFixed(1), result: 'karte'
    }));

    if (saum > 0) {
      // Farbsaum wie bei einer echten Linse: Rot, Grün und Blau werden
      // unterschiedlich stark gebogen und wieder addiert.
      var kanaele = [
        { k: 'r', m: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { k: 'g', m: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { k: 'b', m: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' }
      ];
      kanaele.forEach(function (c, n) {
        f.appendChild(svgKnoten('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'karte', scale: (weite * (1 - n * saum)).toFixed(2),
          xChannelSelector: 'R', yChannelSelector: 'G', result: 'v' + c.k
        }));
        f.appendChild(svgKnoten('feColorMatrix', {
          in: 'v' + c.k, type: 'matrix', values: c.m, result: 'f' + c.k
        }));
      });
      f.appendChild(svgKnoten('feComposite', {
        in: 'fr', in2: 'fg', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0, result: 'frg'
      }));
      f.appendChild(svgKnoten('feComposite', {
        in: 'frg', in2: 'fb', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0
      }));
    } else {
      f.appendChild(svgKnoten('feDisplacementMap', {
        in: 'SourceGraphic', in2: 'karte', scale: weite,
        xChannelSelector: 'R', yChannelSelector: 'G'
      }));
    }
    return f;
  }

  /* ---- Spiegel-Modus -------------------------------------------------------- */

  // Was nie in die Kopie darf
  var WEG = 'script, iframe, object, embed, video, audio, canvas, [data-biegen], [data-nicht-spiegeln]';

  function kopieSaeubern(kopie) {
    kopie.removeAttribute('id');
    kopie.querySelectorAll(WEG).forEach(function (n) { n.remove(); });
    kopie.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
    kopie.querySelectorAll('[name]').forEach(function (n) { n.removeAttribute('name'); });
    // Formularfelder leeren: keine Eingaben oder Passwörter doppeln
    kopie.querySelectorAll('input, textarea, select').forEach(function (n) {
      n.removeAttribute('value');
      if ('value' in n) { try { n.value = ''; } catch (e) { /* nichts */ } }
      if (n.tagName === 'TEXTAREA') n.textContent = '';
      n.setAttribute('disabled', '');
    });
    kopie.querySelectorAll('a, button, input, select, textarea, [tabindex], [contenteditable]').forEach(function (n) {
      n.setAttribute('tabindex', '-1');
      n.removeAttribute('contenteditable');
    });
    kopie.setAttribute('inert', '');
    kopie.setAttribute('aria-hidden', 'true');
  }

  // Die Kopie verliert ids und hängt an anderer Stelle im Dokument, also
  // greifen Regeln wie "#held h1" oder ".hero p" dort nicht mehr. Darum
  // bekommt jedes Element der Kopie die berechneten Styles seines Originals
  // (ohne ::before/::after). Einmal beim Aufbau; große Quellen kosten Zeit.
  function stileUebernehmen(original, kopie) {
    var o = [original].concat(Array.prototype.slice.call(original.querySelectorAll('*')));
    var k = [kopie].concat(Array.prototype.slice.call(kopie.querySelectorAll('*')));
    if (o.length !== k.length) return;
    for (var i = 0; i < o.length; i++) {
      var ziel = k[i].style;
      if (!ziel) continue;
      var cs = getComputedStyle(o[i]);
      for (var j = 0; j < cs.length; j++) {
        ziel.setProperty(cs[j], cs.getPropertyValue(cs[j]));
      }
      ziel.setProperty('transition', 'none');
      ziel.setProperty('animation', 'none');
    }
  }

  function spiegelBauen(el, quelle) {
    var huelle = document.createElement('div');
    huelle.className = 'eg-spiegel';
    huelle.setAttribute('aria-hidden', 'true');
    var inhalt = document.createElement('div');
    inhalt.className = 'eg-spiegel-inhalt';
    huelle.appendChild(inhalt);

    var kopie = quelle.cloneNode(true);
    stileUebernehmen(quelle, kopie);          // vor dem Säubern: gleiche Struktur nötig
    kopieSaeubern(kopie);
    kopie.style.position = 'absolute';
    kopie.style.left = '0';
    kopie.style.top = '0';
    kopie.style.right = 'auto';
    kopie.style.bottom = 'auto';
    kopie.style.margin = '0';
    kopie.style.boxSizing = 'border-box';
    kopie.style.pointerEvents = 'none';
    inhalt.appendChild(kopie);

    var toenung = document.createElement('div');
    toenung.className = 'eg-toenung';
    toenung.setAttribute('aria-hidden', 'true');

    // Reihenfolge: Kopie unten, Tönung darüber, dann Glanz, Kante, Inhalt.
    el.insertBefore(toenung, el.firstChild);
    el.insertBefore(huelle, el.firstChild);

    // Die eigene Glasfarbe und Unschärfe wandern auf die Tönungs-Ebene.
    el.style.setProperty('background-color', 'transparent');
    el.style.setProperty('background-image', 'none');
    el.style.setProperty('backdrop-filter', 'none');
    el.style.setProperty('-webkit-backdrop-filter', 'none');

    var s = { huelle: huelle, inhalt: inhalt, kopie: kopie, toenung: toenung, quelle: quelle,
              x: NaN, y: NaN, b: NaN, h: NaN };
    abgleichen(el, s);
    return s;
  }

  function abgleichen(el, s) {
    var a = el.getBoundingClientRect();
    var q = s.quelle.getBoundingClientRect();
    var x = q.left - a.left - el.clientLeft;
    var y = q.top - a.top - el.clientTop;
    if (x !== s.x || y !== s.y) {
      s.kopie.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      s.x = x; s.y = y;
    }
    if (q.width !== s.b || q.height !== s.h) {
      s.kopie.style.width = q.width + 'px';
      s.kopie.style.height = q.height + 'px';
      s.b = q.width; s.h = q.height;
    }
  }

  function abgleichStarten() {
    if (abgleichLaeuft) return;
    abgleichLaeuft = true;
    (function schritt() {
      var irgendeiner = false;
      aktive.forEach(function (z, el) {
        if (z.spiegel && el.isConnected && z.spiegel.quelle.isConnected) {
          abgleichen(el, z.spiegel);
          irgendeiner = true;
        }
      });
      if (!irgendeiner) { abgleichLaeuft = false; return; }
      requestAnimationFrame(schritt);
    })();
  }

  /* ---- anwenden und entfernen ----------------------------------------------- */

  var STIL_EIGENSCHAFTEN = ['background-color', 'background-image', 'backdrop-filter', '-webkit-backdrop-filter'];

  function inlineMerken(el) {
    var m = {};
    STIL_EIGENSCHAFTEN.forEach(function (p) {
      m[p] = [el.style.getPropertyValue(p), el.style.getPropertyPriority(p)];
    });
    return m;
  }

  function inlineZurueck(el, m) {
    STIL_EIGENSCHAFTEN.forEach(function (p) {
      if (m && m[p] && m[p][0]) el.style.setProperty(p, m[p][0], m[p][1]);
      else el.style.removeProperty(p);
    });
  }

  function anwenden(el, modus) {
    var r = el.getBoundingClientRect();
    var b = Math.round(r.width), h = Math.round(r.height);
    if (b < 8 || h < 8) return;

    var cs = getComputedStyle(el);
    var radius = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, b / 2, h / 2);
    var klar = el.classList.contains('glas-klar');

    var staerke = grenze(zahl(el, 'data-biegen', 1), 0, 2);
    var band = zahl(el, 'data-biegen-rand', grenze(radius * 0.5 || 12, 8, 20));
    band = grenze(band, 2, Math.min(b, h) * 0.32);   // die Mitte bleibt unverzerrt
    var blur = grenze(zahl(el, 'data-biegen-blur', klar ? 0.5 : 10), 0, 40);
    var saum = grenze(zahl(el, 'data-biegen-farbsaum', 0.04), 0, 0.2);
    var zoom = grenze(zahl(el, 'data-biegen-zoom', 0), 0, 0.2);
    var weite = Math.round(band * 1.2 * staerke);    // größte Verschiebung = weite / 2

    var schluessel = [modus, b, h, radius, band, weite, blur, saum, zoom].join('|');
    var alt = aktive.get(el);
    if (alt && alt.schluessel === schluessel) return;
    if (alt && alt.modus !== modus) { entfernen(el); alt = null; }

    var id = alt ? alt.id : 'eg-biegung-' + (++zaehler);
    var vorher = document.getElementById(id);
    if (vorher) vorher.remove();
    ablageHolen().appendChild(filterBauen(id, b, h, karteZeichnen(b, h, radius, band, zoom), band, weite, saum));

    var wert = 'url(#' + id + ') blur(' + blur + 'px) saturate(170%)';
    var z = {
      schluessel: schluessel, id: id, modus: modus,
      inline: alt ? alt.inline : inlineMerken(el),
      spiegel: alt ? alt.spiegel : null
    };
    if (modus === 'live') {
      el.style.setProperty('backdrop-filter', wert);
      el.style.setProperty('-webkit-backdrop-filter', wert);
    } else {
      if (!z.spiegel) z.spiegel = spiegelBauen(el, quelleVon(el));
      z.spiegel.inhalt.style.filter = wert;
    }
    el.classList.add('biegt');
    aktive.set(el, z);
    if (modus === 'spiegel') abgleichStarten();
  }

  function entfernen(el) {
    var z = aktive.get(el);
    if (!z) return;
    var f = document.getElementById(z.id);
    if (f) f.remove();
    if (z.spiegel) {
      z.spiegel.huelle.remove();
      z.spiegel.toenung.remove();
    }
    inlineZurueck(el, z.inline);
    el.classList.remove('biegt');
    aktive.delete(el);
    if (beobachter) beobachter.unobserve(el);
  }

  function modusFuer(el) {
    if (wenigerTransparenz()) return null;
    if (zahl(el, 'data-biegen', 1) <= 0) return null;
    if (LIVE) return 'live';
    if (quelleVon(el)) return 'spiegel';
    return null;
  }

  var beobachter = typeof ResizeObserver === 'function'
    ? new ResizeObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          var m = modusFuer(e.target);
          if (m) anwenden(e.target, m);
        });
      })
    : null;

  function aktualisieren() {
    // Weggefallene Elemente aufräumen
    aktive.forEach(function (z, el) { if (!el.isConnected) entfernen(el); });

    var an = false;
    document.querySelectorAll('[data-biegen]').forEach(function (el) {
      var m = modusFuer(el);
      if (m) {
        anwenden(el, m);
        if (aktive.has(el)) {
          an = true;
          if (beobachter) beobachter.observe(el);
        }
      } else {
        entfernen(el);
      }
    });
    document.documentElement.classList.toggle('glas-biegung-an', an);
  }

  window.ErikGlas = {
    aktualisieren: aktualisieren,
    modus: function (el) { var z = aktive.get(el); return z ? z.modus : null; },
    live: LIVE
  };

  function start() {
    aktualisieren();
    if (mqTransparenz && mqTransparenz.addEventListener) {
      mqTransparenz.addEventListener('change', aktualisieren);
    }
    // Schriften können die Größe nach dem ersten Layout ändern
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(aktualisieren);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
