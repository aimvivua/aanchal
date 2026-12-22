/* Aanchal: Health and Grow screens. */
"use strict";

function subnav(tab, items){
  const cur = UI.sub[tab];
  return `<nav class="subnav" aria-label="${t("tab_"+tab)}">${items.map(([k,label]) => `<button class="chip ${cur===k?"on":""}" data-act="sub" data-tab="${tab}" data-sub="${k}">${label}</button>`).join("")}</nav>`;
}

/* ---------- vaccines ---------- */
function vaxStatus(k){
  const today = todayISO(), soon = addDays(today, 30);
  return VAX[k.plan || "iap"].map(v => {
    const due = (k.due && k.due[v.k]) || addDays(k.dob, v.d);
    const given = k.vax[v.k];
    const s = given ? "done" : due < today ? "over" : due <= soon ? "soon" : "up";
    return {k:v.k, n:v.n, due, given, s};
  });
}
function vaxHTML(){
  const k = kid(), st = vaxStatus(k);
  const grp = (label, cls, arr, limit) => arr.length ? `<h3 class="gh ${cls}">${label} · ${arr.length}</h3><ul class="vlist">${arr.slice(0, limit || 999).map(v => `
    <li class="${cls}"><div><b>${esc(v.n)}</b><br><button class="link small" data-act="vaxDue" data-k="${v.k}">${v.given && v.given.g !== "yes" ? t("given")+": "+niceDate(v.given.g) : v.given ? t("given") : niceDate(v.due)}</button></div>
    <div class="vb">${v.given ? `<button class="btn ghost sm" data-act="vaxUndo" data-k="${v.k}">${t("undo")}</button>` :
      `<button class="btn sm" data-act="vaxGive" data-k="${v.k}">✓ ${t("mark_given")}</button><button class="btn ghost sm" data-act="ics" data-k="${v.k}" title="${t("add_cal")}">📅</button>`}</div></li>`).join("")}</ul>` : "";
  const over = st.filter(v => v.s === "over"), soon = st.filter(v => v.s === "soon"), up = st.filter(v => v.s === "up"), done = st.filter(v => v.s === "done");
  return `<section class="card">
    <div class="ch"><h2>💉 ${t("vaccines")}</h2>
    <div class="chips sm"><button class="chip ${k.plan==="iap"?"on":""}" data-act="vaxPlan" data-v="iap">IAP</button><button class="chip ${k.plan==="uip"?"on":""}" data-act="vaxPlan" data-v="uip">UIP</button></div></div>
    <p class="small mut">${t("vax_note")}</p>
    ${grp(t("overdue"), "over", over)}${grp(t("due_soon"), "soon", soon)}${grp(t("upcoming"), "up", up, 6)}
    <details><summary>${t("given")} · ${done.length}</summary>${grp("", "done", done)}</details>
  </section>`;
}
function icsFor(name, date){
  const d = date.replace(/-/g,""), k = kid();
  const nd = addDays(date, 1).replace(/-/g,"");
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Aanchal//EN","BEGIN:VEVENT","UID:"+uid()+"@aanchal",
    "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z",
    "DTSTART;VALUE=DATE:"+d, "DTEND;VALUE=DATE:"+nd,
    "SUMMARY:"+k.name+": "+name, "DESCRIPTION:Vaccine due. Reminder from Aanchal.",
    "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:"+k.name+": "+name,"END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
}

