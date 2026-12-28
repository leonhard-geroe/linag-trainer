"use strict";
/* LinAG 1: Schnelltest und Prüfungssimulation.
   Daten: data/kap*.js (Aufgaben), data/stoff.js (Nachschlagen), data/sections.js (Abschnitte, Stoffstand). */

const BUCHSTABEN = ["A", "B", "C"];
const ABSCHNITTE = SECTIONS.map(s => s[0]);
const TITEL = Object.fromEntries(SECTIONS);
const rang = sec => ABSCHNITTE.indexOf(sec);
const kapitelVon = sec => sec.split(".")[0];
const KAPITEL = [...new Set(ABSCHNITTE.map(kapitelVon))];

// ---------- Fragen ----------
// Jede Teilaussage ist im Schnelltest eine eigene Frage. Die Kennung (z. B. p250117-7-B) ist der
// Schlüssel für den gespeicherten Fortschritt und darf sich nicht ändern.
const FRAGEN = [];
for (const a of AUFGABEN) a.s.forEach((x, i) =>
  FRAGEN.push({ art: "wf", id: `${a.id}-${BUCHSTABEN[i]}`, sec: x.sec || a.sec, a, text: x.t, loesung: x.a, warum: x.w, tipp: x.h }));
for (const m of MC) FRAGEN.push({ art: "mc", id: m.id, sec: m.sec, m, warum: m.w, tipp: m.h });
const FRAGE = Object.fromEntries(FRAGEN.map(f => [f.id, f]));
const AUFGABE = Object.fromEntries(AUFGABEN.map(a => [a.id, a]));

// Prüfungsaufgaben wiederholen sich. "fam" verbindet ähnliche Aufgaben, "auch" nennt weitere Termine mit fast gleicher Aufgabe.
const terminVon = a => (/^Prüfung (\S+)/.exec(a.src) || [])[1];
const alsZahl = t => t.split(".").reverse().reduce((z, x) => z * 100 + +x, 0);
function weitereTermine(a) {
  const verwandt = a.fam ? AUFGABEN.filter(b => b.fam === a.fam) : [a];
  const alle = new Set(verwandt.flatMap(b => [terminVon(b), ...(b.auch || [])]));
  alle.delete(terminVon(a));
  return [...alle].filter(Boolean).sort((x, y) => alsZahl(x) - alsZahl(y));
}
// Wie wichtig eine Aufgabe für die Prüfung ist: selbst geschriebene 1, Prüfungsaufgaben 2, mit jeder Wiederholung mehr.
const GEWICHT = Object.fromEntries(AUFGABEN.map(a => [a.id, terminVon(a) ? 2 + Math.min(weitereTermine(a).length, 3) : 1]));

// ---------- Speicher ----------
const SCHLUESSEL = "linag.v1";
const DB = { prog: {}, stand: STAND_DEFAULT, off: [], exams: [], flag: {}, mc: true };
try { Object.assign(DB, JSON.parse(localStorage.getItem(SCHLUESSEL)) || {}); } catch (e) { /* leer oder unlesbar: neu beginnen */ }
if (rang(DB.stand) < 0) DB.stand = STAND_DEFAULT;
function speichern() { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(DB)); } catch (e) { /* Speicher voll oder gesperrt */ } }
// Ist die App zweimal offen (Browser und installiert), lädt die andere den neuen Stand, statt ihn später zu überschreiben.
addEventListener("storage", e => { if (e.key === SCHLUESSEL) location.reload(); });
// Kommt mit einem Update neuer Stoff dazu, rückt der eigene Stand mit (nur nach vorne).
if (DB.lastDefault !== STAND_DEFAULT) {
  if (rang(STAND_DEFAULT) > rang(DB.stand)) DB.stand = STAND_DEFAULT;
  DB.lastDefault = STAND_DEFAULT;
  speichern();
}

const behandelt = sec => rang(sec) >= 0 && rang(sec) <= rang(DB.stand);
const gewaehlt = sec => behandelt(sec) && !DB.off.includes(sec);
const istSicher = f => (DB.prog[f.id]?.box || 0) >= 2;
const istFehler = f => { const p = DB.prog[f.id]; return !!p && p.bad > 0 && p.box < 2; };
const offeneFehler = () => FRAGEN.filter(f => gewaehlt(f.sec) && (DB.mc || f.art === "wf") && istFehler(f));

// ergebnis: 1 richtig, 0 falsch, 2 weiß nicht. Mit Tipp gelöst zählt, macht aber noch nicht „sicher“.
function merken(id, ergebnis, mitTipp) {
  const p = DB.prog[id] || (DB.prog[id] = { box: 0, seen: 0, ok: 0, bad: 0, t: 0 });
  p.seen++; p.t = Date.now();
  if (ergebnis === 1) { p.ok++; if (!mitTipp) p.box = Math.min(p.box + 1, 5); }
  else { p.bad++; p.box = 0; }
}

