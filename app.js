"use strict";
// ---------- Daten aufbereiten ----------
const SEC_ORDER = SECTIONS.map(s => s[0]);
const SEC_TITLE = Object.fromEntries(SECTIONS);
const secIdx = s => SEC_ORDER.indexOf(s);
const LETTERS = ["A", "B", "C"];

// Aufgaben mit gültigem Abschnitt
const TASKS = Q.filter(q => secIdx(q.sec) >= 0);
// Einzelaussagen
const STMTS = [];
for (const q of TASKS) {
  q.s.forEach((it, i) => {
    const sec = it[3] && secIdx(it[3]) >= 0 ? it[3] : q.sec;
    STMTS.push({ id: q.id + "-" + LETTERS[i], task: q, i, text: it[0], ans: it[1], expl: it[2], sec });
  });
}

// ---------- Speicher ----------
const KEY = "linag.v1";
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
}
const DB = Object.assign({ prog: {}, stand: STAND_DEFAULT, off: [], exams: [] }, load());
if (secIdx(DB.stand) < 0) DB.stand = STAND_DEFAULT;
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
// Neuer Stoffstand per Update → lokalen Stand mitziehen (nur nach vorne)
if (DB.lastDefault !== STAND_DEFAULT) {
  if (secIdx(STAND_DEFAULT) > secIdx(DB.stand)) DB.stand = STAND_DEFAULT;
  DB.lastDefault = STAND_DEFAULT; save();
}

const unlocked = sec => secIdx(sec) <= secIdx(DB.stand);
const selected = sec => unlocked(sec) && !DB.off.includes(sec);
const activeStmts = () => STMTS.filter(s => selected(s.sec));
const activeTasks = () => TASKS.filter(t => selected(t.sec));
const P = id => DB.prog[id] || (DB.prog[id] = { box: 0, seen: 0, ok: 0, bad: 0, t: 0 });
const isMistake = s => { const p = DB.prog[s.id]; return p && p.bad > 0 && p.box < 2; };

function record(s, res) { // res: 1 richtig, 0 falsch, 2 weiß nicht
  const p = P(s.id);
  p.seen++; p.t = Date.now();
  if (res === 1) { p.ok++; p.box = Math.min(p.box + 1, 5); }
  else { p.bad++; p.box = 0; }
}

// ---------- Formatierung ----------
function fmt(str) {
  let s = String(str);
  s = s.replace(/\[\[([^\]]+)\]\]/g, (_, m) =>
    '<table class="mx">' + m.split(";").map(r =>
      "<tr>" + r.split(",").map(c => "<td>" + c.trim().replace(/^-/, "−") + "</td>").join("") + "</tr>").join("") + "</table>");
  s = s.replace(/_\{([^}]*)\}/g, "<sub>$1</sub>");
  s = s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  s = s.replace(/\^([\p{L}\p{N}*])/gu, "<sup>$1</sup>");
  s = s.replace(/_([\p{L}\p{N}])/gu, "<sub>$1</sub>");
  return s;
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
function go(name, ...args) {
  current = name;
  view.innerHTML = ""; topinfo.textContent = "";
  backBtn.hidden = name === "home";
  window.scrollTo(0, 0);
  SCREENS[name](...args);
  if (name !== "home" && history.state?.s !== name) history.pushState({ s: name }, "");
}
backBtn.onclick = () => history.back();
window.addEventListener("popstate", () => { if (current !== "home") { current = "home"; go("home"); } });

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

