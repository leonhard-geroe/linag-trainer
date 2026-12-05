"use strict";
// ---------- Daten aufbereiten ----------
const SEC_ORDER = SECTIONS.map(s => s[0]);
const SEC_TITLE = Object.fromEntries(SECTIONS);
const secIdx = s => SEC_ORDER.indexOf(s);
const LETTERS = ["A", "B", "C"];
const HINTS = window.SEC_HINT || {};

// Aufgaben (Wahr/Falsch mit 3 Teilfragen)
const TASKS = Q.filter(q => secIdx(q.sec) >= 0);
// Alle Übungseinheiten: Einzelaussagen (tf) + Multiple Choice (mc)
const ITEMS = [];
for (const q of TASKS) {
  q.s.forEach((it, i) => {
    const sec = it[3] && secIdx(it[3]) >= 0 ? it[3] : q.sec;
    ITEMS.push({ kind: "tf", id: q.id + "-" + LETTERS[i], task: q, i, text: it[0], ans: it[1], expl: it[2], sec,
      hint: (q.h && q.h[i]) || HINTS[sec] });
  });
}
for (const m of (window.MC || [])) {
  if (secIdx(m.sec) < 0) continue;
  ITEMS.push({ kind: "mc", id: m.id, mc: m, sec: m.sec, hint: m.h || HINTS[m.sec] });
}
const ITEM_BY_ID = Object.fromEntries(ITEMS.map(x => [x.id, x]));
// Ausführliche Erklärungen (data/xpl*.js), Schlüssel = Aussagen-/MC-ID
const XPL = window.XPL || {};
const xplHTML = id => XPL[id] ? `<div class="xpl"><span class="kind">Ausführlich</span>${fmt(XPL[id])}</div>` : "";

// Theorie & Lernkarten (Definitionen, Sätze, Gegenbeispiele)
const TH = window.THEORY || {};
// Lernkarten = Begriffe aus dem Lexikon (Begriff → Definition, Anschauung, Beispiel)
const GL = window.GLOSSARY || {};
const CARDS = [];
for (const sec of SEC_ORDER) (GL[sec] || []).forEach((x, i) =>
  CARDS.push({ kind: "card", id: `gl-${sec}-${i}`, sec, term: x[0], def: x[1], idea: x[2], ex: x[3] }));
const has = x => x && x !== "—";
const cardBack = k => `<div>${fmt(k.def)}</div>` +
  (has(k.idea) ? `<div class="gl"><span class="kind">Anschaulich</span>${fmt(k.idea)}</div>` : "") +
  (has(k.ex) ? `<div class="gl"><span class="kind">Beispiel</span>${fmt(k.ex)}</div>` : "");

// Begründungs-Modus: 2 falsche Begründungen aus demselben Abschnitt (notfalls Kapitel)
function reasonsFor(s) {
  const other = x => x.kind === "tf" && x.task !== s.task && x.expl && x.expl.length >= 25 && x.expl !== s.expl;
  let c = ITEMS.filter(x => other(x) && x.sec === s.sec);
  if (c.length < 4) c = c.concat(ITEMS.filter(x => other(x) && x.sec !== s.sec && x.sec.split(".")[0] === s.sec.split(".")[0]));
  const seen = new Set([s.expl]); const uniq = [];
  for (const x of shuffle(c.slice())) if (!seen.has(x.expl)) { seen.add(x.expl); uniq.push(x); }
  // möglichst je eine Begründung für „wahr“ und für „falsch“
  const a = uniq.find(x => x.ans === s.ans), b = uniq.find(x => x.ans !== s.ans);
  const pickd = [a, b].filter(Boolean);
  for (const x of uniq) { if (pickd.length >= 2) break; if (!pickd.includes(x)) pickd.push(x); }
  return pickd.length < 2 ? null : pickd.map(x => x.expl);
}

// ---------- Speicher ----------
const KEY = "linag.v1";
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
}
const DB = Object.assign({ prog: {}, stand: STAND_DEFAULT, off: [], exams: [], flag: {} }, load());
if (secIdx(DB.stand) < 0) DB.stand = STAND_DEFAULT;
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
// Neuer Stoffstand per Update → lokalen Stand mitziehen (nur nach vorne)
if (DB.lastDefault !== STAND_DEFAULT) {
  if (secIdx(STAND_DEFAULT) > secIdx(DB.stand)) DB.stand = STAND_DEFAULT;
  DB.lastDefault = STAND_DEFAULT; save();
}

const unlocked = sec => secIdx(sec) <= secIdx(DB.stand);
const selected = sec => unlocked(sec) && !DB.off.includes(sec);
const activeItems = (kind) => ITEMS.filter(s => selected(s.sec) && (!kind || s.kind === kind));
const activeTasks = () => TASKS.filter(t => selected(t.sec));
const P = id => DB.prog[id] || (DB.prog[id] = { box: 0, seen: 0, ok: 0, bad: 0, t: 0 });
const isMistake = s => { const p = DB.prog[s.id]; return p && p.bad > 0 && p.box < 2; };