// Mindestens jede dritte Frage wiederholt etwas, das zuletzt nicht gesessen ist. Richtig Beantwortetes kommt erst nach
// einer Pause wieder, die mit jedem Mal länger wird. Was in Prüfungen oft vorkam, wird bevorzugt.
const PAUSE = [0, 8, 24, 72, 168, 336]; // Stunden, je nach box
const sitztNicht = f => { const p = DB.prog[f.id]; return !!p && p.seen > 0 && p.box === 0; };
function bedarf(f) {
  const p = DB.prog[f.id];
  const erholt = p && p.box ? Math.min(1, Math.max(.02, (Date.now() - (p.t || 0)) / 36e5 / PAUSE[p.box])) : 1;
  const grund = !p || !p.seen ? 3 : p.box === 0 ? 8 : 4 / 2 ** p.box * erholt;
  return grund * (f.art === "mc" ? .6 : .8 + .2 * GEWICHT[f.a.id]);
}
let zuletzt = [];
function naechsteFrage(vorrat) {
  const gesperrt = zuletzt.slice(0, Math.min(6, Math.floor(vorrat.length / 2))); // nie dieselbe Frage zweimal hintereinander
  const kandidaten = vorrat.filter(f => !gesperrt.includes(f.id));
  const summe = liste => liste.reduce((z, f) => z + bedarf(f), 0);
  const fehler = kandidaten.filter(sitztNicht), rest = kandidaten.filter(f => !sitztNicht(f));
  const anteil = !fehler.length ? 0 : !rest.length ? 1 : Math.max(1 / 3, summe(fehler) / summe(kandidaten));
  const topf = Math.random() < anteil ? fehler : rest;
  let r = Math.random() * summe(topf);
  const f = topf.find(x => (r -= bedarf(x)) <= 0) || topf[topf.length - 1];
  if (f) zuletzt = [f.id, ...zuletzt].slice(0, 6);
  return f;
}