// ---------- Screens ----------
const SCREENS = {
  home() {
    titleEl.textContent = "LinAG Trainer";
    const act = activeStmts();
    const allUnl = STMTS.filter(s => unlocked(s.sec));
    const arch = STMTS.length - allUnl.length;
    const sure = act.filter(s => (DB.prog[s.id]?.box || 0) >= 2).length;
    const mist = act.filter(isMistake).length;
    const nTasks = activeTasks().length;
    const pct = act.length ? Math.round(100 * sure / act.length) : 0;
    view.append(h(`<div class="card">
      <div class="row"><div class="grow">
        <div class="small muted">Stoff bis Abschnitt ${esc(DB.stand)} · ${esc(SEC_TITLE[DB.stand])}</div>
        <div class="stat-big">${pct}%</div>
        <div class="small muted">${sure} von ${act.length} aktiven Aussagen sicher (2× in Folge richtig)</div>
      </div></div>
      <div class="bar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
      <div class="small muted" style="margin-top:8px">${arch} Aussagen archiviert (Stoff noch nicht behandelt)</div>
    </div>`));
    const m = h(`<div class="menu"></div>`);
    const add = (label, sub, fn, primary, dis) => {
      const b = h(`<button class="btn ${primary ? "primary" : ""}">${label}<span class="sub">${sub}</span></button>`);
      b.disabled = !!dis; b.onclick = fn; m.append(b);
    };
    add("Schnelltraining", "Einzelne Aussagen · wahr oder falsch?", () => go("train", "all"), true, !act.length);
    add(`Fehler wiederholen (${mist})`, "Falsch oder mit „weiß nicht“ beantwortete Aussagen", () => go("train", "mist"), false, !mist);
    add("Prüfungssimulation", `Bis zu 15 Aufgaben à 3 Teilfragen · Punkte 4/1/0 · ${nTasks} Aufgaben verfügbar`, () => go("exam"), false, !nTasks);
    add("Themen wählen", `${SEC_ORDER.filter(selected).length} Abschnitte aktiv`, () => go("topics"));
    add("Statistik", "Trefferquote pro Abschnitt", () => go("stats"));
    add("Einstellungen", "Stoffstand, Fortschritt zurücksetzen", () => go("settings"));
    view.append(m);
  },

  train(mode) {
    titleEl.textContent = mode === "mist" ? "Fehler wiederholen" : "Schnelltraining";
    let n = 0, right = 0;
    const next = () => {
      const pool = mode === "mist" ? activeStmts().filter(isMistake) : activeStmts();
      const s = pick(pool);
      view.innerHTML = "";
      topinfo.textContent = n ? `${right}/${n}` : "";
      if (!s) {
        view.append(h(`<div class="card empty"><div class="stat-big">🎉</div><p>${mode === "mist" ? "Keine offenen Fehler mehr!" : "Keine Aussagen in den gewählten Themen."}</p></div>`));
        const b = h(`<button class="btn primary">Zur Übersicht</button>`); b.onclick = () => history.back(); view.append(b);
        return;
      }
      recent = [s.id, ...recent].slice(0, 6);
      const t = s.task;
      const c = h(`<div class="card">
        <div>${secChip(s.sec)}${srcChip(t)}</div>
        <div class="stem">${fmt(t.stem)}</div>
        <div class="stmt">(${LETTERS[s.i]}) ${fmt(s.text)}</div>
        <div class="answers">
          <button class="ans t" data-a="1">Wahr</button>
          <button class="ans f" data-a="0">Falsch</button>
          <button class="ans idk" data-a="2">Weiß nicht</button>
        </div></div>`);
      view.append(c);
      c.querySelectorAll(".ans").forEach(b => b.onclick = () => {
        const a = +b.dataset.a;
        const res = a === 2 ? 2 : (a === s.ans ? 1 : 0);
        record(s, res); save();
        n++; if (res === 1) right++;
        topinfo.textContent = `${right}/${n}`;
        c.querySelector(".answers").remove();
        const cls = res === 1 ? "ok" : res === 0 ? "bad" : "idk";
        const head = res === 1 ? "Richtig!" : res === 0 ? "Leider falsch." : "Weiß nicht";
        c.append(h(`<div class="fb ${cls}"><b>${head} Die Aussage ist ${ansWord(s.ans).toLowerCase()}.</b>${fmt(s.expl)}</div>`));
        const nb = h(`<button class="btn primary next">Weiter</button>`); nb.onclick = next; c.append(nb);
        nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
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
      t.s.forEach((it, i) => record(STMTS.find(s => s.id === t.id + "-" + LETTERS[i]), res[i]));
      const c = h(`<div class="card"><div><span class="pts">${pts} P.</span><b>Aufgabe ${k + 1}</b></div>
        <div>${srcChip(t)}</div><div class="stem">${fmt(t.stem)}</div></div>`);
      t.s.forEach((it, i) => {
        const r = res[i], cls = r === 1 ? "ok" : r === 0 ? "bad" : "idk";
        const mark = r === 1 ? "✓ richtig" : r === 0 ? "✗ falsch" : "– weiß nicht";
        c.append(h(`<div class="part"><span class="lbl">(${LETTERS[i]})</span>${fmt(it[0])}
          <div class="small" style="margin-top:6px"><span class="res ${cls}">${mark}</span> · Lösung: <b>${ansWord(it[1])}</b></div>
          <div class="small muted">${fmt(it[2])}</div></div>`));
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
          const cnt = STMTS.filter(x => x.sec === s).length;
          const lock = !unlocked(s);
          const b = h(`<button class="sec ${lock ? "locked" : selected(s) ? "on" : ""}">${lock ? "🔒 " : ""}${s} ${esc(SEC_TITLE[s])}<small>${cnt} Aussagen${lock ? " · archiviert" : ""}</small></button>`);
          if (!lock) b.onclick = () => {
            DB.off = DB.off.includes(s) ? DB.off.filter(x => x !== s) : [...DB.off, s];
            save(); draw();
          };
          wrap.append(b);
        }
        box.append(c);
      }
      topinfo.textContent = `${activeStmts().length} aktiv`;
    };
    draw();
    view.append(box);
  },

  stats() {
    titleEl.textContent = "Statistik";
    const rows = SEC_ORDER.filter(unlocked).map(sec => {
      const ss = STMTS.filter(s => s.sec === sec);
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

  settings() {
    titleEl.textContent = "Einstellungen";
    const opts = SEC_ORDER.map(s => `<option value="${s}" ${s === DB.stand ? "selected" : ""}>bis ${s} ${esc(SEC_TITLE[s])}</option>`).join("");
    const c = h(`<div class="card"><b>Stoffstand</b>
      <p class="small muted">Alles nach diesem Abschnitt ist archiviert und wird nicht abgefragt. Voreinstellung: ${esc(STAND_DEFAULT)} (${esc(STAND_HINWEIS)}).</p>
      <select>${opts}</select></div>`);
    c.querySelector("select").onchange = e => { DB.stand = e.target.value; save(); };
    view.append(c);
    const info = h(`<div class="card small"><b>Über die Fragen</b>
      <p class="muted">${TASKS.length} Aufgaben · ${STMTS.length} Aussagen. Altprüfungen mit offiziellem Schlüssel: 17.1., 31.1., 7.3.2025; 13.1., 31.1., 17.3.2023; 9.2.2021. Bei 25.2.2021 und den Terminen 2019 sind die Lösungen selbst ermittelt (markiert mit „Lösung inoffiziell“). Neue Fragen sind mit „Neu“ gekennzeichnet.</p>
      <p class="muted">Wie in der Prüfung: <b>Wahr</b> heißt, die Aussage folgt für <b>alle</b> Objekte aus der Annahme.</p></div>`);
    view.append(info);
    const r = h(`<button class="btn">Fortschritt zurücksetzen</button>`);
    r.onclick = () => { if (confirm("Gesamten Lernfortschritt und Statistik löschen?")) { DB.prog = {}; DB.exams = []; save(); go("home"); } };
    view.append(r);
  },
};

history.replaceState({ s: "home" }, "");
go("home");

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