/* ---------- medicines ---------- */
function lastDose(mid){ return S.log.filter(e => e.k === "med" && e.mid === mid).sort((a,b) => b.ts - a.ts)[0]; }
function medRow(m, inSheet){
  const ld = lastDose(m.id);
  return `<li class="med ${m.active === false ? "off" : ""}"><div><b>💊 ${esc(m.name)}</b> <span class="pill">${esc(m.dose)}</span>
    ${m.gap ? `<span class="mut small nowrap"> · ≥ ${m.gap} ${t("hrs")}</span>` : ""}
    ${m.note ? `<br><span class="small">${esc(m.note)}</span>` : ""}
    <br><span class="small ${ld ? "" : "mut"}">${ld ? `${t("last_given")}: ${hm(ld.ts)} ${iso(ld.ts) !== todayISO() ? niceDate(iso(ld.ts)) : ""} · ${dur(Date.now()-ld.ts)} ${t("ago")} · ${esc(memberName(ld.by))}` : t("never")}</span></div>
    <div class="vb">${m.active === false ? "" : `<button class="btn sm" data-act="giveMed" data-id="${m.id}">${t("give_now")}</button>`}
    ${inSheet || S.care.on ? "" : `<button class="btn ghost sm" data-act="toggleMed" data-id="${m.id}">${m.active === false ? t("active") : t("stop_med")}</button>`}</div></li>`;
}
function medGiveList(){
  const meds = kid().meds.filter(m => m.active !== false);
  return `${meds.length ? `<ul class="vlist">${meds.map(m => medRow(m, true)).join("")}</ul>` : `<p class="mut">${t("none")}</p>`}
    ${S.care.on ? "" : `<button class="btn ghost wide" data-act="medForm">＋ ${t("med_add")}</button>`}
    <p class="small mut">${t("med_safe")}</p>`;
}
function medsHTML(){
  const k = kid();
  return `<section class="card"><div class="ch"><h2>💊 ${t("medicines")}</h2><button class="btn sm" data-act="medForm">＋ ${t("add")}</button></div>
    ${k.meds.length ? `<ul class="vlist">${k.meds.map(m => medRow(m)).join("")}</ul>` : `<p class="mut">${t("none")}</p>`}
    <p class="small mut">${t("med_safe")}</p></section>
    <section class="card"><div class="ch"><h2>📋 ${t("care_instr")}</h2><button class="btn sm" data-act="instrForm">＋ ${t("add")}</button></div>
    ${k.instr.length ? `<ul class="plain">${k.instr.map(i => `<li>• ${esc(i.text)} <button class="x" data-act="delInstr" data-id="${i.id}">✕</button></li>`).join("")}</ul>` : `<p class="mut small">${t("instr_ph")}</p>`}</section>`;
}
function medForm(){
  sheet(`<h2>💊 ${t("med_add")}</h2><div class="form">
    <label>${t("med_name")}<input id="md_name"></label>
    <label>${t("med_dose")}<input id="md_dose"></label>
    <label>${t("med_gap")}<input id="md_gap" type="number" inputmode="numeric" min="0" max="48"></label>
    <label>${t("med_note")}<textarea id="md_note" rows="2"></textarea></label>
    <p class="small mut">${t("med_safe")}</p>
    <button class="btn" data-act="saveMed">${t("save")}</button><button class="btn ghost" data-act="close">${t("cancel")}</button></div>`);
}

/* ---------- sick day ---------- */
function sickHTML(){
  const k = kid(), sel = UI.tri || {};
  const anyRed = Object.keys(sel).some(x => x.startsWith("r") && sel[x]);
  const anyAmber = Object.keys(sel).some(x => x.startsWith("a") && sel[x]);
  const temps = S.log.filter(e => e.kid === k.id && e.k === "temp").sort((a,b) => b.ts - a.ts).slice(0, 8);
  const sec = (key, cls, pre) => `<details class="tri ${cls}" ${cls!=="green"?"open":""}><summary>${L(TRIAGE[key].t)}</summary>
    ${key === "green" ? `<ul class="plain">${TRIAGE[key].items.map(i => `<li>• ${L(i)}</li>`).join("")}</ul>` :
    `<ul class="ticks">${TRIAGE[key].items.map((i,n) => `<li><label class="${sel[pre+n]?"sel":""}"><input type="checkbox" data-act="tri" data-id="${pre+n}" ${sel[pre+n]?"checked":""}> ${L(i)}</label></li>`).join("")}</ul>`}</details>`;
  const others = S.members.filter(m => m.id !== S.me);
  return `
  ${anyRed ? `<section class="card banner red"><h2>🚨 ${L(TRIAGE.red.t)}</h2><div class="row"><a class="btn red" href="tel:112">${t("call112")}</a><a class="btn red" href="tel:108">${t("call108")}</a></div></section>` :
    anyAmber ? `<section class="card banner amber"><h2>🩺 ${L(TRIAGE.amber.t)}</h2>${k.docPh ? `<a class="btn" href="tel:${esc(k.docPh)}">📞 ${t("call_doc")}</a>` : ""}</section>` : ""}
  <section class="card"><h2>🤒 ${t("sickday")}</h2><p class="mut">${t("tick_any")}</p>
    ${sec("red","red","r")}${sec("amber","amber","a")}${sec("green","green","g")}
    <p class="small">${L(TRIAGE.note)}</p></section>
  <section class="card"><div class="ch"><h2>🌡️ ${t("temp_log")}</h2><button class="btn sm" data-act="log" data-k="temp">＋ ${t("add")}</button></div>
    ${temps.length ? `<ul class="plain">${temps.map(e => `<li class="${e.c>=38?"hot":""}">${niceDate(iso(e.ts))} ${hm(e.ts)} · <b>${e.c}°C</b> (${(e.c*9/5+32).toFixed(1)}°F)${e.c>=38?" · "+t("fever"):""}</li>`).join("")}</ul>` : `<p class="mut">${t("none")}</p>`}</section>
  <section class="card"><h2>🏫 ${t("daycare")}</h2><p>${L(TRIAGE.daycare)}</p></section>
  <section class="card"><h2>🤝 ${t("backup_care")}</h2>
    ${others.length ? `<div class="chips">${others.map(m => `<button class="chip" data-act="backupAsk" data-id="${m.id}">${esc(m.name)}</button>`).join("")}</div>` : `<p class="mut small">${t("none")}</p>`}
    <button class="btn ghost wide" data-act="template" data-id="sickleave">✉️ ${t("msg_manager")}</button></section>`;
}