// Zieht n verschiedene Aufgaben, wichtige eher, und nie zwei aus derselben Familie.
function ziehen(liste, n, gewicht) {
  const reihenfolge = liste.map(a => [Math.random() ** (1 / gewicht(a)), a]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
  const familien = new Set(), gezogen = [], rest = [];
  for (const a of reihenfolge) {
    if (gezogen.length === n) break;
    if (a.fam && familien.has(a.fam)) { rest.push(a); continue; }
    familien.add(a.fam);
    gezogen.push(a);
  }
  return [...gezogen, ...rest].slice(0, n);
}
function mischen(liste) {
  const a = liste.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- Text mit Formeln ----------
const MAKROS = {
  "\\R": "\\mathbb{R}", "\\Q": "\\mathbb{Q}", "\\Z": "\\mathbb{Z}", "\\N": "\\mathbb{N}", "\\C": "\\mathbb{C}",
  "\\Rang": "\\operatorname{Rang}", "\\Bild": "\\operatorname{Bild}", "\\GL": "\\mathrm{GL}", "\\id": "\\mathrm{id}",
  "\\sgn": "\\operatorname{sgn}", "\\ch": "\\operatorname{char}", "\\m": "\\begin{pmatrix}#1\\end{pmatrix}",
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const formelCache = new Map();
function formel(tex) {
  if (!formelCache.has(tex)) {
    const html = katex.renderToString(tex, { throwOnError: false, macros: { ...MAKROS } });
    // Kurze Formeln und einzelne Matrizen bleiben in einer Zeile, sonst steht „det A =“ allein am Zeilenende.
    const matrizen = tex.split("\\m{").length - 1;
    const laenge = tex.replace(/\\m\{[^}]*\}/g, "").replace(/\\(dim|ker|det|min|max|sgn|ch|id|GL|Rang|Bild)(?![a-zA-Z])/g, "$1").replace(/\\[a-zA-Z]+\s?/g, "x").replace(/[\s{}_^\\]/g, "").length;
    const klassen = [laenge <= (matrizen ? 8 : 18) && matrizen < 2 && "nb", matrizen && "matrix"].filter(Boolean).join(" ");
    formelCache.set(tex, klassen ? `<span class="${klassen}">${html}</span>` : html);
  }
  return formelCache.get(tex);
}
// Text enthält Formeln als $…$. Satzzeichen direkt an einer Formel kommen mit in die Formel,
// sonst kann der Browser davor umbrechen und ein Punkt steht allein in der nächsten Zeile.
function satz(text) {
  const t = String(text).split("$");
  for (let i = 1; i < t.length; i += 2) {
    const vor = t[i - 1].match(/\($/), nach = t[i + 1].match(/^(?:[.,;:!?)]+|-[a-zäöü]{1,3}(?![a-zäöü])|-)/);
    if (vor) { t[i - 1] = t[i - 1].slice(0, -1); t[i] = "\\text{(}" + t[i]; }
    if (nach) { t[i + 1] = t[i + 1].slice(nach[0].length); t[i] += `\\text{${nach[0]}}`; }
  }
  return t.map((x, i) => i % 2 ? formel(x) : esc(x)).join("");
}
function absaetze(text) {
  return text.split("\n").map(z => {
    const m = z.match(/^(Gegenbeispiel(?: \([^)]*\))?|Merke|Achtung):\s*/);
    return `<p>${m ? `<b>${esc(m[1])}:</b> ${satz(z.slice(m[0].length))}` : satz(z)}</p>`;
  }).join("");
}

// ---------- Seitengerüst ----------
const blatt = document.getElementById("blatt");
const leiste = document.getElementById("leiste");
const standEl = document.getElementById("stand");
const zurueckEl = document.getElementById("zurueck");
const dialog = document.getElementById("dialog");
let tasten = null; // Tastenkürzel der aktuellen Seite

const $ = (sel, in_ = blatt) => in_.querySelector(sel);
const $$ = (sel, in_ = blatt) => [...in_.querySelectorAll(sel)];
function unten(html) { leiste.innerHTML = html; leiste.hidden = !html; frisch(); }

// Der zweite Tipp eines Doppeltipps soll nicht auslösen, was an derselben Stelle gerade erst erschienen ist.
let frischSeit = 0;
function frisch() { frischSeit = performance.now(); }
addEventListener("click", e => {
  if (performance.now() - frischSeit < 350 && (leiste.contains(e.target) || dialog.contains(e.target))) { e.preventDefault(); e.stopPropagation(); }
}, true);

function dialogZeigen(html, bereit) {
  dialog.innerHTML = html;
  $$("[data-zu]", dialog).forEach(b => b.onclick = () => dialog.close());
  if (bereit) bereit();
  dialog.showModal();
  dialog.scrollTop = 0;
  frisch();
}
dialog.addEventListener("close", frisch);
// Tipp neben den Dialog schließt ihn, ein Tipp auf seinen Rand nicht.
dialog.addEventListener("click", e => {
  const r = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
});

function frageStellen(titel, text, ja, nein, beiJa, beiNein) {
  dialogZeigen(`<h2 id="dialog-titel">${titel}</h2><p class="hilfe">${text}</p>
    <div class="dialog-knoepfe"><button class="knopf voll" id="ja">${ja}</button><button class="knopf" data-zu>${nein}</button></div>`,
    () => {
      $("#ja", dialog).onclick = () => { dialog.close(); beiJa(); };
      if (beiNein) $("[data-zu]", dialog).onclick = () => { dialog.close(); beiNein(); };
    });
}

// ---------- Übersicht ----------
function seiteUebersicht() {
  const lauf = DB.lauf, letzte = DB.letzte, fehler = offeneFehler().length;
  const secsAlle = ABSCHNITTE.filter(behandelt), secsAn = secsAlle.filter(gewaehlt);
  const beantwortet = lauf ? lauf.a.flat().filter(x => x !== null).length : 0;
  const kapitel = KAPITEL.map(k => {
    const secs = ABSCHNITTE.filter(s => kapitelVon(s) === k && behandelt(s));
    if (!secs.length) return "";
    const zaehlen = fs => `${fs.filter(istSicher).length} / ${fs.length}`;
    return `<details${sessionStorage.kapitel === k ? " open" : ""} data-k="${k}"><summary><b class="zahl">${k}</b><b>${esc(CHAPTERS[k])}</b>
      <span class="zahl">${zaehlen(FRAGEN.filter(f => secs.includes(f.sec)))}</span></summary><ul>${secs.map(s =>
      `<li><a href="#stoff/${s}"><span class="zahl">${s}</span><span>${esc(TITEL[s])}</span><span class="zahl">${zaehlen(FRAGEN.filter(f => f.sec === s))}</span></a></li>`).join("")}</ul></details>`;
  }).join("");
  blatt.innerHTML = `
    <h1>Lineare Algebra und Geometrie 1</h1>
    <ul class="wahl">
      <li><a href="#test"><strong>Schnelltest</strong><span>Eine Aussage nach der anderen, sofort mit Begründung.${secsAn.length < secsAlle.length ? ` Ausgewählt: ${secsAn.length} von ${secsAlle.length} Abschnitten.` : ""}</span></a>
        ${fehler ? `<div class="neben"><a class="link" href="#test/fehler">${fehler} Fehler wiederholen</a></div>` : ""}</li>
      <li><a href="#pruefung"><strong>${lauf ? "Prüfung fortsetzen" : "Prüfungssimulation"}</strong>
        <span>${lauf ? `${beantwortet} von ${lauf.ids.length * 3} Aussagen beantwortet.` : "15 Aufgaben mit je drei Aussagen, Punkte wie in der echten Prüfung."}</span></a>
        ${letzte ? `<div class="neben"><a class="link" href="#ergebnis">Letztes Ergebnis: ${letzte.p} von ${letzte.max} Punkten</a></div>` : ""}</li>
    </ul>
    <section class="abschnitt">
      <div class="spalten"><h2>Stoff</h2><span class="klein">sicher / gesamt</span></div>
      <div class="stoff">${kapitel}</div>
      <p><a class="link" href="#einstellungen">Einstellungen</a></p>
    </section>`;
  $$(".stoff details").forEach(d => d.ontoggle = () => {
    if (d.open) sessionStorage.kapitel = d.dataset.k; else if (sessionStorage.kapitel === d.dataset.k) delete sessionStorage.kapitel;
  });
}

// ---------- Nachschlagen ----------
function stoffHtml(sec) {
  const s = STOFF[sec];
  if (!s) return "";
  const eintrag = ([name, text, beispiel]) => `<dt>${satz(name)}</dt><dd>${satz(text)}</dd>${beispiel ? `<dd>Beispiel: ${satz(beispiel)}</dd>` : ""}`;
  return `<div class="nachschlagen">
    <h2>Begriffe</h2><dl>${s.b.map(eintrag).join("")}</dl>
    <h2>Sätze</h2><dl>${s.s.map(eintrag).join("")}</dl>
    ${s.f.length ? `<h2>Typische Irrtümer</h2><dl class="fehler">${s.f.map(([a, b]) => `<dt><b>Falsch:</b> ${satz(a)}</dt><dd>${satz(b)}</dd>`).join("")}</dl>` : ""}</div>`;
}
function seiteStoff(sec) {
  if (!STOFF[sec]) return seiteUebersicht();
  blatt.innerHTML = `<h1>${sec} ${esc(TITEL[sec])}</h1>${stoffHtml(sec)}`;
  unten(`<a class="knopf voll" href="#test/${sec}">Diesen Abschnitt üben</a>`);
}
function nachschlagen(sec) {
  dialogZeigen(`<h1 id="dialog-titel">${sec} ${esc(TITEL[sec])}</h1>${stoffHtml(sec)}
    <div class="dialog-knoepfe"><button class="knopf" data-zu>Zurück zur Frage</button></div>`);
}

// ---------- Schnelltest ----------
let nurFehler = false;
let gesamt = 0, richtige = 0;

// arg: ein Abschnitt, "fehler" oder nichts
function seiteTest(arg) {
  gesamt = richtige = 0;
  nurFehler = arg === "fehler";
  testFrage(nurFehler ? undefined : arg);
}
function vorratFuer(sec) {
  return FRAGEN.filter(f => (sec ? f.sec === sec : gewaehlt(f.sec)) && (DB.mc || f.art === "wf") && (!nurFehler || istFehler(f)));
}
function testKopf(sec) {
  standEl.innerHTML = `${gesamt ? `${richtige} von ${gesamt} richtig` : ""} ${sec ? "" : '<button class="link" id="auswahl">Auswahl</button>'}`;
  const b = $("#auswahl", standEl);
  if (b) b.onclick = auswahlDialog;
}
function testFrage(sec) {
  testKopf(sec);
  tasten = null;
  const f = naechsteFrage(vorratFuer(sec));
  window.scrollTo(0, 0);
  if (anzeigen.schonmal) blatt.focus({ preventScroll: true }); // sonst verliert die Vorlesefunktion nach „Weiter“ die Stelle
  if (!f) {
    blatt.innerHTML = `<h1>${nurFehler ? "Keine offenen Fehler" : "Keine Fragen in dieser Auswahl"}</h1>
      <p class="hilfe">${nurFehler ? "Alles, was du einmal falsch hattest, sitzt inzwischen." : "Wähle mindestens einen Abschnitt aus."}</p>`;
    unten(nurFehler ? '<button class="knopf voll" id="alle">Alle Fragen üben</button>' : '<button class="knopf voll" id="alle">Auswahl ändern</button>');
    $("#alle", leiste).onclick = () => { if (nurFehler) { nurFehler = false; testFrage(sec); } else auswahlDialog(); };
    return;
  }
  const wf = f.art === "wf";
  blatt.innerHTML = `<h1 class="nur-vorlesen">Schnelltest</h1>
    <p class="klein ort">${f.sec} ${esc(TITEL[f.sec])}<span>${nurFehler ? "nur Fehler · " : ""}<span class="nb">${f.id}</span></span></p>
    ${wf ? `<p class="angabe">${satz(f.a.stem)}</p><p class="aussage">${satz(f.text)}</p>` : `<p class="aussage">${satz(f.m.q)}</p>`}
    <div id="optionen"></div>
    <div class="hilfe" id="hilfe"><button class="link" id="tipp">Tipp</button></div>
    <div id="korrektur" role="status"></div>`;
  let mitTipp = false;
  $("#tipp").onclick = () => {
    mitTipp = true;
    $("#hilfe").innerHTML = `<p class="tipp" tabindex="-1">${satz(f.tipp)}</p><button class="link" id="nach">${f.sec} nachschlagen</button>`;
    $("#nach").onclick = () => nachschlagen(f.sec);
    $(".tipp").focus({ preventScroll: true });
    hinscrollen($("#hilfe"), $("#hilfe"));
  };
  const fertig = (ergebnis, kopf) => {
    merken(f.id, ergebnis, mitTipp);
    speichern();
    gesamt++; if (ergebnis === 1) richtige++;
    testKopf(sec);
    $("#hilfe").hidden = true;
    $("#korrektur").innerHTML = `<p class="urteil ${ergebnis === 1 ? "gut" : ergebnis === 0 ? "schlecht" : ""}">${kopf}</p>
      <div class="warum">${absaetze(f.warum)}</div>${fussHtml(f)}`;
    fussAktiv(f);
    unten('<button class="knopf voll" id="weiter">Weiter</button>');
    const w = $("#weiter", leiste);
    w.onclick = () => testFrage(sec);
    w.focus({ preventScroll: true });
    hinscrollen($("#korrektur"), wf ? $(".aussage") : $("#optionen"));
    tasten = { Enter: () => w.click() };
  };
  (wf ? wahrFalsch : multipleChoice)(f, fertig);
}

// Verdeckt die untere Leiste das Ende von „bis“, so weit scrollen, dass „von“ gerade noch ganz zu sehen ist.
function hinscrollen(bis, von) {
  const zuTief = bis.getBoundingClientRect().bottom - leiste.getBoundingClientRect().top + 16;
  const hoechstens = von.getBoundingClientRect().top - 12;
  if (zuTief > 0) window.scrollBy({ top: Math.min(zuTief, hoechstens), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

const wort = a => a ? "wahr" : "falsch";
function urteil(antwort, loesung) {
  if (antwort === 2) return `Die Aussage ist ${wort(loesung)}.`;
  return antwort === loesung ? `✓ Richtig, die Aussage ist ${wort(loesung)}.` : `✗ Nein, die Aussage ist ${wort(loesung)}.`;
}
function wahrFalsch(f, fertig) {
  unten(`<div class="antworten"><button class="knopf" data-a="1">Wahr</button><button class="knopf" data-a="0">Falsch</button><button class="knopf" data-a="2">Weiß nicht</button></div>`);
  const antworten = a => fertig(a === 2 ? 2 : +(a === f.loesung), urteil(a, f.loesung));
  $$("[data-a]", leiste).forEach(b => b.onclick = () => antworten(+b.dataset.a));
  tasten = { 1: () => antworten(1), 0: () => antworten(0), 2: () => antworten(2) };
}
function multipleChoice(f, fertig) {
  const m = f.m, folge = mischen(m.o.map((_, i) => i));
  $("#optionen").innerHTML = `${m.multi ? '<p class="klein hilfe">Es können mehrere Antworten stimmen.</p>' : ""}
    <div class="optionen">${folge.map(i => `<button class="knopf" data-o="${i}" aria-pressed="false"><span class="kasten"></span><span>${satz(m.o[i])}</span><span class="zeichen"></span></button>`).join("")}</div>`;
  const knoepfe = $$("[data-o]");
  const pruefen = (weissNicht) => {
    const gewaehlte = knoepfe.filter(b => b.getAttribute("aria-pressed") === "true").map(b => +b.dataset.o);
    const stimmt = gewaehlte.length === m.c.length && gewaehlte.every(i => m.c.includes(i));
    knoepfe.forEach(b => {
      const i = +b.dataset.o, gut = m.c.includes(i), gew = gewaehlte.includes(i);
      b.disabled = true;
      b.lastElementChild.textContent = gut ? "✓ richtig" : gew ? "✗ falsch" : "";
      b.lastElementChild.classList.add(gut ? "gut" : "schlecht");
    });
    fertig(weissNicht ? 2 : +stimmt, weissNicht ? "Lösung" : stimmt ? "✓ Richtig." : "✗ Nicht richtig.");
  };
  if (m.multi) {
    unten('<div class="antworten zwei"><button class="knopf voll" id="pruefen">Prüfen</button><button class="knopf" id="wn">Weiß nicht</button></div>');
    $("#pruefen", leiste).onclick = () => { if (knoepfe.some(b => b.getAttribute("aria-pressed") === "true")) pruefen(false); };
  } else unten('<button class="knopf" id="wn">Weiß nicht</button>');
  $("#wn", leiste).onclick = () => { knoepfe.forEach(b => b.setAttribute("aria-pressed", "false")); pruefen(true); };
  knoepfe.forEach(b => b.onclick = () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    if (!m.multi) pruefen(false);
  });
  tasten = Object.fromEntries(knoepfe.map((b, i) => [i + 1, () => b.click()]));
  if (m.multi) tasten.Enter = () => $("#pruefen", leiste).click();
}

// Quelle, Nachschlagen und Merkliste unter jeder Begründung
function quelle(f) {
  if (f.art === "mc" || !f.a.src.startsWith("Prüfung")) return "";
  const auch = weitereTermine(f.a);
  return f.a.src.replace(" · ", ", ") + "." +
    (auch.length ? ` Ähnlich auch am ${new Intl.ListFormat("de").format(auch)}.` : "") +
    (f.a.off === 0 ? " Zu diesem Termin gibt es keine offizielle Lösung." : "");
}
const merkText = id => DB.flag[id] ? "Als unklar gemerkt ✓" : "Begründung unklar";
function fussHtml(f, mitQuelle = true) {
  const q = mitQuelle && quelle(f);
  return `<div class="fuss"><button class="link" data-stoff="${f.sec}">${f.sec} nachschlagen</button>
    <button class="link" data-merk="${f.id}" aria-pressed="${!!DB.flag[f.id]}">${merkText(f.id)}</button><p class="klein">Code <span class="nb">${f.id}</span>${q ? ` · ${esc(q)}` : ""}</p></div>`;
}
function fussAktiv() {
  $$("[data-stoff]").forEach(b => b.onclick = () => nachschlagen(b.dataset.stoff));
  $$("[data-merk]").forEach(b => b.onclick = () => {
    const id = b.dataset.merk;
    if (DB.flag[id]) delete DB.flag[id]; else DB.flag[id] = Date.now();
    speichern();
    b.textContent = merkText(id);
    b.setAttribute("aria-pressed", String(!!DB.flag[id]));
  });
}

function auswahlDialog() {
  const secs = ABSCHNITTE.filter(behandelt);
  const fehler = offeneFehler().length;
  const kasten = (attr, an, text) => `<label class="kreuz"><input type="checkbox" ${attr} ${an ? "checked" : ""}><span>${text}</span></label>`;
  dialogZeigen(`<h2 id="dialog-titel">Auswahl für den Schnelltest</h2>
    <div class="liste-kreuze">
      ${kasten('id="w-fehler"', nurFehler, `Nur Fehler wiederholen (${fehler} offen)`)}
      ${kasten('id="w-mc"', DB.mc, "Auch Multiple Choice (kommt in der Prüfung nicht vor)")}
      ${KAPITEL.filter(k => secs.some(s => kapitelVon(s) === k)).map(k => `<details><summary>${k} ${esc(CHAPTERS[k])} <span class="klein" data-zahl="${k}"></span></summary>
        ${kasten(`data-kap="${k}"`, false, "Ganzes Kapitel")}
        <div class="unter">${secs.filter(s => kapitelVon(s) === k).map(s => kasten(`data-sec="${s}"`, gewaehlt(s), `${s} ${esc(TITEL[s])}`)).join("")}</div></details>`).join("")}
    </div>
    <div class="dialog-knoepfe"><button class="knopf voll" id="los">Übernehmen</button></div>`, () => {
    const felder = $$("[data-sec]", dialog);
    const vonKapitel = k => felder.filter(x => kapitelVon(x.dataset.sec) === k);
    const abgleichen = () => $$("[data-kap]", dialog).forEach(x => {
      const alle = vonKapitel(x.dataset.kap), an = alle.filter(y => y.checked).length;
      x.checked = an === alle.length;
      $(`[data-zahl="${x.dataset.kap}"]`, dialog).textContent = `${an} von ${alle.length}`;
    });
    $$("[data-kap]", dialog).forEach(x => x.onchange = () => { vonKapitel(x.dataset.kap).forEach(y => y.checked = x.checked); abgleichen(); });
    felder.forEach(x => x.onchange = abgleichen);
    abgleichen();
    $("#los", dialog).onclick = () => {
      DB.off = felder.filter(x => !x.checked).map(x => x.dataset.sec);
      DB.mc = $("#w-mc", dialog).checked;
      nurFehler = $("#w-fehler", dialog).checked;
      speichern();
      dialog.close();
      testFrage();
    };
  });
}

// ---------- Prüfungssimulation ----------
function neuePruefung() {
  const moeglich = AUFGABEN.filter(a => behandelt(a.sec) && a.s.every(x => !x.sec || behandelt(x.sec)));
  const vorige = DB.letzte ? DB.letzte.ids : [];
  const ids = mischen(ziehen(moeglich, 15, a => GEWICHT[a.id] * (vorige.includes(a.id) ? .1 : 1))).map(a => a.id);
  DB.lauf = { t: Date.now(), ids, a: ids.map(() => [null, null, null]) };
  speichern();
}
function seitePruefung() {
  if (DB.lauf && DB.lauf.ids.some(id => !AUFGABE[id])) DB.lauf = null;
  if (!DB.lauf) neuePruefung();
  const lauf = DB.lauf;
  blatt.innerHTML = `<h1>Prüfungssimulation</h1>
    <p class="hilfe">Pro Aufgabe: 4 Punkte, wenn alle drei Antworten stimmen. 0 Punkte, sobald eine falsch ist. Sonst 1 Punkt. Raten lohnt sich also nur, wenn du die anderen beiden sicher weißt.</p>
    <ol class="bogen abschnitt">${lauf.ids.map((id, k) => {
      const a = AUFGABE[id];
      return `<li><h2>Aufgabe ${k + 1}</h2>${a.stem ? `<p class="angabe">${satz(a.stem)}</p>` : ""}<ol class="teile">${a.s.map((x, i) => `
        <li><span class="nr">(${BUCHSTABEN[i]})</span><div>${satz(x.t)}</div>
          <fieldset class="kreuze"><legend class="nur-vorlesen">Aufgabe ${k + 1}, Aussage ${BUCHSTABEN[i]}</legend>${[[1, "wahr"], [0, "falsch"], [2, "weiß nicht"]].map(([w, t]) =>
            `<label class="kreuz"><input type="radio" name="a${k}-${i}" value="${w}" ${lauf.a[k][i] === w ? "checked" : ""}><span>${t}</span></label>`).join("")}</fieldset></li>`).join("")}</ol></li>`;
    }).join("")}</ol>
    <p><button class="link" id="abbruch">Simulation verwerfen</button></p>`;
  unten('<div class="abgabe"><span class="klein" id="zaehler" role="status"></span><button class="knopf voll" id="abgeben">Abgeben</button></div>');
  const offen = () => lauf.a.flat().filter(x => x === null).length;
  const zaehlen = () => { $("#zaehler", leiste).textContent = `${lauf.ids.length * 3 - offen()} von ${lauf.ids.length * 3} beantwortet`; };
  zaehlen();
  blatt.onchange = e => {
    const m = /^a(\d+)-(\d)$/.exec(e.target.name || "");
    if (!m) return;
    lauf.a[+m[1]][+m[2]] = +e.target.value;
    speichern(); zaehlen();
  };
  $("#abbruch").onclick = () => frageStellen("Simulation verwerfen?", "Deine Antworten in dieser Prüfung gehen verloren.", "Verwerfen", "Weiter bearbeiten",
    () => { DB.lauf = null; speichern(); location.replace("#"); }); // ersetzt den Verlaufseintrag, sonst startet „Zurück“ eine neue Prüfung
  const ersteOffene = () => $$(".teile > li")[lauf.a.flat().indexOf(null)];
  const zurOffenen = () => { const li = ersteOffene(); li.scrollIntoView({ block: "center" }); $("input", li).focus({ preventScroll: true }); };
  $("#abgeben", leiste).onclick = () => {
    const n = offen();
    if (n) frageStellen("Schon abgeben?", `${n === 1 ? "Eine Aussage ist" : `${n} Aussagen sind`} noch offen und ${n === 1 ? "zählt" : "zählen"} als „weiß nicht“.`, "Abgeben", "Weiter bearbeiten", abgeben, zurOffenen);
    else abgeben();
  };
  return offen() < lauf.ids.length * 3 && ersteOffene(); // beim Fortsetzen dorthin, wo noch etwas offen ist
}
const ergebnisse = (a, antworten) => a.s.map((x, i) => antworten[i] === 2 ? 2 : +(antworten[i] === x.a));
const punkte = r => r.includes(0) ? 0 : r.every(x => x === 1) ? 4 : 1;
function abgeben() {
  const { ids, a } = DB.lauf;
  const antworten = a.map(z => z.map(x => x === null ? 2 : x));
  let p = 0;
  ids.forEach((id, k) => {
    const r = ergebnisse(AUFGABE[id], antworten[k]);
    p += punkte(r);
    r.forEach((x, i) => { if (a[k][i] !== null) merken(`${id}-${BUCHSTABEN[i]}`, x, false); }); // Übersprungenes ändert den Fortschritt nicht
  });
  const max = ids.length * 4, t = Date.now();
  DB.exams.push({ t, p, max });
  DB.letzte = { t, ids, a: antworten, p, max };
  DB.lauf = null;
  speichern();
  location.replace("#ergebnis");
}
function seiteErgebnis() {
  const e = DB.letzte;
  if (!e || e.ids.some(id => !AUFGABE[id])) return seiteUebersicht();
  const alle = e.ids.map((id, k) => ({ a: AUFGABE[id], antw: e.a[k], r: ergebnisse(AUFGABE[id], e.a[k]) }));
  const falsch = alle.flatMap(x => x.r).filter(x => x === 0).length, leer = alle.flatMap(x => x.r).filter(x => x === 2).length;
  const frueher = DB.exams.filter(x => x.t !== e.t).slice(-5).map(x => x.p);
  blatt.innerHTML = `<h1>Ergebnis vom ${new Date(e.t).toLocaleDateString("de-AT", { day: "numeric", month: "long" })}</h1>
    <p class="punkte">${e.p} von ${e.max} Punkten</p>
    <p class="hilfe">${e.ids.length * 3 - falsch - leer} Aussagen richtig, ${falsch} falsch, ${leer} mit „weiß nicht“.${frueher.length ? ` Davor: ${frueher.join(", ")} Punkte.` : ""}</p>
    <nav class="tabelle" aria-label="Punkte pro Aufgabe">${alle.map((x, k) => `<a href="#aufgabe-${k + 1}" data-k="${k}"><small>${k + 1}</small><span class="nur-vorlesen">: </span><b class="${punkte(x.r) === 4 ? "gut" : punkte(x.r) === 0 ? "schlecht" : ""}">${punkte(x.r)}</b></a>`).join("")}</nav>
    <ol class="bogen abschnitt">${alle.map((x, k) => `<li id="aufgabe-${k + 1}" tabindex="-1"><div class="spalten"><h2>Aufgabe ${k + 1}</h2><span>${punkte(x.r)} ${punkte(x.r) === 1 ? "Punkt" : "Punkte"}</span></div>
      ${x.a.stem ? `<p class="angabe">${satz(x.a.stem)}</p>` : ""}<ol class="teile">${x.a.s.map((s, i) => `
        <li><span class="nr">(${BUCHSTABEN[i]})</span><div>${satz(s.t)}</div>
          <p class="urteil ${x.r[i] === 1 ? "gut" : x.r[i] === 0 ? "schlecht" : ""}">${urteil(x.antw[i], s.a)}</p>
          <details ${x.r[i] === 1 ? "" : "open"}><summary>Begründung</summary><div class="warum">${absaetze(s.w)}</div>${fussHtml(FRAGE[`${x.a.id}-${BUCHSTABEN[i]}`], false)}</details></li>`).join("")}</ol>
      <p class="klein herkunft">${esc(quelle({ a: x.a }))}</p></li>`).join("")}</ol>`;
  fussAktiv();
  $$(".tabelle a").forEach(l => l.onclick = ev => { ev.preventDefault(); const z = $(`#aufgabe-${+l.dataset.k + 1}`); z.scrollIntoView(); z.focus({ preventScroll: true }); });
  unten('<a class="knopf voll" href="#pruefung">Neue Prüfungssimulation</a>');
}

// ---------- Einstellungen ----------
function seiteEinstellungen() {
  const unklar = Object.keys(DB.flag).filter(id => FRAGE[id]);
  blatt.innerHTML = `<h1>Einstellungen</h1>
    <div class="feld"><label for="stoffstand"><b>Stoff bis einschließlich</b></label>
      <select id="stoffstand">${SECTIONS.map(([s, t]) => `<option value="${s}" ${s === DB.stand ? "selected" : ""}>${s} ${esc(t)}</option>`).join("")}</select>
      <p class="klein">Spätere Abschnitte werden nicht abgefragt.</p></div>
    <div class="feld"><b>Unklare Begründungen</b>
      ${unklar.length ? `<ul>${unklar.map(id => `<li>${satz(FRAGE[id].text || FRAGE[id].m.q)}</li>`).join("")}</ul>
        <button class="knopf" id="kopieren">Liste kopieren</button><button class="knopf" id="leeren">Liste leeren</button>`
      : '<p class="klein">Tippe unter einer Begründung auf „Begründung unklar“, dann erscheint sie hier und du kannst die Liste zum Verbessern weitergeben.</p>'}</div>
    <div class="feld"><b>Fortschritt</b><button class="knopf" id="export">Fortschritt kopieren</button><button class="knopf" id="reset">Fortschritt löschen</button></div>
    <div class="feld"><b>Über die Fragen</b>
      <p class="klein">${AUFGABEN.length} Aufgaben mit je drei Aussagen und ${MC.length} Multiple-Choice-Fragen. Offizielle Lösungen gibt es für die Prüfungen vom 9.2.2021, 13.1.2023, 31.1.2023, 17.3.2023, 17.1.2025, 31.1.2025 und 7.3.2025. Bei den anderen Terminen und den neuen Aufgaben sind die Lösungen selbst hergeleitet.</p>
      <p class="klein">Prüfungsaufgaben kommen oft in ähnlicher Form wieder. Solche Aufgaben werden bevorzugt, und unter der Begründung stehen die anderen Termine.</p>
      <p class="klein">Am Computer: 1 für wahr, 0 für falsch, 2 für weiß nicht, Enter für weiter.</p></div>`;
  $("#stoffstand").onchange = e => { DB.stand = e.target.value; speichern(); };
  if (unklar.length) {
    $("#kopieren").onclick = async e => {
      const text = unklar.map(id => `${id}: ${FRAGE[id].text || FRAGE[id].m.q}`).join("\n");
      try { await navigator.clipboard.writeText(text); e.target.textContent = "Kopiert ✓"; } catch (err) { e.target.textContent = "Kopieren nicht möglich"; }
    };
    $("#leeren").onclick = () => { DB.flag = {}; speichern(); seiteEinstellungen(); };
  }
  $("#export").onclick = async e => {
    try { await navigator.clipboard.writeText(JSON.stringify(DB)); e.target.textContent = "Kopiert ✓"; } catch (err) { e.target.textContent = "Kopieren nicht möglich"; }
  };
  $("#reset").onclick = () => frageStellen("Fortschritt löschen?", "Alle Antworten und Prüfungsergebnisse werden gelöscht. Das lässt sich nicht rückgängig machen.", "Löschen", "Behalten",
    () => { Object.assign(DB, { prog: {}, exams: [], letzte: null, lauf: null }); speichern(); location.hash = ""; });
}

// ---------- Navigation ----------
const SEITEN = { "": seiteUebersicht, test: seiteTest, pruefung: seitePruefung, ergebnis: seiteErgebnis, stoff: seiteStoff, einstellungen: seiteEinstellungen };
function anzeigen() {
  const [name, arg] = location.hash.slice(1).split("/");
  const seite = SEITEN[name] ? name : "";
  if (dialog.open) dialog.close();
  tasten = null;
  blatt.onchange = null;
  standEl.textContent = "";
  zurueckEl.parentElement.hidden = seite === "";
  unten("");
  const ziel = SEITEN[seite](arg); // Eine Seite kann das Element zurückgeben, bei dem es weitergeht.
  if (ziel) ziel.scrollIntoView({ block: "center" }); else window.scrollTo(0, 0);
  if (anzeigen.schonmal) blatt.focus({ preventScroll: true });
  anzeigen.schonmal = true;
}
addEventListener("hashchange", anzeigen);
addEventListener("keydown", e => {
  if (!tasten || dialog.open || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.key === "Enter" && e.target.closest("button, a, summary")) return; // der Knopf reagiert selbst
  const f = tasten[e.key];
  if (f) { e.preventDefault(); f(); }
});
anzeigen();

if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
// Installiert: Der Browser soll den Fortschritt nicht löschen, wenn der Speicher knapp wird.
if (matchMedia("(display-mode: standalone)").matches && navigator.storage?.persist) navigator.storage.persist().catch(() => {});
