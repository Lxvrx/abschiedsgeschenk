'use strict';

// Die Namen entsprechen den Dateinamen und den bisherigen QR-Codes.
const ids = ['michaela', 'angelika', 'ina', 'maggie', 'anke',
             'nadine', 'natalia', 'sinka', 'steffi', 'jeannette'];
const parameter = (new URLSearchParams(location.search).get('id') || 'maggie').trim().toLowerCase();
const id = parameter === 'jeanette' ? 'jeannette' : parameter;
const element = key => document.getElementById(key);
const info = element('info');
const hinweis = element('hinweis');

if (ids.includes(id)) {
  zeigeKarte(id);
} else {
  info.textContent = 'Bitte öffne deine persönliche Karte über den QR-Code.';
}

function zeigeKarte(id) {
  const name = id === 'jeannette' ? 'Jeanette' : id[0].toUpperCase() + id.slice(1);
  const version = id === 'jeannette' ? '?v=25' : '';
  const bild = element('karte');
  document.title = bild.alt = 'Eine Sternenkarte für ' + name;
  bild.onload = () => {
    info.hidden = true;
    bild.hidden = false;
  };
  bild.onerror = () => {
    bild.onerror = () => { info.textContent = 'Bitte öffne die PDF unten.'; };
    bild.src = 'bilder/' + id + '.png' + version;
  };
  bild.src = 'bilder/' + id + '.svg' + version;

  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  element('aktionen').hidden = false;
  hinweis.textContent = ios
    ? 'Im Teilen-Menü „Bild sichern“ oder „In Dateien sichern“ wählen.'
    : 'Deine Karte wird im Download-Ordner gespeichert.';
  einrichten('png', 'bilder/' + id + '.png' + version, name, 'image/png', ios);
  einrichten('pdf', 'pdf/' + id + '.pdf' + version, name, 'application/pdf', ios);
}

async function einrichten(typ, pfad, name, mime, ios) {
  const taste = element(typ);
  const status = element('status-' + typ);
  const dateiname = name + '-Abschiedskarte.' + typ;
  if (!ios) {
    taste.href = pfad;
    taste.download = dateiname;
    return;
  }
  const titel = typ === 'png' ? 'Bild' : 'PDF';
  const fallback = () => {
    taste.removeAttribute('aria-disabled');
    taste.onclick = null;
    taste.href = pfad;
    taste.target = '_blank';
    taste.rel = 'noopener';
    taste.lastChild.textContent = titel + ' öffnen';
    status.textContent = typ === 'png'
      ? 'Bild öffnen und gedrückt halten, dann in Fotos sichern.'
      : 'PDF öffnen und über „Teilen“ in Dateien sichern.';
    hinweis.textContent = 'Falls nötig, öffne die Karte direkt in Safari.';
  };

  // Erst vorbereiten, dann direkt im Tipp-Ereignis das Teilen-Menü aufrufen.
  if (!navigator.share || !navigator.canShare || location.protocol === 'file:') {
    fallback();
    return;
  }
  taste.setAttribute('aria-disabled','true');
  status.textContent = titel + ' wird vorbereitet …';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const antwort = await fetch(pfad, {signal:controller.signal});
    if (!antwort.ok) throw new Error('Datei fehlt');
    const daten = await antwort.arrayBuffer();
    const signatur = typ === 'pdf' ? [37,80,68,70,45] : [137,80,78,71,13,10,26,10];
    const bytes = new Uint8Array(daten);
    if (!signatur.every((wert,i) => bytes[i] === wert)) throw new Error('Falscher Dateityp');
    const datei = new File([daten],dateiname,{type:mime});
    const freigabe = {files:[datei]};
    if (!navigator.canShare(freigabe)) return fallback();
    taste.href = pfad;
    taste.removeAttribute('aria-disabled');
    status.textContent = '';
    taste.onclick = async event => {
      event.preventDefault();
      try {
        await navigator.share(freigabe);
      } catch (error) {
        if (error.name !== 'AbortError') fallback();
      }
    };
  } catch {
    fallback();
  } finally {
    clearTimeout(timer);
  }
}