// res: 1 richtig, 0 falsch, 2 weiß nicht; hinted: Tipp benutzt
function record(s, res, hinted) {
  const p = P(s.id);
  p.seen++; p.t = Date.now();
  if (res === 1) { p.ok++; if (!hinted) p.box = Math.min(p.box + 1, 5); }
  else { p.bad++; p.box = 0; }
}

// ---------- Formatierung ----------
// Abkürzungen wie „z. B.“ dürfen nicht kursiv werden
const ABBR = /\b(z|Z|d|D|i|I|u|U|o|O|s|S|v|V)\. ?([a-zA-Z])\./g;
function mathText(t) {
  const keep = [];
  t = t.replace(ABBR, m => { keep.push(m); return "\u0001" + (keep.length - 1) + "\u0002"; });
  // Bindestrich als Rechenzeichen → echtes Minus
  t = t.replace(/(^|[\s(\[{=,;:/|])-(?=[\s\p{N}\p{L}(∞])/gu, "$1−");
  // einzelne lateinische Buchstaben = Variablen → kursiv
  t = t.replace(/(^|[^\p{L}\p{N}\u0001'’])([A-Za-z])(?![\p{L}\p{N}])/gu, "$1<i>$2</i>");
  return t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
}
function fmt(str) {
  // HTML-Sonderzeichen escapen (nur <span class=ov> aus den Daten bleibt erlaubt)
  let s = String(str).replace(/&/g, "&amp;").replace(/<(?!\/?span\b)/g, "&lt;");
  s = s.replace(/\[\[([^\]]+)\]\]/g, (_, m) =>
    '<span class="mx"><table>' + m.split(";").map(r =>
      "<tr>" + r.split(",").map(c => "<td>" + c.trim() + "</td>").join("") + "</tr>").join("") + "</table></span>");
  s = s.replace(/_\{([^}]*)\}/g, "<sub>$1</sub>");
  s = s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  s = s.replace(/\^([\p{L}\p{N}*])/gu, "<sup>$1</sup>");
  s = s.replace(/_([\p{L}\p{N}])/gu, "<sub>$1</sub>");
  s = s.split(/(<[^>]*>)/).map(p => p.startsWith("<") ? p : mathText(p)).join("");
  return `<span class="m">${s}</span>`;
}
const h = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ansWord = a => a === 1 ? "Wahr" : "Falsch";
const srcChip = t => `<span class="chip">${esc(t.src)}</span>` + (t.off === 0 ? `<span class="chip warn">Lösung inoffiziell</span>` : "");
const secChip = sec => `<span class="chip">${sec} ${esc(SEC_TITLE[sec])}</span>`;

// ---------- Navigation ----------
const view = document.getElementById("view");
const titleEl = document.getElementById("title");
const backBtn = document.getElementById("back");
const topinfo = document.getElementById("topinfo");
let current = "home";
function show(name, args) {
  current = name;
  view.innerHTML = ""; topinfo.textContent = "";
  backBtn.hidden = name === "home";
  window.scrollTo(0, 0);
  SCREENS[name](...args);
}
function go(name, ...args) {
  show(name, args);
  if (name !== "home") history.pushState({ s: name, a: args }, "");
}
backBtn.onclick = () => history.back();
window.addEventListener("popstate", e => {
  const st = e.state && SCREENS[e.state.s] ? e.state : { s: "home", a: [] };
  // Prüfung nicht durch Vor/Zurück neu würfeln
  show(st.s === "exam" ? "home" : st.s, st.a || []);
});

// ---------- Auswahl (gewichtete Wiederholung) ----------
let recent = [];
function pick(pool) {
  if (!pool.length) return null;
  const cand = pool.length > 6 ? pool.filter(s => !recent.includes(s.id)) : pool;
  let tot = 0;
  const w = cand.map(s => {
    const p = DB.prog[s.id];
    let x = !p || !p.seen ? 3 : (p.box === 0 ? 8 : 4 / Math.pow(2, p.box));
    tot += x; return x;
  });
  let r = Math.random() * tot;
  for (let i = 0; i < cand.length; i++) { r -= w[i]; if (r <= 0) return cand[i]; }
  return cand[cand.length - 1];
}

// Tipp-Button + Box in eine Karte einbauen
function addHint(card, s, onUse) {
  if (!s.hint) return;
  const b = h(`<button class="hintbtn">💡 Tipp</button>`);
  b.onclick = () => {
    b.replaceWith(h(`<div class="hintbox"><b>Tipp</b>${fmt(s.hint)}</div>`));
    onUse();
  };
  card.querySelector(".hintslot").append(b);
}

function feedback(c, res, hinted, head, body) {
  const cls = res === 1 ? "ok" : res === 0 ? "bad" : "idk";
  const note = res === 1 && hinted ? `<div class="small" style="margin-top:6px">Mit Tipp gelöst – zählt als richtig, gilt aber erst ohne Tipp als „sicher“.</div>` : "";
  c.append(h(`<div class="fb ${cls}"><b>${head}</b>${body}${note}</div>`));
}

// Theorie-Box zum Abschnitt (aufklappbar)
function theoryHTML(sec) {
  const t = TH[sec] || {};
  const terms = CARDS.filter(k => k.sec === sec);
  const block = (k, title) => (t[k] && t[k].length) ? `<h4>${title}</h4>` + t[k].map(x =>
    `<div class="th ${k}"><b>${fmt(x[0])}</b>${fmt(x[1])}</div>`).join("") : "";
  const tb = terms.length ? `<h4>Begriffe</h4>` + terms.map(k => `<div class="th"><b>${fmt(k.term)}</b>${cardBack(k)}</div>`).join("") : "";
  return `<div class="thsec">${tb}${block("s", "Sätze")}${block("g", "Gegenbeispiele")}` +
    ((t.f && t.f.length) ? `<h4>Typische Fallen</h4>` + t.f.map(x => `<div class="th f">⚠ ${fmt(x)}</div>`).join("") : "") + `</div>`;
}
// Unter dem Feedback: Theorie aufklappen + „Erklärung zu knapp“ markieren
function extras(c, s) {
  const e = h(`<div class="extras"></div>`);
  if (TH[s.sec] || GL[s.sec]) e.append(h(`<details class="thbox"><summary>📖 Theorie zu ${s.sec} ${esc(SEC_TITLE[s.sec])}</summary>${theoryHTML(s.sec)}</details>`));
  const f = h(`<button class="linkbtn">⚑ Erklärung zu knapp</button>`);
  const upd = () => { f.classList.toggle("on", !!DB.flag[s.id]); f.textContent = DB.flag[s.id] ? "⚑ markiert – wird ausführlicher erklärt" : "⚑ Erklärung zu knapp"; };
  f.onclick = () => { if (DB.flag[s.id]) delete DB.flag[s.id]; else DB.flag[s.id] = Date.now(); save(); upd(); };
  upd(); e.append(f);
  c.append(e);
}

// ---------- Screens ----------
const SCREENS = {
  home() {
    titleEl.textContent = "LinAG Trainer";
    const act = activeItems();
    const allUnl = ITEMS.filter(s => unlocked(s.sec));
    const arch = ITEMS.length - allUnl.length;
    const sure = act.filter(s => (DB.prog[s.id]?.box || 0) >= 2).length;
    const mist = act.filter(isMistake).length;
    const nTasks = activeTasks().length;
    const nMc = activeItems("mc").length;
    const pct = act.length ? Math.round(100 * sure / act.length) : 0;
    view.append(h(`<div class="card">
      <div class="small muted">Stoff bis Abschnitt ${esc(DB.stand)} · ${esc(SEC_TITLE[DB.stand])}</div>
      <div class="stat-big">${pct}%</div>
      <div class="small muted">${sure} von ${act.length} aktiven Fragen sicher (2× in Folge ohne Tipp richtig)</div>
      <div class="bar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
      <div class="small muted" style="margin-top:8px">${arch} Fragen archiviert (Stoff noch nicht behandelt)</div>
    </div>`));
    const m = h(`<div class="menu"></div>`);
    const add = (label, sub, fn, primary, dis) => {
      const b = h(`<button class="btn ${primary ? "primary" : ""}">${label}<span class="sub">${sub}</span></button>`);
      b.disabled = !!dis; b.onclick = fn; m.append(b);
    };
    add("Schnelltraining", "Wahr/Falsch und Multiple Choice gemischt", () => go("train", "all"), true, !act.length);
    add("Begründung wählen", "Wahr/Falsch + die richtige Begründung – entlarvt Raten", () => go("train", "why"), false, !activeItems("tf").length);
    add("Nur Wahr/Falsch", "Einzelne Aussagen wie in der Prüfung", () => go("train", "tf"), false, !activeItems("tf").length);
    add(`Multiple Choice (${nMc})`, "Eine oder mehrere richtige Antworten", () => go("train", "mc"), false, !nMc);
    add(`Fehler wiederholen (${mist})`, "Falsch oder mit „weiß nicht“ beantwortete Fragen", () => go("train", "mist"), false, !mist);
    add("Prüfungssimulation", `Bis zu 15 Aufgaben à 3 Teilfragen · Punkte 4/1/0 · ${nTasks} Aufgaben verfügbar`, () => go("exam"), false, !nTasks);
    add("Theorie & Begriffe", `Begriffe als Lernkarten · Sätze · Gegenbeispiele`, () => go("theory"));
    add("Themen wählen", `${SEC_ORDER.filter(selected).length} Abschnitte aktiv`, () => go("topics"));
    add("Statistik", "Trefferquote pro Abschnitt", () => go("stats"));
    add("Einstellungen", "Stoffstand, Fortschritt zurücksetzen", () => go("settings"));
    view.append(m);
  },

  train(mode) {
    const secMode = mode.startsWith("sec:") ? mode.slice(4) : null;
    titleEl.textContent = secMode ? `Üben: ${secMode} ${SEC_TITLE[secMode]}`
      : { mist: "Fehler wiederholen", mc: "Multiple Choice", tf: "Wahr/Falsch", why: "Begründung wählen" }[mode] || "Schnelltraining";
    let n = 0, right = 0;
    const pool = () => secMode ? ITEMS.filter(x => x.sec === secMode)
      : mode === "mist" ? activeItems().filter(isMistake)
      : mode === "mc" ? activeItems("mc") : (mode === "tf" || mode === "why") ? activeItems("tf") : mixed();
    // gemischt: ca. jede 3. Frage Multiple Choice
    const mixed = () => { const mc = activeItems("mc"), tf = activeItems("tf");
      return mc.length && (Math.random() < 0.35 || !tf.length) ? mc : tf; };
    const next = () => {
      const s = pick(pool());
      view.innerHTML = "";
      topinfo.textContent = n ? `${right}/${n}` : "";
      if (!s) {
        view.append(h(`<div class="card empty"><div class="stat-big">🎉</div><p>${mode === "mist" ? "Keine offenen Fehler mehr!" : "Keine Fragen in den gewählten Themen."}</p></div>`));
        const b = h(`<button class="btn primary">Zur Übersicht</button>`); b.onclick = () => history.back(); view.append(b);
        return;
      }
      recent = [s.id, ...recent].slice(0, 6);
      const done = (res) => { n++; if (res === 1) right++; topinfo.textContent = `${right}/${n}`; save(); };
      (s.kind === "mc" ? renderMC : mode === "why" ? renderWhy : renderTF)(s, done, next);
    };
    next();
  },

  exam() {
    titleEl.textContent = "Prüfungssimulation";
    const tasks = shuffle(activeTasks().slice()).slice(0, 15);
    const answers = tasks.map(() => [null, null, null]);
    tasks.forEach((t, k) => {
      const c = h(`<div class="card"><div><b>Aufgabe ${k + 1}</b> ${secChip(t.sec)}</div><div class="stem">${fmt(t.stem)}</div></div>`);
      t.s.forEach((it, i) => {
        const p = h(`<div class="part"><span class="lbl">(${LETTERS[i]})</span>${fmt(it[0])}
          <div class="tri"><button class="t" data-a="1">Wahr</button><button class="f" data-a="0">Falsch</button><button class="i" data-a="2">Weiß nicht</button></div></div>`);
        p.querySelectorAll(".tri button").forEach(b => b.onclick = () => {
          answers[k][i] = +b.dataset.a;
          p.querySelectorAll(".tri button").forEach(x => x.classList.toggle("on", x === b));
          upd();
        });
        c.append(p);
      });
      view.append(c);
    });
    const done = h(`<button class="btn primary">Abgeben</button>`);
    const upd = () => { const k = answers.flat().filter(x => x !== null).length; topinfo.textContent = `${k}/${tasks.length * 3}`; };
    upd();
    done.onclick = () => {
      const open = answers.flat().filter(x => x === null).length;
      if (open && !confirm(`${open} Teilfragen unbeantwortet – sie zählen als „weiß nicht“. Abgeben?`)) return;
      SCREENS.examResult(tasks, answers.map(r => r.map(x => x === null ? 2 : x)));
    };
    view.append(done);
  },

  examResult(tasks, answers) {
    view.innerHTML = ""; window.scrollTo(0, 0);
    let total = 0;
    const cards = tasks.map((t, k) => {
      const res = t.s.map((it, i) => answers[k][i] === 2 ? 2 : (answers[k][i] === it[1] ? 1 : 0));
      const pts = res.includes(0) ? 0 : res.every(r => r === 1) ? 4 : 1;
      total += pts;
      t.s.forEach((it, i) => record(ITEM_BY_ID[t.id + "-" + LETTERS[i]], res[i], false));
      const c = h(`<div class="card"><div><span class="pts">${pts} P.</span><b>Aufgabe ${k + 1}</b></div>
        <div>${srcChip(t)}</div><div class="stem">${fmt(t.stem)}</div></div>`);
      t.s.forEach((it, i) => {
        const r = res[i], cls = r === 1 ? "ok" : r === 0 ? "bad" : "idk";
        const mark = r === 1 ? "✓ richtig" : r === 0 ? "✗ falsch" : "– weiß nicht";
        c.append(h(`<div class="part"><span class="lbl">(${LETTERS[i]})</span>${fmt(it[0])}
          <div class="small" style="margin-top:6px"><span class="res ${cls}">${mark}</span> · Lösung: <b>${ansWord(it[1])}</b></div>
          <div class="small muted">${fmt(it[2])}</div>${xplHTML(t.id + "-" + LETTERS[i])}</div>`));
      });
      return c;
    });
    const max = tasks.length * 4;
    DB.exams.push({ t: Date.now(), p: total, max }); save();
    topinfo.textContent = `${total}/${max}`;
    view.append(h(`<div class="card"><div class="small muted">Ergebnis</div><div class="stat-big">${total} / ${max} Punkte</div>
      <div class="small muted">${Math.round(100 * total / max)}% · 4 P. = alle drei richtig, 1 P. = nichts falsch aber unvollständig, 0 P. = mind. eine falsch</div></div>`));
    cards.forEach(c => view.append(c));
    const b = h(`<button class="btn primary">Neue Simulation</button>`); b.onclick = () => go("exam"); view.append(b);
  },

  topics() {
    titleEl.textContent = "Themen wählen";
    const box = h(`<div></div>`);
    const draw = () => {
      box.innerHTML = "";
      const tools = h(`<div class="row" style="margin-bottom:14px"><button class="btn" style="width:auto">Alle</button><button class="btn" style="width:auto">Keine</button></div>`);
      const [all, none] = tools.querySelectorAll("button");
      all.onclick = () => { DB.off = []; save(); draw(); };
      none.onclick = () => { DB.off = SEC_ORDER.slice(); save(); draw(); };
      box.append(tools);
      for (const ch of Object.keys(CHAPTERS)) {
        const secs = SEC_ORDER.filter(s => s.split(".")[0] === ch);
        const c = h(`<div class="card chap"><h3>Kapitel ${ch} · ${esc(CHAPTERS[ch])}</h3><div class="secs"></div></div>`);
        const wrap = c.querySelector(".secs");
        for (const s of secs) {
          const cnt = ITEMS.filter(x => x.sec === s).length;
          const lock = !unlocked(s);
          const b = h(`<button class="sec ${lock ? "locked" : selected(s) ? "on" : ""}">${lock ? "🔒 " : ""}${s} ${esc(SEC_TITLE[s])}<small>${cnt} Fragen${lock ? " · archiviert" : ""}</small></button>`);
          if (!lock) b.onclick = () => {
            DB.off = DB.off.includes(s) ? DB.off.filter(x => x !== s) : [...DB.off, s];
            save(); draw();
          };
          wrap.append(b);
        }
        box.append(c);
      }
      topinfo.textContent = `${activeItems().length} aktiv`;
    };
    draw();
    view.append(box);
  },

  stats() {
    titleEl.textContent = "Statistik";
    const rows = SEC_ORDER.filter(unlocked).map(sec => {
      const ss = ITEMS.filter(s => s.sec === sec);
      if (!ss.length) return "";
      let ok = 0, bad = 0, sure = 0;
      ss.forEach(s => { const p = DB.prog[s.id]; if (p) { ok += p.ok; bad += p.bad; if (p.box >= 2) sure++; } });
      const q = ok + bad ? Math.round(100 * ok / (ok + bad)) : null;
      return `<tr><td>${sec} ${esc(SEC_TITLE[sec])}<div class="bar" style="margin-top:4px"><i style="width:${Math.round(100 * sure / ss.length)}%"></i></div></td>
        <td class="n">${sure}/${ss.length} sicher<br><span class="muted">${q === null ? "–" : q + "% richtig"}</span></td></tr>`;
    }).join("");
    let ok = 0, bad = 0;
    Object.values(DB.prog).forEach(p => { ok += p.ok; bad += p.bad; });
    const ex = DB.exams.slice(-5).reverse().map(e => `<tr><td>${new Date(e.t).toLocaleDateString("de-AT")}</td><td class="n">${e.p}/${e.max}</td></tr>`).join("");
    view.append(h(`<div class="card"><div class="small muted">Insgesamt beantwortet</div><div class="stat-big">${ok + bad}</div>
      <div class="small muted">${ok + bad ? Math.round(100 * ok / (ok + bad)) : 0}% richtig</div></div>`));
    if (ex) view.append(h(`<div class="card"><b>Letzte Simulationen</b><table class="stbl">${ex}</table></div>`));
    view.append(h(`<div class="card"><b>Freigeschaltete Abschnitte</b><table class="stbl">${rows}</table></div>`));
  },

  theory() {
    titleEl.textContent = "Theorie & Begriffe";
    const act = CARDS.filter(x => selected(x.sec));
    const sure = act.filter(x => (DB.prog[x.id]?.box || 0) >= 2).length;
    const top = h(`<div class="menu" style="margin-bottom:14px"></div>`);
    const b1 = h(`<button class="btn primary">Begriffe lernen<span class="sub">${sure} von ${act.length} Begriffen sicher · aus den aktiven Themen</span></button>`);
    b1.disabled = !act.length; b1.onclick = () => go("cards", "active");
    top.append(b1); view.append(top);
    view.append(h(`<p class="small muted">Abschnitt antippen für die Zusammenfassung. 🔒 = noch nicht in der Vorlesung, aber schon lesbar.</p>`));
    for (const ch of Object.keys(CHAPTERS)) {
      const secs = SEC_ORDER.filter(x => x.split(".")[0] === ch && (TH[x] || GL[x]));
      if (!secs.length) continue;
      const c = h(`<div class="card chap"><h3>Kapitel ${ch} · ${esc(CHAPTERS[ch])}</h3><div class="secs"></div></div>`);
      for (const x of secs) {
        const n = CARDS.filter(k => k.sec === x).length;
        const b = h(`<button class="sec">${unlocked(x) ? "" : "🔒 "}${x} ${esc(SEC_TITLE[x])}<small>${n} Begriffe</small></button>`);
        b.onclick = () => go("theorySec", x);
        c.querySelector(".secs").append(b);
      }
      view.append(c);
    }
  },

  theorySec(sec) {
    titleEl.textContent = `${sec} ${SEC_TITLE[sec]}`;
    view.append(h(`<div class="card">${theoryHTML(sec)}</div>`));
    const m = h(`<div class="menu"></div>`);
    const nq = ITEMS.filter(x => x.sec === sec).length;
    const b1 = h(`<button class="btn primary">Fragen zu ${sec} üben<span class="sub">${nq} Fragen (Wahr/Falsch + Multiple Choice)</span></button>`);
    b1.disabled = !nq; b1.onclick = () => go("train", "sec:" + sec);
    const b2 = h(`<button class="btn">Begriffe zu ${sec} lernen</button>`);
    b2.onclick = () => go("cards", "sec:" + sec);
    m.append(b1, b2); view.append(m);
  },

  cards(mode) {
    const secMode = mode.startsWith("sec:") ? mode.slice(4) : null;
    titleEl.textContent = secMode ? `Begriffe ${secMode}` : "Begriffe lernen";
    const pool = () => secMode ? CARDS.filter(x => x.sec === secMode) : CARDS.filter(x => selected(x.sec));
    let n = 0, right = 0;
    const next = () => {
      const k = pick(pool());
      view.innerHTML = "";
      if (!k) { view.append(h(`<div class="card empty"><p>Keine Karten in den gewählten Themen.</p></div>`)); return; }
      recent = [k.id, ...recent].slice(0, 6);
      const c = h(`<div class="card flash">
        <div>${secChip(k.sec)}</div>
        <div class="kind" style="margin-top:6px">Was bedeutet …?</div>
        <div class="front">${fmt(k.term)}</div>
        <div class="small muted">Erklär es dir in eigenen Worten (am besten mit Beispiel), dann aufdecken.</div>
        <div class="answers"><button class="ans idk reveal">Aufdecken</button></div></div>`);
      view.append(c);
      c.querySelector(".reveal").onclick = () => {
        c.querySelector(".answers").remove();
        c.append(h(`<div class="back">${cardBack(k)}</div>`));
        const a = h(`<div class="answers"><button class="ans t">Gewusst ✓</button><button class="ans f">Nicht gewusst ✗</button></div>`);
        const rate = res => { record(k, res, false); n++; if (res === 1) right++; topinfo.textContent = `${right}/${n}`; save(); next(); };
        a.querySelector(".t").onclick = () => rate(1);
        a.querySelector(".f").onclick = () => rate(0);
        c.append(a);
        a.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
    };
    next();
  },

  settings() {
    titleEl.textContent = "Einstellungen";
    const opts = SEC_ORDER.map(s => `<option value="${s}" ${s === DB.stand ? "selected" : ""}>bis ${s} ${esc(SEC_TITLE[s])}</option>`).join("");
    const c = h(`<div class="card"><b>Stoffstand</b>
      <p class="small muted">Alles nach diesem Abschnitt ist archiviert und wird nicht abgefragt. Voreinstellung: ${esc(STAND_DEFAULT)} (${esc(STAND_HINWEIS)}).</p>
      <select>${opts}</select></div>`);
    c.querySelector("select").onchange = e => { DB.stand = e.target.value; save(); };
    view.append(c);
    const nMc = ITEMS.filter(x => x.kind === "mc").length;
    const info = h(`<div class="card small"><b>Über die Fragen</b>
      <p class="muted">${TASKS.length} Wahr/Falsch-Aufgaben (${TASKS.length * 3} Aussagen) und ${nMc} Multiple-Choice-Fragen. Altprüfungen mit offiziellem Schlüssel: 17.1., 31.1., 7.3.2025; 13.1., 31.1., 17.3.2023; 9.2.2021. Bei 25.2.2021 und den Terminen 2019 sind die Lösungen selbst ermittelt (markiert mit „Lösung inoffiziell“). Neue Fragen sind mit „Neu“ gekennzeichnet.</p>
      <p class="muted">Wie in der Prüfung: <b>Wahr</b> heißt, die Aussage folgt für <b>alle</b> Objekte aus der Annahme.</p>
      <p class="muted">💡 Tipps: In der Prüfungssimulation gibt es keine Tipps. Mit Tipp gelöste Fragen zählen als richtig, werden aber erst ohne Tipp „sicher“.</p></div>`);
    view.append(info);
    const fl = Object.keys(DB.flag || {}).filter(id => ITEM_BY_ID[id]);
    const fc = h(`<div class="card small"><b>Markierte Erklärungen (${fl.length})</b>
      <p class="muted">Fragen, bei denen du „⚑ Erklärung zu knapp“ gedrückt hast. Liste kopieren und an Claude schicken – dann kommen ausführliche Erklärungen ins nächste Update.</p></div>`);
    if (fl.length) {
      const cp = h(`<button class="btn">Liste kopieren</button>`);
      cp.onclick = async () => {
        const txt = fl.map(id => { const x = ITEM_BY_ID[id]; return `${id}: ${x.kind === "mc" ? x.mc.q : x.text}`; }).join("\n");
        try { await navigator.clipboard.writeText(txt); cp.textContent = "Kopiert ✓"; } catch (e) { prompt("Kopieren:", txt); }
      };
      const cl = h(`<button class="btn" style="margin-top:8px">Markierungen löschen</button>`);
      cl.onclick = () => { if (confirm("Alle Markierungen löschen?")) { DB.flag = {}; save(); go("settings"); } };
      fc.append(cp, cl);
    }
    view.append(fc);
    const r = h(`<button class="btn">Fortschritt zurücksetzen</button>`);
    r.onclick = () => { if (confirm("Gesamten Lernfortschritt und Statistik löschen?")) { DB.prog = {}; DB.exams = []; save(); go("home"); } };
    view.append(r);
  },
};

// ---------- Einzelfrage: Wahr/Falsch ----------
function renderTF(s, done, next) {
  const t = s.task;
  let hinted = false;
  const c = h(`<div class="card">
    <div>${secChip(s.sec)}${srcChip(t)}</div>
    <div class="stem">${fmt(t.stem)}</div>
    <div class="stmt">(${LETTERS[s.i]}) ${fmt(s.text)}</div>
    <div class="hintslot"></div>
    <div class="answers">
      <button class="ans t" data-a="1">Wahr</button>
      <button class="ans f" data-a="0">Falsch</button>
      <button class="ans idk" data-a="2">Weiß nicht</button>
    </div></div>`);
  view.append(c);
  addHint(c, s, () => { hinted = true; });
  c.querySelectorAll(".ans").forEach(b => b.onclick = () => {
    const a = +b.dataset.a;
    const res = a === 2 ? 2 : (a === s.ans ? 1 : 0);
    record(s, res, hinted); done(res);
    c.querySelector(".answers").remove();
    c.querySelector(".hintbtn")?.remove();
    const head = (res === 1 ? "Richtig!" : res === 0 ? "Leider falsch." : "Weiß nicht.") + ` Die Aussage ist ${ansWord(s.ans).toLowerCase()}.`;
    feedback(c, res, hinted, head, fmt(s.expl) + xplHTML(s.id));
    extras(c, s);
    nextBtn(c, next);
  });
}

// ---------- Einzelfrage: Multiple Choice ----------
function renderMC(s, done, next) {
  const m = s.mc;
  const multi = m.c.length > 1;
  let hinted = false;
  const order = shuffle(m.o.map((_, i) => i));
  const chosen = new Set();
  const c = h(`<div class="card">
    <div>${secChip(s.sec)}<span class="chip">Neu · Multiple Choice</span></div>
    <div class="stmt" style="margin-top:6px">${fmt(m.q)}</div>
    <div class="small muted">${multi ? "Mehrere Antworten richtig – alle richtigen wählen, dann prüfen." : "Genau eine Antwort ist richtig."}</div>
    <div class="hintslot"></div>
    <div class="opts"></div></div>`);
  const optsEl = c.querySelector(".opts");
  const btns = order.map(i => {
    const b = h(`<button class="opt">${fmt(m.o[i])}</button>`);
    b.dataset.i = i; optsEl.append(b); return b;
  });
  view.append(c);
  addHint(c, s, () => { hinted = true; });
  const finish = (idk) => {
    const correct = new Set(m.c);
    const ok = !idk && chosen.size === correct.size && [...chosen].every(i => correct.has(i));
    const res = idk ? 2 : ok ? 1 : 0;
    record(s, res, hinted); done(res);
    btns.forEach(b => {
      const i = +b.dataset.i; b.disabled = true;
      if (correct.has(i)) b.classList.add("right");
      else if (chosen.has(i)) b.classList.add("wrong");
    });
    c.querySelector(".mcctl")?.remove();
    c.querySelector(".hintbtn")?.remove();
    const sol = m.c.map(i => fmt(m.o[i])).join(" · ");
    const head = res === 1 ? "Richtig!" : res === 0 ? "Leider falsch." : "Weiß nicht.";
    feedback(c, res, hinted, head, `<div>Lösung: ${sol}</div><div style="margin-top:4px">${fmt(m.e)}</div>${xplHTML(s.id)}`);
    extras(c, s);
    nextBtn(c, next);
  };
  btns.forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (!multi) { chosen.add(i); finish(false); return; }
    chosen.has(i) ? chosen.delete(i) : chosen.add(i);
    b.classList.toggle("sel", chosen.has(i));
  });
  const ctl = h(`<div class="mcctl answers">${multi ? `<button class="ans t chk">Prüfen</button>` : ""}<button class="ans idk">Weiß nicht</button></div>`);
  ctl.querySelectorAll(".ans").forEach(x => x.style.gridColumn = "1 / -1");
  ctl.querySelector(".idk").onclick = () => finish(true);
  if (multi) ctl.querySelector(".chk").onclick = () => { if (chosen.size) finish(false); };
  c.append(ctl);
}

// ---------- Begründung wählen: erst Wahr/Falsch, dann die passende Begründung ----------
function renderWhy(s, done, next) {
  const reasons = reasonsFor(s);
  if (!reasons) return renderTF(s, done, next);
  const t = s.task;
  let hinted = false;
  const c = h(`<div class="card">
    <div>${secChip(s.sec)}${srcChip(t)}</div>
    <div class="stem">${fmt(t.stem)}</div>
    <div class="stmt">(${LETTERS[s.i]}) ${fmt(s.text)}</div>
    <div class="hintslot"></div>
    <div class="answers">
      <button class="ans t" data-a="1">Wahr</button>
      <button class="ans f" data-a="0">Falsch</button>
      <button class="ans idk" data-a="2">Weiß nicht</button>
    </div></div>`);
  view.append(c);
  addHint(c, s, () => { hinted = true; });
  const finish = (a, why) => {
    const ansOk = a === s.ans, whyOk = why === s.expl;
    const res = a === 2 ? 2 : (ansOk && whyOk ? 1 : 0);
    record(s, res, hinted); done(res);
    c.querySelector(".hintbtn")?.remove();
    const head = a === 2 ? "Weiß nicht." : ansOk && whyOk ? "Richtig – mit Begründung!"
      : ansOk ? "Antwort stimmt, Begründung nicht – das war wohl geraten." : "Leider falsch.";
    feedback(c, res, hinted, `${head} Die Aussage ist ${ansWord(s.ans).toLowerCase()}.`, `<div>Begründung: ${fmt(s.expl)}</div>${xplHTML(s.id)}`);
    extras(c, s);
    nextBtn(c, next);
  };
  c.querySelectorAll(".ans").forEach(b => b.onclick = () => {
    const a = +b.dataset.a;
    c.querySelector(".answers").remove();
    if (a === 2) return finish(2, null);
    c.append(h(`<div class="small muted" style="margin-top:12px">Deine Antwort: <b>${ansWord(a)}</b></div>`));
    const opts = shuffle([s.expl, ...reasons]);
    const w = h(`<div class="why"><div class="lbl2">Warum? Welche Begründung passt zu <i>dieser</i> Aussage?</div><div class="opts"></div></div>`);
    const btns = opts.map(o => { const ob = h(`<button class="opt">${fmt(o)}</button>`); w.querySelector(".opts").append(ob); return [ob, o]; });
    btns.forEach(([ob, o]) => ob.onclick = () => {
      btns.forEach(([x, xo]) => { x.disabled = true; if (xo === s.expl) x.classList.add("right"); else if (x === ob) x.classList.add("wrong"); });
      finish(a, o);
    });
    c.append(w);
    w.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function nextBtn(c, next) {
  const nb = h(`<button class="btn primary next">Weiter</button>`); nb.onclick = next; c.append(nb);
  nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

history.replaceState({ s: "home" }, "");
go("home");

const hadController = !!navigator.serviceWorker?.controller;
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  // Neue Version aktiv → einmal neu laden, damit neue Fragen sofort da sind
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloaded || !hadController) return; reloaded = true; location.reload();
  });
}