/* ---------- growth ---------- */
function growthChart(pts, dob){
  if (pts.length < 2) return "";
  const xs = pts.map(p => ageMonths(dob, p.d) + (parseISO(p.d).getDate()/31)), ys = pts.map(p => p.w);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys) * 0.9, y1 = Math.max(...ys) * 1.05;
  const W = 320, H = 160, P = 28;
  const X = x => P + (x - x0) / ((x1 - x0) || 1) * (W - P - 10), Y = y => H - P + 6 - (y - y0) / ((y1 - y0) || 1) * (H - P - 10);
  const path = pts.map((p,i) => (i ? "L" : "M") + X(xs[i]).toFixed(1) + " " + Y(ys[i]).toFixed(1)).join(" ");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("w")}">
    <line x1="${P}" y1="${H-P+6}" x2="${W-6}" y2="${H-P+6}" class="ax"/><line x1="${P}" y1="6" x2="${P}" y2="${H-P+6}" class="ax"/>
    <text x="4" y="${Y(y1)+4}" class="tk">${y1.toFixed(1)}</text><text x="4" y="${Y(y0)}" class="tk">${y0.toFixed(1)}</text>
    <text x="${P}" y="${H-4}" class="tk">${Math.floor(x0)} ${t("mo")}</text><text x="${W-40}" y="${H-4}" class="tk">${Math.floor(x1)} ${t("mo")}</text>
    <path d="${path}" class="ln"/>${pts.map((p,i) => `<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(ys[i]).toFixed(1)}" r="4" class="dt"/>`).join("")}</svg>`;
}
function growthHTML(){
  const k = kid(), pts = k.growth.slice().sort((a,b) => a.d < b.d ? -1 : 1);
  return `<section class="card"><div class="ch"><h2>📏 ${t("growth")}</h2><button class="btn sm" data-act="growthForm">＋ ${t("add")}</button></div>
    ${growthChart(pts.filter(p => p.w), k.dob)}
    ${pts.length ? `<table class="tbl"><thead><tr><th>${t("date")}</th><th>kg</th><th>cm</th><th>${t("hc")}</th><th></th></tr></thead><tbody>
      ${pts.slice().reverse().map(p => `<tr><td>${niceDate(p.d)}</td><td>${p.w||"–"}</td><td>${p.h||"–"}</td><td>${p.hc||"–"}</td><td><button class="x" data-act="delGrowth" data-d="${p.d}">✕</button></td></tr>`).join("")}</tbody></table>` : `<p class="mut">${t("none")}</p>`}
    <p class="small mut">${t("growth_note")}</p></section>`;
}
function growthForm(){
  sheet(`<h2>📏 ${t("add_growth")}</h2><div class="form">
    <label>${t("date")}<input id="gr_d" type="date" value="${todayISO()}" max="${todayISO()}"></label>
    <div class="grid3"><label>${t("w")}<input id="gr_w" type="number" step="0.01" inputmode="decimal"></label>
    <label>${t("h")}<input id="gr_h" type="number" step="0.1" inputmode="decimal"></label>
    <label>${t("hc")}<input id="gr_hc" type="number" step="0.1" inputmode="decimal"></label></div>
    <button class="btn" data-act="saveGrowth">${t("save")}</button><button class="btn ghost" data-act="close">${t("cancel")}</button></div>`);
}

/* ---------- health summary (printable) ---------- */
function summaryHTML(){
  const k = kid(), st = vaxStatus(k), g = k.growth.slice().sort((a,b) => a.d < b.d ? 1 : -1)[0];
  const ill = S.log.filter(e => e.kid === k.id && (e.k === "temp" || e.k === "visit" || e.k === "med")).sort((a,b) => b.ts - a.ts).slice(0, 15);
  return `<section class="card printable" id="printArea">
    <h2>${esc(k.name)} · ${t("summary")}</h2>
    <p>${t("dob")}: ${niceDate(k.dob)} (${ageText(k.dob)})${k.blood ? " · "+t("blood")+": "+esc(k.blood) : ""}</p>
    ${k.allergy ? `<p><b>${t("allergy")}:</b> ${esc(k.allergy)}</p>` : ""}
    ${g ? `<p>${t("growth")} (${niceDate(g.d)}): ${g.w ? g.w+" kg" : ""} ${g.h ? "· "+g.h+" cm" : ""} ${g.hc ? "· "+t("hc")+" "+g.hc : ""}</p>` : ""}
    <h3>${t("vaccines")} (${(k.plan||"iap").toUpperCase()})</h3>
    <p class="small">${t("overdue")}: ${st.filter(v=>v.s==="over").map(v=>esc(v.n)).join(", ") || t("none")}<br>
    ${t("upcoming")}: ${st.filter(v=>v.s==="soon"||v.s==="up").slice(0,4).map(v=>esc(v.n)+" ("+niceDate(v.due)+")").join(", ") || t("none")}</p>
    <h3>${t("medicines")}</h3><p class="small">${k.meds.filter(m=>m.active!==false).map(m=>esc(m.name+" "+m.dose)).join(", ") || t("none")}</p>
    <h3>${t("temp_log")} / ${t("visit")}</h3>
    <ul class="plain small">${ill.map(e => `<li>${niceDate(iso(e.ts))} ${hm(e.ts)} · ${t(e.k)}: ${esc(entryText(e))}</li>`).join("") || `<li>${t("none")}</li>`}</ul>
    <p class="small mut">${t("app")} · ${todayISO()}</p>
  </section>
  <button class="btn wide" data-act="print">🖨️ ${t("print_sum")}</button>`;
}

function healthHTML(){
  const sub = UI.sub.health;
  const nav = subnav("health", [["vax","💉 "+t("vaccines")],["growth","📏 "+t("growth")],["meds","💊 "+t("medicines")],["medguide","🧮 "+H("Medicine guide","दवा गाइड")],["sick","🤒 "+t("sickday")],["sum","📄 "+t("summary")]]);
  const body = sub === "meds" ? medsHTML() : sub === "medguide" ? medGuideHTML() : sub === "sick" ? sickHTML() : sub === "growth" ? growthHTML() : sub === "sum" ? summaryHTML() : vaxHTML();
  return nav + body + `<p class="disc">${t("disclaimer")}</p>`;
}

/* ---------- GROW: milestones ---------- */
function msHTML(){
  const k = kid(), m = ageMonths(k.dob);
  const groups = MILESTONES;
  let idx = groups.findIndex(gr => gr.m > m); // next group
  if (idx === -1) idx = groups.length;
  const cur = idx > 0 ? groups[idx-1] : null, nxt = groups[idx];
  const box = (gr, title) => !gr ? "" : `<section class="card"><div class="ch"><h2>${title}</h2><span class="pill">${gr.m < 24 ? gr.m+" "+t("mo") : (gr.m/12)+" "+t("yrs")}</span></div>
    <ul class="ticks">${gr.items.map((it,i) => { const key = gr.m+"_"+i; return `<li><label class="${k.ms[key]?"done":""}"><input type="checkbox" data-act="ms" data-k="${key}" ${k.ms[key]?"checked":""}> ${L(it)}</label></li>`; }).join("")}</ul></section>`;
  const flags = REDFLAGS.filter(f => f.m <= m + 3);
  const autism = m >= 16 && m <= 31;
  return `<p class="small mut pad">${t("ms_note")}</p>
    ${autism ? `<div class="alert amber static">🧩 ${t("autism_due")}</div>` : ""}
    ${box(cur, "🌱 "+t("age_now"))}${box(nxt, "🌿 "+t("next_up"))}
    <section class="card soft"><h2>🔎 ${t("redflags")}</h2><ul class="plain">${flags.map(f => `<li>• ${L(f)}</li>`).join("")}</ul></section>
    <details class="card"><summary>${t("earlier")}</summary>${groups.filter(gr => gr.m < (cur ? cur.m : 0)).map(gr => box(gr, gr.m+" "+t("mo"))).join("")}</details>`;
}

/* ---------- GROW: play ---------- */
function playHTML(){
  const list = playFor(UI.energy);
  return `<section class="card warm"><h2>🌇 ${t("evening20")}</h2><p class="mut">${t("energy_q")}</p>
    <div class="chips">${[1,2,3].map(e => `<button class="chip ${UI.energy===e?"on":""}" data-act="energy" data-e="${e}">${["😴","🙂","⚡"][e-1]} ${t("e"+e)}</button>`).join("")}</div></section>
    ${list.map(p => playCard(p)).join("")}
    <section class="card soft"><h2>📞 ${t("need20")}</h2><ul class="plain">${SOLO.map(s => `<li>• ${L(s)}</li>`).join("")}</ul></section>`;
}

/* ---------- GROW: food ---------- */
function mondayOf(d){ const x = parseISO(d); const day = (x.getDay() + 6) % 7; x.setDate(x.getDate() - day); return iso(x); }
function mealsFor(slot){ return MEALS.filter(m => m.s === slot && m.d.includes(S.diet || "v")); }
function makePlan(){
  const r = () => Math.random();
  const shuffle = a => a.map(x => [r(), x]).sort((p,q) => p[0]-q[0]).map(p => p[1]);
  const B = shuffle(mealsFor("b")), M = shuffle(mealsFor("m")), K = shuffle(mealsFor("k"));
  const days = [];
  for (let i = 0; i < 7; i++) days.push({b:B[i % B.length].id, l:M[(i*2) % M.length].id, k:K[i % K.length].id, d:M[(i*2+1) % M.length].id});
  S.meal = {week: mondayOf(todayISO()), days}; save();
}
const mealById = id => MEALS.find(m => m.id === id);
function foodHTML(){
  if (!S.meal || S.meal.week !== mondayOf(todayISO())) makePlan();
  const dn = lang() === "hi" ? ["सोम","मंगल","बुध","गुरु","शुक्र","शनि","रवि"] : ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const cell = (d, slot) => { const m = mealById(S.meal.days[d][slot]); if (!m) return ""; const v = nutOf(RECIPE[m.id]); return `<button class="meal" data-act="swapMeal" data-d="${d}" data-s="${slot}">${esc(L(m.n))}${m.f ? " <span title='"+t("iron")+"'>🩸</span>" : ""}<small>${Math.round(v[0])} kcal · ${v[1].toFixed(1)} g P</small></button>`; };
  const ings = new Set(); S.meal.days.forEach(d => ["b","l","k","d"].forEach(s => { const m = mealById(d[s]); if (m) m.i.forEach(x => ings.add(x)); }));
  const tiffin = MEALS.filter(m => m.t && m.d.includes(S.diet || "v"));
  return `${ageMonths(kid().dob) < 12 ? `<section class="card soft"><p>${H("This plan is for ages 1 and up. For 6 to 12 months, see Ages & stages: starting solids.","ये योजना 1 साल और ऊपर के लिए है। 6 से 12 महीने के लिए उम्र के पड़ाव में ठोस खाना शुरू करना देखें।")}</p></section>` : ""}<section class="card">
    <div class="ch"><h2>🍲 ${t("week_plan")}</h2><button class="btn sm ghost" data-act="newPlan">🔀 ${t("new_plan")}</button></div>
    <div class="chips sm">${["v","e","n","j"].map((d,i) => `<button class="chip ${S.diet===d?"on":""}" data-act="diet" data-v="${d}">${t(["veg","egg","nonveg","jain"][i])}</button>`).join("")}</div>
    <p class="small mut">🩸 = ${t("iron")} · ${t("swap")}: tap a dish</p>
    <div class="week">${S.meal.days.map((d,i) => `<div class="day ${i===todayIdx?"today":""}"><h4>${dn[i]}</h4>
      <div class="slot"><span>${t("b")}</span>${cell(i,"b")}</div><div class="slot"><span>${t("l")}</span>${cell(i,"l")}</div>
      <div class="slot"><span>${t("k")}</span>${cell(i,"k")}</div><div class="slot"><span>${t("d")}</span>${cell(i,"d")}</div></div>`).join("")}</div>
  </section>
  <section class="card"><div class="ch"><h2>🛒 ${t("grocery")}</h2><button class="btn sm ghost" data-act="shareGrocery">📤</button></div>
    <p>${[...ings].map(i => L(ING[i])).join(" · ")}</p></section>
  <section class="card"><h2>🥗 ${t("food_rules")}</h2><ul class="plain">${FOODRULES.map(r => `<li>• ${L(r)}</li>`).join("")}</ul>
    <p class="small"><a href="https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI24thJune2024fin.pdf" target="_blank" rel="noopener">${t("sources")}: ICMR-NIN 2024</a></p></section>
  <section class="card banner amber"><h2>⚠️ ${t("choking")}</h2><ul class="plain">${CHOKING.map(r => `<li>• ${L(r)}</li>`).join("")}</ul></section>
  <section class="card"><h2>🍱 ${t("tiffin")}</h2><ul class="plain">${tiffin.map(m => `<li>• ${esc(L(m.n))}${m.x ? ` <span class="small mut">(${esc(L(m.x))})</span>` : ""}</li>`).join("")}</ul></section>`;
}

/* ---------- GROW: sleep ---------- */
function sleepHTML(){
  const k = kid(), m = ageMonths(k.dob);
  const need = SLEEPNEED.find(s => m >= s.from && m <= s.to);
  const now = Date.now();
  const last24 = S.log.filter(e => e.kid === k.id && e.k === "sleep").reduce((a,e) => a + sleepIn(e, now - 864e5, now), 0);
  const days = []; for (let i = 6; i >= 0; i--) { const d = addDays(todayISO(), -i); const st = parseISO(d).getTime(); days.push({d, ms: S.log.filter(e => e.kid === k.id && e.k === "sleep").reduce((a,e) => a + sleepIn(e, st, st + 864e5), 0)}); }
  const mx = Math.max(15*36e5, ...days.map(d => d.ms));
  const os = openSleep();
  return `<section class="card"><h2>😴 ${t("sleep_24")}</h2>
    <p class="big">${dur(last24)}</p>${need ? `<p class="mut">${t("sleep_need")}: ${need.min}–${need.max} ${t("hrs")} (AASM)</p>` : ""}
    <div class="row">${os ? `<button class="btn" data-act="wake">🌞 ${t("woke_up")}</button>` : `<button class="btn" data-act="asleep">😴 ${t("fell_asleep")}</button>`}<button class="btn ghost" data-act="log" data-k="sleep">＋ ${t("add")}</button></div></section>
  <section class="card"><h2>${t("last7")}</h2><div class="bars">${days.map(d => `<div class="bar"><i style="height:${Math.round(d.ms/mx*100)}%"></i><span>${dur(d.ms).replace(/ ?\d+ ?(m|मिनट)$/,"")}</span><em>${parseISO(d.d).getDate()}</em></div>`).join("")}</div>
    ${need ? `<p class="small mut">${t("sleep_need")}: ${need.min}–${need.max} ${t("hrs")}</p>` : ""}</section>
  ${checklistCard("🌙 "+t("bedtime"), "bed", "bDone")}
  ${guideCard("g_sleep")}`;
}

/* ---------- GROW: behaviour ---------- */
function behaveHTML(){
  return `<div class="tiles">${BEHAVE.map(b => `<button class="tile" data-act="behave" data-id="${b.id}"><span>${b.i}</span>${L(b.t)}</button>`).join("")}</div>
    <p class="small mut pad">WHO guidelines on parenting (2022) support warm, non-violent parenting. <a href="https://www.who.int/publications/i/item/9789240065505" target="_blank" rel="noopener">${t("sources")}</a></p>`;
}
function behaveSheet(id){
  const b = BEHAVE.find(x => x.id === id);
  sheet(`<h2>${b.i} ${L(b.t)}</h2>
    <div class="bstep now"><h3>⏱️ ${lang()==="hi" ? "अभी (30 सेकंड)" : "Right now (30 seconds)"}</h3><p>${L(b.now)}</p></div>
    <div class="bstep later"><h3>🌱 ${lang()==="hi" ? "बाद में" : "Later"}</h3><p>${L(b.later)}</p></div>
    <div class="bstep avoid"><h3>🚫 ${lang()==="hi" ? "इनसे बचें" : "Avoid"}</h3><p>${L(b.avoid)}</p></div>
    <button class="btn ghost wide" data-act="close">${t("close")}</button>`);
}

/* ---------- GROW: screens ---------- */
function screenHTML(){
  const k = kid(), m = ageMonths(k.dob);
  const tod = kidLog(todayISO()).filter(e => e.k === "screen").reduce((a,e) => a + e.min, 0);
  const days = []; for (let i = 6; i >= 0; i--) { const d = addDays(todayISO(), -i); days.push({d, v: kidLog(d).filter(e => e.k === "screen").reduce((a,e) => a + e.min, 0)}); }
  const lim = m < 24 ? 0 : 60;
  const mx = Math.max(60, ...days.map(d => d.v));
  return `<section class="card"><h2>📺 ${t("screen_today")}</h2>
    <p class="big ${tod > lim ? "warn" : ""}">${tod} ${t("minutes")}</p>
    <div class="row">${[10,15,30].map(v => `<button class="btn ghost" data-act="saveScreen" data-v="${v}">＋${v}</button>`).join("")}</div>
    <div class="bars">${days.map(d => `<div class="bar"><i style="height:${Math.round(d.v/mx*100)}%" class="${d.v>lim?"warn":""}"></i><span>${d.v}</span><em>${parseISO(d.d).getDate()}</em></div>`).join("")}</div></section>
  ${guideCard("g_screen")}
  <section class="card soft"><h2>📞 ${t("need20")}</h2><ul class="plain">${SOLO.map(s => `<li>• ${L(s)}</li>`).join("")}</ul></section>`;
}

/* ---------- GROW: guides ---------- */
function guideCard(id){
  const gd = GUIDES.find(x => x.id === id);
  return `<section class="card guide"><h2>${gd.i} ${L(gd.t)}</h2><ul class="plain">${gd.pts.map(p => `<li>• ${L(p)}</li>`).join("")}</ul>
    ${gd.src ? `<p class="small"><a href="${gd.src}" target="_blank" rel="noopener">${t("sources")} ↗</a></p>` : ""}</section>`;
}
function guidesHTML(){
  return `<div class="tiles">${GUIDES.map(gd => `<button class="tile" data-act="guide" data-id="${gd.id}"><span>${gd.i}</span>${L(gd.t)}</button>`).join("")}</div>
  ${Object.keys(CHECKLISTS).map(k => checklistBox(k)).join("")}`;
}
function checklistBox(key){
  const c = CHECKLISTS[key]; S.checks[key] = S.checks[key] || {};
  const st = S.checks[key];
  const n = c.items.filter((_,i) => st[i]).length;
  return `<details class="card"><summary>✅ ${L(c.t)} <span class="pill">${n}/${c.items.length}</span></summary>
    <ul class="ticks">${c.items.map((it,i) => `<li><label class="${st[i]?"done":""}"><input type="checkbox" data-act="chk" data-c="${key}" data-i="${i}" ${st[i]?"checked":""}> ${L(it)}</label></li>`).join("")}</ul></details>`;
}

function growHTML(){
  const sub = UI.sub.grow;
  const nav = subnav("grow", [["ages","🧭 "+H("Ages & stages","उम्र के पड़ाव")],["ms","🌱 "+t("milestones")],["play","🧸 "+t("play")],["games","🎮 "+H("Games","खेल")],["food","🍲 "+t("foodtab")],["nutri","📊 "+H("Nutrition","पोषण")],["sleep","😴 "+t("sleeptab")],["behave","🌪️ "+t("behaviour")],["screen","📺 "+t("screens")],["guides","📚 "+t("guides")]]);
  const body = {ages:agesHTML, ms:msHTML, play:playHTML, games:gamesHTML, food:foodHTML, nutri:nutriHTML, sleep:sleepHTML, behave:behaveHTML, screen:screenHTML, guides:guidesHTML}[sub] || msHTML;
  return nav + body();
}
