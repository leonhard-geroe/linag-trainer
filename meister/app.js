"use strict";
/* LinAG Meister – Verständnis aufbauen, abrufen, prüfen, automatisieren. */

// ================= Hilfsfunktionen =================
const $ = s => document.querySelector(s);
const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const DAY = 864e5;
const isoDay = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
const today = () => isoDay(Date.now());
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / DAY);

// Mathe-Satz (wie im Trainer): Escaping, Matrizen [[a,b;c,d]], Hoch/Tief, kursive Variablen, **fett**
const ABBR = /\b(z|Z|d|D|i|I|u|U|o|O|s|S|v|V|b|B)\. ?([a-zA-Z])\./g;
function mathText(t) {
  const keep = [];
  t = t.replace(ABBR, m => { keep.push(m); return "\u0001" + (keep.length - 1) + "\u0002"; });
  t = t.replace(/(^|[\s(\[{=,;:/|])-(?=[\s\p{N}\p{L}(∞])/gu, "$1−");
  t = t.replace(/(^|[^A-Za-zÄÖÜäöüß\p{N}\u0001'’])([A-Za-z])(?![\p{L}\p{N}])/gu, "$1<i>$2</i>");
  return t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
}
function fmt(str) {
  let s = String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  s = s.replace(/\[\[([^\]]+)\]\]/g, (_, m) => '<span class="mx"><table>' + m.split(";").map(r =>
    "<tr>" + r.split(",").map(c => "<td>" + c.trim() + "</td>").join("") + "</tr>").join("") + "</table></span>");
  s = s.replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  s = s.replace(/\^([\p{L}\p{N}*])/gu, "<sup>$1</sup>").replace(/_([\p{L}\p{N}])/gu, "<sub>$1</sub>");
  s = s.split(/(<[^>]*>)/).map(p => p.startsWith("<") ? p : mathText(p)).join("");
  return `<span class="m">${s}</span>`;
}
function ring(size, pct, color, label) {
  const r = (size - 10) / 2, c = 2 * Math.PI * r;
  return `<svg class="ring" style="width:${size}px;height:${size}px" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}"/>
    <circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color || "var(--accent)"}"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.max(0, Math.min(1, pct)))}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    ${label != null ? `<text x="50%" y="50%">${label}</text>` : ""}</svg>`;
}
const ICON = {
  rev: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/></svg>',
  learn: '<svg viewBox="0 0 24 24"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg>',
  calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
  zoo: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

// ================= Speicher =================
const KEY = "meister.v1";
const DB = Object.assign({ u: {}, time: {}, plan: {}, exam: "2027-01-15", visited: {} },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} };

// ================= Lerneinheiten & Meisterschaft =================
const C = window.CONCEPTS || [];
const CBY = Object.fromEntries(C.map(c => [c.id, c]));
const CHAPTERS = { "1": "Grundlagen", "2": "Vektorräume", "3": "Lineare Abbildungen", "4": "Dualraum & LGS" };
const INTERVAL = [0, 1, 2, 4, 7, 14];
function unitsOf(c) {
  const u = [{ id: c.id + ":def", type: "def", c }];
  (c.isit || []).forEach((x, k) => u.push({ id: `${c.id}:i${k}`, type: "isit", c, k }));
  (c.lab || []).forEach((L, s) => L.vars.forEach((v, k) => u.push({ id: `${c.id}:l${s}.${k}`, type: "lab", c, s, k })));
  return u;
}
const UNITS = C.flatMap(unitsOf);
const UBY = Object.fromEntries(UNITS.map(u => [u.id, u]));
function record(id, ok, ms) {
  const t = today();
  const u = DB.u[id] || (DB.u[id] = { box: 0, last: null, ok: 0, bad: 0, n: 0, ms: 0 });
  if (ok) { if (u.last !== t || u.box === 0) u.box = Math.min(u.box + 1, 5); u.ok++; }
  else { u.box = 0; u.bad++; }
  u.last = t; u.n++;
  if (ms) u.ms = Math.round(u.ms ? u.ms * 0.6 + ms * 0.4 : ms);
  save();
}
const lvl = id => Math.min(DB.u[id]?.box || 0, 3);
const isDue = id => { const u = DB.u[id]; return !!u && daysBetween(u.last, today()) >= INTERVAL[u.box]; };
function mastery(c) { const us = unitsOf(c); return us.reduce((s, u) => s + lvl(u.id), 0) / (3 * us.length); }
const started = c => unitsOf(c).some(u => DB.u[u.id]);
function status(c) {
  const m = mastery(c);
  if (!started(c)) return { t: "Neu", col: "var(--m0)", k: 0 };
  if (m < 0.5) return { t: "Lernend", col: "var(--m1)", k: 1 };
  if (m < 0.9) return { t: "Sicher", col: "var(--m2)", k: 2 };
  return { t: "Gemeistert", col: "var(--m3)", k: 3 };
}
const dueUnits = () => UNITS.filter(u => isDue(u.id));
const nextConcept = () => C.find(c => mastery(c) < 0.34) || null;
function totalMastery() { return C.length ? C.reduce((s, c) => s + mastery(c), 0) / C.length : 0; }

// Tagesplan
function plan() {
  if (DB.plan.date !== today()) DB.plan = { date: today(), done: {}, calc: 0, zoo: 0, neu: nextConcept()?.id || null };
  return DB.plan;
}

// ================= Navigation =================
const view = $("#view"), titleEl = $("#title"), kicker = $("#kicker"), pill = $("#pill"), backBtn = $("#back");
const TABS = ["heute", "karte", "zoo", "rechnen", "stand"];
let cur = null;
function render(name, args = []) {
  cur = name;
  const deep = !TABS.includes(name);
  document.body.classList.toggle("deep", deep);
  backBtn.hidden = !deep;
  pill.hidden = true; kicker.textContent = "";
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  view.innerHTML = ""; view.className = "fade"; void view.offsetWidth;
  window.scrollTo(0, 0);
  S[name](...args);
}
function go(name, ...args) { render(name, args); history.pushState({ s: name, a: args }, ""); }
function tab(name) { render(name); history.replaceState({ s: name, a: [] }, ""); }
backBtn.onclick = () => history.back();
window.addEventListener("popstate", e => { const st = e.state && S[e.state.s] ? e.state : { s: "heute", a: [] }; render(st.s, st.a || []); });
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => tab(b.dataset.tab));
const setPill = t => { pill.textContent = t; pill.hidden = !t; };

// ================= Wahr/Falsch-Urteile (Prüfen, Labor, Wiederholen) =================
// items: {uid, pre?, q, ans, why, yes?, no?}
function judgeRun(host, items, done) {
  let i = 0; const res = [];
  const step = () => {
    host.innerHTML = "";
    if (i >= items.length) { done(res); return; }
    const it = items[i], t0 = Date.now();
    const prog = `<div class="progress">${items.map((_, k) => `<i class="${k < i ? (res[k] ? "ok" : "bad") : k === i ? "cur" : ""}"></i>`).join("")}</div>`;
    const card = h(`<div class="judge">${prog}
      <div class="timer"><i style="animation-duration:20s"></i></div>
      <div class="q">${it.pre ? `<div class="lab-satz prose small muted">${fmt(it.pre)}</div>` : ""}<div class="prose">${fmt(it.q)}</div></div>
      <div class="yn"><button class="y">${it.yes || "Wahr"}</button><button class="n">${it.no || "Falsch"}</button></div></div>`);
    host.append(card);
    const answer = a => {
      const ok = a === it.ans, ms = Date.now() - t0;
      res.push(ok); record(it.uid, ok, ms);
      card.querySelector(".yn").remove(); card.querySelector(".timer").remove();
      const fast = ok && ms < 15000 ? ` · ${(ms / 1000).toFixed(1)} s ⚡` : ok ? ` · ${(ms / 1000).toFixed(1)} s` : "";
      card.append(h(`<div class="fb ${ok ? "ok" : "bad"}"><div class="head">${ok ? "Richtig" : "Nicht ganz"} – ${it.ans ? (it.yes || "wahr") : (it.no || "falsch")}${fast}</div>
        <div class="prose" style="font-size:17px">${fmt(it.why)}</div></div>`));
      const nb = h(`<button class="btn" style="margin-top:14px">Weiter ${ICON.arrow}</button>`);
      nb.onclick = () => { i++; step(); }; card.append(nb);
      nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    card.querySelector(".y").onclick = () => answer(true);
    card.querySelector(".n").onclick = () => answer(false);
  };
  step();
}
const isitItem = (c, k) => ({ uid: `${c.id}:i${k}`, q: c.isit[k][0], ans: c.isit[k][1], why: c.isit[k][2] });
const labItem = (c, s, k) => ({ uid: `${c.id}:l${s}.${k}`, pre: "Satz: " + c.lab[s].satz, q: c.lab[s].vars[k][0], ans: c.lab[s].vars[k][1], why: c.lab[s].vars[k][2], yes: "Gilt", no: "Gilt nicht" });

// Definition abrufen (eigene Formulierung → Checkliste)
function recallDef(host, c, done) {
  host.innerHTML = "";
  host.append(h(`<div><p class="eyebrow">Aktiv abrufen</p><div class="h2">Was ist ${esc(articleFor(c.title))}?</div>
    <p class="muted small">Formuliere die Definition in eigenen Worten – schriftlich oder im Kopf. Erst dann vergleichen.</p></div>`));
  const ta = h(`<textarea placeholder="Ein … heißt …, wenn …"></textarea>`);
  const b = h(`<button class="btn" style="margin-top:12px">Vergleichen</button>`);
  host.append(ta, b);
  b.onclick = () => {
    b.remove(); ta.readOnly = true; ta.style.minHeight = "0";
    host.append(h(`<div class="defbox"><span class="tag">Definition ${c.sec}</span><div class="prose">${fmt(c.def)}</div></div>`));
    host.append(h(`<p class="eyebrow" style="margin-top:18px">Was hattest du drin?</p>`));
    const box = h(`<div class="checks"></div>`); const on = new Set();
    c.check.forEach((x, k) => {
      const el = h(`<button class="check"><span class="box"></span><span class="prose" style="font-size:17px">${fmt(x)}</span></button>`);
      el.onclick = () => { on.has(k) ? on.delete(k) : on.add(k); el.classList.toggle("on", on.has(k)); };
      box.append(el);
    });
    host.append(box);
    const fin = h(`<button class="btn">Bewerten</button>`);
    fin.onclick = () => { const ok = on.size === c.check.length; record(c.id + ":def", ok); done(ok, on.size, c.check.length); };
    host.append(fin);
  };
}
function articleFor(t) {
  const fem = /^(Lineare|Basis|Dimension|Summe|Hülle|Definition|Abbildung|Linearkombination|Dimensionsformel|Projektion)/;
  if (/^Vektorräume/.test(t)) return t;
  return (fem.test(t) ? "eine " : /^(Rang|Unterraum|Vektorraum|Erzeugendensystem|Komplement)/.test(t) ? (/^(Erzeugendensystem|Komplement)/.test(t) ? "ein " : "ein ") : "") + t;
}

// ================= Bildschirme =================
const S = {
  // ---------------- Heute ----------------
  heute() {
    titleEl.textContent = "Heute";
    kicker.textContent = new Date().toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long" });
    const p = plan(); save();
    const days = Math.max(0, Math.ceil((new Date(DB.exam) - new Date(today())) / DAY));
    const mins = Math.round((DB.time[today()] || 0) / 60);
    const tm = totalMastery();
    const nMast = C.filter(c => status(c).k === 3).length;
    view.append(h(`<div class="hero"><div class="row" style="align-items:flex-start">
      <div class="grow"><div class="big">${days}</div><div class="lbl">Tage bis zur Prüfung am ${new Date(DB.exam).toLocaleDateString("de-AT", { day: "numeric", month: "long" })}</div></div>
      ${ring(84, tm, null, Math.round(tm * 100) + "%")}</div>
      <div class="meta"><div><b>${mins} / 60</b>Minuten heute</div><div><b>${nMast} / ${C.length}</b>gemeistert</div><div><b>${dueUnits().length}</b>fällig</div></div></div>`));

    view.append(h(`<div class="sec-label">Dein Plan für heute</div>`));
    const nc = CBY[p.neu];
    const due = dueUnits().length;
    const steps = [
      { k: "rev", ic: ICON.rev, cls: "", t: "Wiederholen", s: due ? `${due} Einheiten fällig` : "Nichts fällig – stark!", min: due ? Math.min(20, Math.ceil(due * 0.4)) + " min" : "", done: p.done.rev || !due, fn: () => go("review") },
      { k: "neu", ic: ICON.learn, cls: "", t: nc ? nc.title : "Alles begonnen", s: nc ? `Neues Konzept · ${nc.sec}` : "Vertiefe in der Karte", min: "25 min", done: p.done.neu || !nc, fn: () => nc ? go("konzept", nc.id, 0) : tab("karte") },
      { k: "calc", ic: ICON.calc, cls: "gold", t: "Rechentraining", s: `${Math.min(p.calc, 10)} / 10 Aufgaben`, min: "10 min", done: p.calc >= 10, fn: () => go("gen", "mix") },
      { k: "zoo", ic: ICON.zoo, cls: "gold", t: "Gegenbeispiel-Zoo", s: `${Math.min(p.zoo, 8)} / 8 Fragen`, min: "5 min", done: p.zoo >= 8, fn: () => go("zooQuiz") }
    ];
    const pl = h(`<div class="plan"></div>`);
    steps.forEach(st => {
      const b = h(`<button class="step ${st.done ? "done" : ""}"><span class="ic ${st.cls}">${st.done ? ICON.check : st.ic}</span>
        <span class="grow"><b>${esc(st.t)}</b><span class="sub">${esc(st.s)}</span></span><span class="min">${st.min}</span></button>`);
      b.onclick = st.fn; pl.append(b);
    });
    view.append(pl);
    const open = steps.find(s => !s.done);
    if (open) { const b = h(`<button class="btn" style="margin-top:16px">${open === steps[0] ? "Session starten" : "Weiter mit: " + esc(open.t)} ${ICON.arrow}</button>`); b.onclick = open.fn; view.append(b); }
    else view.append(h(`<div class="card flat" style="margin-top:16px;text-align:center"><div class="h3">Plan erledigt 🎉</div><p class="muted small" style="margin:4px 0 0">Wenn du noch Zeit hast: ein Konzept in der Karte vertiefen.</p></div>`));
  },

  // ---------------- Karte ----------------
  karte() {
    titleEl.textContent = "Landkarte"; kicker.textContent = "Stoff bis 15.01.";
    const nxt = nextConcept();
    for (const ch of ["1", "2", "3", "4"]) {
      const cs = C.filter(c => c.ch === ch);
      const sec = h(`<div class="chapter"></div>`);
      const m = cs.length ? Math.round(100 * cs.reduce((s, c) => s + mastery(c), 0) / cs.length) : 0;
      sec.append(h(`<div class="chapter-head"><span class="num">${ch}</span><span class="t">${CHAPTERS[ch]}</span><span class="p">${cs.length ? m + " %" : "bald"}</span></div>`));
      const path = h(`<div class="path"></div>`);
      if (!cs.length) path.append(h(`<div class="node soon"><div class="grow"><div class="name">Kommt in der nächsten Ausbaustufe</div><div class="state">Inhalte in Arbeit</div></div></div>`));
      cs.forEach(c => {
        const st = status(c), mm = mastery(c);
        const n = h(`<button class="node ${c === nxt ? "next" : ""}" style="--mc:${st.col}">
          <div class="grow"><div class="sec">${c.sec}${c === nxt ? " · als Nächstes" : ""}</div><div class="name">${esc(c.title)}</div><div class="state">${st.t}</div></div>
          ${ring(44, mm, st.col, "")}</button>`);
        n.onclick = () => go("konzept", c.id, started(c) ? 1 : 0);
        path.append(n);
      });
      sec.append(path); view.append(sec);
    }
  },

  // ---------------- Konzept ----------------
  konzept(id, stepIdx = 0) {
    const c = CBY[id];
    titleEl.textContent = c.title; kicker.textContent = `Abschnitt ${c.sec}`;
    const st = status(c); setPill(st.t);
    const seg = h(`<div class="seg">${["Verstehen", "Abrufen", "Prüfen", "Labor"].map((t, k) => `<button data-k="${k}"><span class="n">${k + 1}</span>${t}</button>`).join("")}</div>`);
    const body = h(`<div></div>`);
    view.append(seg, body);
    const show = k => {
      seg.querySelectorAll("button").forEach(b => b.classList.toggle("on", +b.dataset.k === k));
      body.innerHTML = ""; window.scrollTo(0, 0);
      history.replaceState({ s: "konzept", a: [id, k] }, "");
      STEP[k](c, body, () => show(k + 1 <= 3 ? k + 1 : 3), k);
    };
    seg.querySelectorAll("button").forEach(b => b.onclick = () => show(+b.dataset.k));
    show(stepIdx);
  },

  // ---------------- Wiederholen ----------------
  review() {
    titleEl.textContent = "Wiederholen"; kicker.textContent = "Fällige Einheiten";
    const due = shuffle(dueUnits()).slice(0, 25);
    if (!due.length) { view.append(h(`<div class="empty"><div class="big">✓</div><p class="muted">Nichts fällig. Morgen kommt wieder etwas dran.</p></div>`)); plan().done.rev = true; save(); return; }
    const defs = due.filter(u => u.type === "def"), rest = due.filter(u => u.type !== "def");
    const host = h(`<div></div>`); view.append(host);
    const items = rest.map(u => u.type === "isit" ? isitItem(u.c, u.k) : labItem(u.c, u.s, u.k));
    const runDefs = (k) => {
      if (k >= defs.length) return finish();
      recallDef(host, defs[k].c, () => runDefs(k + 1));
    };
    const finish = () => { plan().done.rev = true; save(); host.innerHTML = ""; host.append(h(`<div class="empty"><div class="big">✓</div><p>Wiederholung geschafft.</p></div>`));
      const b = h(`<button class="btn">Zurück zu Heute</button>`); b.onclick = () => tab("heute"); host.append(b); };
    judgeRun(host, items, () => runDefs(0));
  },

  // ---------------- Zoo ----------------
  zoo(filter = "alle") {
    titleEl.textContent = "Beispiel-Zoo"; kicker.textContent = "Standard-Gegenbeispiele";
    const kinds = { alle: "Alle", abb: "Abbildungen", raum: "Räume", mat: "Matrizen", alg: "Strukturen" };
    const KN = { abb: "Abbildung", raum: "Raum / Menge", mat: "Matrix", alg: "Struktur" };
    const qb = h(`<button class="btn ghost" style="margin-bottom:14px">${ICON.zoo} Zoo-Quiz: Finde das Gegenbeispiel</button>`);
    qb.onclick = () => go("zooQuiz"); view.append(qb);
    const fl = h(`<div class="filters">${Object.entries(kinds).map(([k, t]) => `<button data-k="${k}" class="${k === filter ? "on" : ""}">${t}</button>`).join("")}</div>`);
    fl.querySelectorAll("button").forEach(b => b.onclick = () => { history.replaceState({ s: "zoo", a: [b.dataset.k] }, ""); render("zoo", [b.dataset.k]); });
    view.append(fl);
    const g = h(`<div class="zgrid"></div>`);
    ZOO.filter(z => filter === "alle" || z.kind === filter).forEach(z => {
      const b = h(`<button class="zc"><span class="k">${KN[z.kind]}</span><span class="nm">${fmt(z.name)}</span><span class="ds">${fmt(z.desc)}</span></button>`);
      b.onclick = () => go("zooDetail", z.id); g.append(b);
    });
    view.append(g);
  },
  zooDetail(id) {
    const z = ZOO.find(x => x.id === id);
    titleEl.innerHTML = fmt(z.name); kicker.textContent = "Beispiel-Zoo";
    view.append(h(`<div class="card"><div class="prose">${fmt(z.desc)}</div></div>`));
    const rows = ZOO_PROPS[z.kind].map(([k, t]) => {
      const v = z.p[k]; const cls = v === true ? "t" : v === false ? "f" : "n";
      return `<tr><td>${esc(t)}${z.why?.[k] ? `<span class="w">${fmt(z.why[k])}</span>` : ""}</td><td class="v ${cls}">${v === true ? "ja" : v === false ? "nein" : "–"}</td></tr>`;
    }).join("");
    view.append(h(`<div class="card"><p class="eyebrow">Eigenschaften</p><table class="props">${rows}</table></div>`));
    view.append(h(`<div class="idea"><p class="eyebrow">Wofür gut</p><div class="prose" style="font-size:17px">${fmt(z.use)}</div></div>`));
  },
  zooQuiz() {
    titleEl.textContent = "Zoo-Quiz"; kicker.textContent = "Finde das passende Objekt";
    let n = 0, right = 0;
    const host = h(`<div></div>`); view.append(host);
    const next = () => {
      host.innerHTML = "";
      const q = zooQuestion(); if (!q) return;
      setPill(`${right}/${n}`);
      host.append(h(`<div><p class="eyebrow">Gegenbeispiel gesucht</p><div class="h2" style="margin-bottom:16px">${q.text}</div></div>`));
      const opts = h(`<div class="opts"></div>`); const t0 = Date.now();
      q.opts.forEach(z => {
        const b = h(`<button class="opt"><div class="h3">${fmt(z.name)}</div><div class="small muted">${fmt(z.desc)}</div></button>`);
        b.onclick = () => {
          const ok = z === q.target; n++; if (ok) right++;
          record("zoo:" + q.target.id, ok, Date.now() - t0);
          const p = plan(); p.zoo++; save(); setPill(`${right}/${n}`);
          opts.querySelectorAll(".opt").forEach((x, k) => { x.disabled = true; const o = q.opts[k];
            x.classList.add(o === q.target ? "right" : x === b ? "wrong" : "x");
            x.append(h(`<div class="tiny" style="margin-top:6px">${q.props.map(([pk, pt]) => `${fmt(pt)}: <b>${o.p[pk] ? "ja" : "nein"}</b>`).join(" · ")}</div>`)); });
          host.append(h(`<div class="fb ${ok ? "ok" : "bad"}"><div class="head">${ok ? "Genau" : "Gesucht war: " + fmt(q.target.name)}</div><div class="prose" style="font-size:17px">${fmt(q.target.use)}</div></div>`));
          const nb = h(`<button class="btn" style="margin-top:14px">${p.zoo >= 8 && n >= 8 ? "Fertig für heute ✓ – weiter" : "Nächste"} ${ICON.arrow}</button>`);
          nb.onclick = next; host.append(nb); nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
        opts.append(b);
      });
      host.append(opts);
    };
    next();
  },

  // ---------------- Rechnen ----------------
  rechnen() {
    titleEl.textContent = "Rechnen"; kicker.textContent = "Bis es automatisch geht";
    const mix = h(`<button class="btn" style="margin-bottom:6px">${ICON.calc} Gemischtes Training</button>`); mix.onclick = () => go("gen", "mix"); view.append(mix);
    view.append(h(`<div class="sec-label">Aufgabentypen</div>`));
    const g = h(`<div class="gens"></div>`);
    Object.entries(GEN).forEach(([k, G]) => {
      const u = DB.u["gen:" + k]; const acc = u && u.n ? Math.round(100 * u.ok / u.n) : null;
      const b = h(`<button class="step"><span class="ic gold">${ICON.calc}</span><span class="grow"><b>${fmt(G.title)}</b><span class="sub">${fmt(G.sub)}</span></span>
        <span class="min">${acc == null ? "neu" : acc + " %"}</span></button>`);
      b.onclick = () => go("gen", k); g.append(b);
    });
    view.append(g);
  },
  gen(kind) {
    titleEl.innerHTML = kind === "mix" ? "Gemischtes Rechnen" : fmt(GEN[kind].title); kicker.textContent = "Rechnen";
    let n = 0, right = 0;
    const host = h(`<div></div>`); view.append(host);
    const next = () => {
      host.innerHTML = "";
      const k = kind === "mix" ? pick(Object.keys(GEN)) : kind;
      const G = GEN[k], P = G.make();
      setPill(`${right}/${n}`);
      host.append(h(`<div class="card"><p class="eyebrow">${fmt(G.title)}</p><div class="prose task">${P.q}</div></div>`));
      const t0 = Date.now();
      const check = (val) => {
        const ok = P.check(val); n++; if (ok) right++;
        record("gen:" + k, ok, Date.now() - t0);
        const p = plan(); p.calc++; save(); setPill(`${right}/${n}`);
        host.querySelectorAll("button, input").forEach(x => x.disabled = true);
        host.append(h(`<div class="fb ${ok ? "ok" : "bad"}"><div class="head">${ok ? "Richtig" : "Lösung: " + P.sol}</div><div class="prose" style="font-size:17px">${P.expl}</div></div>`));
        const nb = h(`<button class="btn" style="margin-top:14px">Nächste Aufgabe ${ICON.arrow}</button>`);
        nb.onclick = next; host.append(nb); nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      if (P.choices) {
        const pad = h(`<div class="numpad" style="grid-template-columns:repeat(${Math.min(4, P.choices.length)},1fr)"></div>`);
        P.choices.forEach(ch => { const b = h(`<button>${ch}</button>`); b.onclick = () => check(ch); pad.append(b); });
        host.append(pad);
      } else {
        const row = h(`<div class="inrow"></div>`);
        const ins = P.inputs.map(lbl => { const w = h(`<label class="row" style="gap:8px"><span class="prose">${lbl}</span><input class="num" type="number" inputmode="numeric"></label>`); row.append(w); return w.querySelector("input"); });
        const b = h(`<button class="btn" style="width:auto;padding:13px 22px">Prüfen</button>`);
        b.onclick = () => { if (ins.some(x => x.value === "")) return; check(ins.map(x => +x.value)); };
        row.append(b); host.append(row); ins[0].focus();
      }
    };
    next();
  },

  // ---------------- Stand ----------------
  stand() {
    titleEl.textContent = "Dein Stand"; kicker.textContent = "Fortschritt";
    const daysActive = Object.keys(DB.time).filter(d => DB.time[d] >= 300).length;
    const total = Math.round(Object.values(DB.time).reduce((a, b) => a + b, 0) / 60);
    const nM = C.filter(c => status(c).k === 3).length;
    view.append(h(`<div class="kv"><div><b>${daysActive}</b><span>Lerntage</span></div><div><b>${total}</b><span>Minuten</span></div><div><b>${nM}/${C.length}</b><span>gemeistert</span></div></div>`));
    // Minuten der letzten 14 Tage
    const days = [...Array(14)].map((_, k) => isoDay(Date.now() - (13 - k) * DAY));
    const mx = Math.max(60, ...days.map(d => (DB.time[d] || 0) / 60));
    view.append(h(`<div class="card" style="margin-top:14px"><p class="eyebrow">Minuten pro Tag · Ziel 60</p><div class="bars">${days.map(d =>
      `<div><i class="${d === today() ? "today" : ""}" style="height:${Math.max(2, 100 * (DB.time[d] || 0) / 60 / mx)}%"></i><span>${new Date(d).getDate()}</span></div>`).join("")}</div></div>`));
    // Kapitel
    for (const ch of Object.keys(CHAPTERS)) {
      const cs = C.filter(c => c.ch === ch); if (!cs.length) continue;
      const cnt = [0, 0, 0, 0]; cs.forEach(c => cnt[status(c).k]++);
      const col = ["var(--m0)", "var(--m1)", "var(--m2)", "var(--m3)"];
      const card = h(`<div class="card"><div class="row"><div class="grow"><p class="eyebrow" style="margin:0">Kapitel ${ch}</p><div class="h3">${CHAPTERS[ch]}</div></div></div>
        <div class="meter" style="margin-top:12px">${cnt.map((x, k) => `<i style="width:${100 * x / cs.length}%;background:${col[k]}"></i>`).join("")}</div>
        <div class="legend">${["Neu", "Lernend", "Sicher", "Gemeistert"].map((t, k) => `<span><i class="dot" style="background:${col[k]}"></i>${t} ${cnt[k]}</span>`).join("")}</div>
        <div class="stack" style="margin-top:14px"></div></div>`);
      const st = card.querySelector(".stack");
      cs.forEach(c => { const s = status(c);
        const r = h(`<button class="row" style="border:0;background:none;padding:4px 0;text-align:left;cursor:pointer;width:100%">${ring(36, mastery(c), s.col, "")}
          <span class="grow"><span class="prose" style="font-size:16px">${esc(c.title)}</span><br><span class="tiny muted">${c.sec} · ${s.t}</span></span></button>`);
        r.onclick = () => go("konzept", c.id, 1); st.append(r); });
      view.append(card);
    }
    view.append(h(`<p class="tiny muted" style="text-align:center;margin-top:20px">„Gemeistert“ = jede Einheit an 3 verschiedenen Tagen richtig.</p>`));
  }
};

// ================= Lernschritte eines Konzepts =================
const STEP = [
  // 1 Verstehen
  (c, body, next) => {
    DB.visited[c.id] = true; save();
    body.append(h(`<div class="idea"><p class="eyebrow">Die Idee</p><div class="prose">${fmt(c.idee)}</div></div>`));
    body.append(h(`<div class="defbox"><span class="tag">Definition ${c.sec}</span><div class="prose">${fmt(c.def)}</div></div>`));
    if (c.ex?.length) body.append(h(`<div><p class="eyebrow" style="margin-top:22px">Beispiele</p><ul class="list yes">${c.ex.map(([a, w]) =>
      `<li><span class="mk">✓</span><span class="prose" style="font-size:17px">${fmt(a)}<span class="why">${fmt(w)}</span></span></li>`).join("")}</ul></div>`));
    if (c.non?.length) body.append(h(`<div><p class="eyebrow" style="margin-top:22px">Keine Beispiele – und warum</p><ul class="list no">${c.non.map(([a, w]) =>
      `<li><span class="mk">✗</span><span class="prose" style="font-size:17px">${fmt(a)}<span class="why">${fmt(w)}</span></span></li>`).join("")}</ul></div>`));
    const b = h(`<button class="btn" style="margin-top:22px">Verstanden – jetzt abrufen ${ICON.arrow}</button>`); b.onclick = next; body.append(b);
  },
  // 2 Abrufen
  (c, body, next) => {
    recallDef(body, c, (ok, have, all) => {
      body.innerHTML = "";
      body.append(h(`<div class="fb ${ok ? "ok" : "bad"}"><div class="head">${ok ? "Vollständig ✓" : `${have} von ${all} Kernpunkten`}</div>
        <div class="small">${ok ? "Die Definition sitzt. Sie kommt in ein paar Tagen zur Wiederholung." : "Kein Problem – die Definition kommt morgen wieder. Lies die fehlenden Punkte noch einmal laut."}</div></div>`));
      const b = h(`<button class="btn" style="margin-top:14px">Weiter: Prüfen ${ICON.arrow}</button>`); b.onclick = next; body.append(b);
    });
  },
  // 3 Prüfen
  (c, body, next) => {
    body.append(h(`<p class="muted small" style="margin:0 0 10px">Schnell entscheiden: Stimmt die Aussage <b>immer</b>? Ziel: unter 15 Sekunden.</p>`));
    const host = h(`<div></div>`); body.append(host);
    judgeRun(host, shuffle(c.isit.map((_, k) => isitItem(c, k))), res => {
      const r = res.filter(Boolean).length;
      host.append(h(`<div class="card" style="text-align:center"><div style="display:flex;justify-content:center">${ring(96, r / res.length, r === res.length ? "var(--ok)" : "var(--gold)", `${r}/${res.length}`)}</div>
        <div class="h3" style="margin-top:10px">${r === res.length ? "Alles richtig" : "Fehler kommen morgen wieder"}</div></div>`));
      const b = h(`<button class="btn">Weiter: Satz-Labor ${ICON.arrow}</button>`); b.onclick = next; host.append(b);
    });
  },
  // 4 Labor
  (c, body) => {
    body.append(h(`<p class="muted small" style="margin:0 0 10px">Ein Satz – leicht verändert. Gilt er noch? Genau so sind Prüfungsfragen gebaut.</p>`));
    const host = h(`<div></div>`); body.append(host);
    const items = (c.lab || []).flatMap((L, s) => L.vars.map((_, k) => labItem(c, s, k)));
    judgeRun(host, items, res => {
      const p = plan(); if (p.neu === c.id) p.done.neu = true; save();
      const r = res.filter(Boolean).length;
      host.append(h(`<div class="card" style="text-align:center"><div class="h2">${esc(c.title)} ✓</div>
        <p class="muted small">Labor: ${r}/${res.length} richtig. Status: <b>${status(c).t}</b>. Ab jetzt kommt das Konzept in die Wiederholung.</p></div>`));
      const b = h(`<button class="btn">Zurück zu Heute</button>`); b.onclick = () => tab("heute"); host.append(b);
    });
  }
];

// ================= Zoo-Quiz =================
function zooQuestion() {
  for (let tries = 0; tries < 60; tries++) {
    const kind = pick(["abb", "abb", "raum", "mat", "alg"]);
    const pool = ZOO.filter(z => z.kind === kind);
    const target = pick(pool);
    const props = ZOO_PROPS[kind].filter(([k]) => target.p[k] !== null && target.p[k] !== undefined);
    const yes = props.filter(([k]) => target.p[k] === true), no = props.filter(([k]) => target.p[k] === false);
    if (!yes.length || !no.length) continue;
    const a = pick(yes), b = pick(no);
    const fits = z => z.p[a[0]] === true && z.p[b[0]] === false;
    const others = shuffle(pool.filter(z => z !== target && !fits(z) && z.p[a[0]] != null && z.p[b[0]] != null)).slice(0, 3);
    if (others.length < 2) continue;
    if (pool.filter(fits).length > 1) continue; // eindeutig
    return { target, props: [a, b], opts: shuffle([target, ...others]),
      text: `Welches Objekt ist <b>${fmt(a[1])}</b>, aber <b>nicht ${fmt(b[1])}</b>?` };
  }
  return null;
}

// ================= Rechen-Generatoren =================
const mod = (a, p) => ((a % p) + p) % p;
function inv(a, p) { for (let x = 1; x < p; x++) if (mod(a * x, p) === 1) return x; return 0; }
function rref(M, p) { // Zeilenstufenform über ℤ_p, gibt [Rang, Matrix]
  const A = M.map(r => r.map(x => mod(x, p))); let r = 0;
  for (let c = 0; c < A[0].length && r < A.length; c++) {
    let piv = A.findIndex((row, i) => i >= r && row[c] !== 0); if (piv < 0) continue;
    [A[r], A[piv]] = [A[piv], A[r]];
    const iv = inv(A[r][c], p); A[r] = A[r].map(x => mod(x * iv, p));
    for (let i = 0; i < A.length; i++) if (i !== r && A[i][c]) { const f = A[i][c]; A[i] = A[i].map((x, j) => mod(x - f * A[r][j], p)); }
    r++;
  }
  return [r, A];
}
const mat = M => `[[${M.map(r => r.join(",")).join(";")}]]`;
const vec = v => `(${v.join(",")})`;
function randRankMatrix(m, n, p) {
  const r = rnd(1, Math.min(m, n)); const base = [];
  while (base.length < r) { const v = [...Array(n)].map(() => rnd(0, p - 1)); if (rref([...base, v], p)[0] === base.length + 1) base.push(v); }
  const rows = base.slice();
  while (rows.length < m) { const co = base.map(() => rnd(0, p - 1)); rows.push([...Array(n)].map((_, j) => mod(base.reduce((s, b, i) => s + co[i] * b[j], 0), p))); }
  return shuffle(rows);
}
const GEN = {
  rang: { title: "Rang über ℤ_p", sub: "Matrix auf Zeilenstufenform bringen",
    make() { const p = pick([2, 3, 5]), m = 3, n = pick([3, 4]); const M = randRankMatrix(m, n, p); const [r, R] = rref(M, p);
      return { q: fmt(`Rang von ${mat(M)} über ℤ_${p}?`), choices: [0, 1, 2, 3], check: v => v === r, sol: r,
        expl: fmt(`Reduzierte Zeilenstufenform über ℤ_${p}: ${mat(R)} – ${r} Zeile${r === 1 ? "" : "n"} ≠ 0. Achtung: in ℤ_${p} rechnet man modulo ${p}.`) }; } },
  zaehlen: { title: "Abzählen über ℤ_p", sub: "Elemente, Geraden, Basen",
    make() { const p = pick([2, 3, 5]), n = rnd(2, 4); const t = rnd(0, 3);
      if (t === 0) return { q: fmt(`Wie viele Elemente hat ein ${n}-dimensionaler Vektorraum über ℤ_${p}?`), inputs: ["Anzahl ="], check: v => v[0] === p ** n, sol: p ** n, expl: fmt(`Jede der ${n} Koordinaten hat ${p} Werte: ${p}^${n} = ${p ** n}.`) };
      if (t === 1) { const a = (p ** n - 1) / (p - 1); return { q: fmt(`Wie viele 1-dimensionale Unterräume hat (ℤ_${p})^${n}?`), inputs: ["Anzahl ="], check: v => v[0] === a, sol: a, expl: fmt(`${p}^${n} − 1 = ${p ** n - 1} Vektoren ≠ θ; jede Gerade enthält ${p} − 1 = ${p - 1} davon ⇒ ${p ** n - 1}/${p - 1} = ${a}.`) }; }
      if (t === 2) { const a = (p * p - 1) * (p * p - p); return { q: fmt(`Wie viele geordnete Basen hat (ℤ_${p})²? (= |GL_2(ℤ_${p})|)`), inputs: ["Anzahl ="], check: v => v[0] === a, sol: a, expl: fmt(`Erster Vektor ≠ θ: ${p * p} − 1 = ${p * p - 1}. Zweiter nicht in der Geraden des ersten: ${p * p} − ${p} = ${p * p - p}. Produkt ${a}.`) }; }
      const k = rnd(1, n - 1); return { q: fmt(`Ein ${k}-dimensionaler Unterraum von (ℤ_${p})^${n} hat wie viele Elemente?`), inputs: ["Anzahl ="], check: v => v[0] === p ** k, sol: p ** k, expl: fmt(`Nur die Dimension des Unterraums zählt: ${p}^${k} = ${p ** k}.`) }; } },
  lu: { title: "Linear unabhängig?", sub: "drei Vektoren über ℤ_p",
    make() { const p = pick([2, 3, 5]); const M = randRankMatrix(3, 3, p); const [r, R] = rref(M, p); const ok = r === 3;
      return { q: fmt(`Sind ${M.map(vec).join(", ")} linear unabhängig über ℤ_${p}?`), choices: ["Ja", "Nein"], check: v => (v === "Ja") === ok, sol: ok ? "Ja" : "Nein",
        expl: fmt(`Als Zeilen einer Matrix: Zeilenstufenform ${mat(R)} hat Rang ${r}. ${ok ? "Rang 3 ⇒ l.u." : `Rang ${r} < 3 ⇒ l.a.`}`) }; } },
  huelle: { title: "Liegt v in der Hülle?", sub: "v ∈ [u, w] über ℤ_p",
    make() { const p = pick([2, 3, 5]); let u, w; do { u = [0, 0, 0].map(() => rnd(0, p - 1)); w = [0, 0, 0].map(() => rnd(0, p - 1)); } while (rref([u, w], p)[0] < 2);
      const inside = Math.random() < 0.5; let v;
      if (inside) { const a = rnd(0, p - 1), b = rnd(0, p - 1); v = u.map((x, i) => mod(a * x + b * w[i], p)); }
      else do { v = [0, 0, 0].map(() => rnd(0, p - 1)); } while (rref([u, w, v], p)[0] < 3);
      const ok = rref([u, w, v], p)[0] === 2;
      return { q: fmt(`Liegt v = ${vec(v)} in [${vec(u)}, ${vec(w)}] über ℤ_${p}?`), choices: ["Ja", "Nein"], check: x => (x === "Ja") === ok, sol: ok ? "Ja" : "Nein",
        expl: fmt(`v ∈ [u, w] ⇔ rg(u, w, v) = rg(u, w) = 2. Hier rg(u, w, v) = ${rref([u, w, v], p)[0]}.`) }; } },
  koord: { title: "Koordinaten bzgl. Basis", sub: "v = a·b_1 + b·b_2 im ℚ²",
    make() { let b1, b2; do { b1 = [rnd(-2, 3), rnd(-2, 3)]; b2 = [rnd(-2, 3), rnd(-2, 3)]; } while (Math.abs(b1[0] * b2[1] - b1[1] * b2[0]) !== 1);
      const a = rnd(-4, 4), b = rnd(-4, 4); const v = [a * b1[0] + b * b2[0], a * b1[1] + b * b2[1]];
      return { q: fmt(`Koordinaten von v = ${vec(v)} bezüglich der Basis b_1 = ${vec(b1)}, b_2 = ${vec(b2)}?`), inputs: [fmt("a ="), fmt("b =")], check: x => x[0] === a && x[1] === b, sol: `(${a}, ${b})`,
        expl: fmt(`Ansatz a·b_1 + b·b_2 = v liefert das LGS ${b1[0]}a + ${b2[0]}b = ${v[0]}, ${b1[1]}a + ${b2[1]}b = ${v[1]} ⇒ a = ${a}, b = ${b}. Probe: ${a}·${vec(b1)} + ${b}·${vec(b2)} = ${vec(v)}.`) }; } },
  dimf: { title: "Dimensionsformel", sub: "Schnitt und Summe abschätzen",
    make() { const n = rnd(4, 9), u = rnd(1, n - 1), w = rnd(1, n - 1);
      if (Math.random() < 0.5) { const lo = Math.max(0, u + w - n);
        return { q: fmt(`dim V = ${n}, dim U = ${u}, dim W = ${w}. Wie groß ist dim(U ∩ W) **mindestens**?`), inputs: ["mindestens"], check: x => x[0] === lo, sol: lo,
          expl: fmt(`dim(U ∩ W) = ${u} + ${w} − dim(U + W) ≥ ${u + w} − ${n} ${u + w - n < 0 ? "< 0, also ≥ 0" : "= " + lo}.`) }; }
      const s = rnd(Math.max(0, u + w - n), Math.min(u, w));
      return { q: fmt(`dim U = ${u}, dim W = ${w}, dim(U ∩ W) = ${s}. dim(U + W) = ?`), inputs: ["dim ="], check: x => x[0] === u + w - s, sol: u + w - s,
        expl: fmt(`dim(U + W) = ${u} + ${w} − ${s} = ${u + w - s}.`) }; } }
};

// ================= Lernzeit messen =================
// Zählt nur auf Lern-Bildschirmen und nur, wenn in den letzten 45 s getippt/geschrieben wurde.
const LEARN = new Set(["konzept", "review", "gen", "zooQuiz", "zooDetail"]);
let lastAct = 0;
["pointerdown", "keydown", "input"].forEach(ev => addEventListener(ev, () => lastAct = Date.now(), { passive: true }));
if (DB.tv !== 2) { DB.time = {}; DB.tv = 2; save(); } // alte, falsch gezählte Zeit verwerfen
setInterval(() => {
  if (document.visibilityState !== "visible" || !LEARN.has(cur) || Date.now() - lastAct > 45000) return;
  DB.time[today()] = (DB.time[today()] || 0) + 10; save();
}, 10000);

// ================= Start =================
history.replaceState({ s: "heute", a: [] }, "");
render("heute");
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  const had = !!navigator.serviceWorker.controller; let re = false;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (re || !had) return; re = true; location.reload(); });
}
