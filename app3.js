/* Aanchal: Me tab, caregiver mode, sharing links, emergency, actions, start-up. */
"use strict";

/* ---------- ME ---------- */
function meHomeHTML(){
  const ck = S.checkins.slice(-2);
  const low = ck.length === 2 && ck.every(c => c.f <= 2);
  const k = kid();
  return `
  ${low ? `<section class="card banner soft"><p>💗 ${t("checkin_low")}</p><a class="btn" href="tel:14416">📞 Tele-MANAS 14416</a></section>` : ""}
  <section class="card soft"><h2>💛 ${t("goodenough")}</h2><p class="quote">${L(pick(GOODENOUGH, daySeed()+3))}</p></section>
  <section class="card"><div class="ch"><h2>🗓️ ${t("checkin")}</h2><button class="btn sm" data-act="checkin">${t("start")}</button></div>
    ${S.checkins.length ? `<div class="ckrow">${S.checkins.slice(-6).map(c => `<span title="${niceDate(c.d)}">${["😣","😕","😐","🙂","😊"][c.f-1]}</span>`).join("")}</div>` : ""}</section>
  <section class="card"><h2>🌿 ${t("resets")}</h2><ul class="resets">${RESETS.map((r,i) => `<li><button class="reset" ${r.breathe ? 'data-act="breathe"' : 'data-act="resetDone" data-i="'+i+'"'}><span>${r.i}</span>${L(r)}</button></li>`).join("")}</ul></section>
  <section class="card"><div class="ch"><h2>✨ ${t("moments")}</h2><button class="btn sm" data-act="momentForm">＋ ${t("add")}</button></div>
    ${k.moments.length ? `<ul class="moments">${k.moments.slice().reverse().map(m => `<li><span class="md">${niceDate(m.d)}</span>${esc(m.text)} <button class="x" data-act="delMoment" data-id="${m.id}">✕</button></li>`).join("")}</ul>` : `<p class="mut small">${t("moment_ph")}</p>`}</section>`;
}
function tasksHTML(){
  const open = S.tasks.filter(x => !x.done).sort((a,b) => (a.due||"9") < (b.due||"9") ? -1 : 1), done = S.tasks.filter(x => x.done).slice(-5);
  const since = Date.now() - 7*864e5;
  const counts = {};
  S.log.filter(e => e.ts >= since).forEach(e => counts[e.by] = (counts[e.by]||0) + 1);
  S.tasks.filter(x => x.done && x.doneAt >= since).forEach(x => counts[x.doneBy || x.who] = (counts[x.doneBy || x.who]||0) + 1);
  const tot = Object.values(counts).reduce((a,b) => a+b, 0) || 1;
  return `<section class="card"><h2>📌 ${t("tasks")}</h2>
    <div class="form"><div class="inrow"><input id="tk_text" placeholder="${t("task_ph")}">${micBtn("tk_text")}</div>
    <div class="grid2"><label>${t("assign")}<select id="tk_who">${S.members.map(m => `<option value="${m.id}" ${m.id===S.me?"selected":""}>${esc(m.name)}</option>`).join("")}</select></label>
    <label>${t("due")}<input id="tk_due" type="date"></label></div>
    <label class="check"><input type="checkbox" id="tk_rep"> ${t("repeat_monthly")}</label>
    <button class="btn" data-act="addTask">＋ ${t("add")}</button></div>
    <ul class="tasks">${open.map(x => `<li class="${x.due && x.due < todayISO() ? "late" : ""}"><label><input type="checkbox" data-act="doneTask" data-id="${x.id}"> ${esc(x.text)}</label>
      <span class="small mut">${x.who ? esc(memberName(x.who)) : ""}${x.due ? " · "+niceDate(x.due) : ""}${x.rep ? " · 🔁" : ""}</span><button class="x" data-act="delTask" data-id="${x.id}">✕</button></li>`).join("")}</ul>
    ${done.length ? `<p class="small mut">✓ ${done.map(x => esc(x.text)).join(" · ")}</p>` : ""}</section>
  <section class="card"><h2>⚖️ ${t("fairshare")}</h2>
    ${Object.keys(counts).length ? S.members.filter(m => counts[m.id]).map(m => `<div class="share"><span>${esc(m.name)}</span><div class="sbar"><i style="width:${Math.round(counts[m.id]/tot*100)}%"></i></div><b>${counts[m.id]}</b></div>`).join("") : `<p class="mut">${t("none_yet")}</p>`}</section>`;
}
function workHTML(){
  return `<section class="card"><h2>⚖️ ${t("rights")}</h2><ul class="plain">${RIGHTS.map(r => `<li>• ${L(r)}</li>`).join("")}</ul>
    <p class="small"><a href="https://nyaaya.org/legal-explainer/nursing-breaks-or-creche-facilities/" target="_blank" rel="noopener">${t("sources")}: Nyaaya</a> · <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2119769" target="_blank" rel="noopener">Palna (PIB)</a></p></section>
  <section class="card"><h2>✉️ ${t("templates")}</h2><div class="tiles">${TEMPLATES.map(x => `<button class="tile" data-act="template" data-id="${x.id}"><span>✉️</span>${L(x.t)}</button>`).join("")}</div></section>
  <h2 class="pad">🧺 ${t("childcare")}</h2>${Object.keys(CHECKLISTS).map(k => checklistBox(k)).join("")}
  <section class="card soft"><p>📞 Tele-MANAS <a href="tel:14416">14416</a> · <a href="tel:18008914416">1-800-891-4416</a></p></section>`;
}
function familyHTML(){
  const k = kid();
  return `<section class="card"><div class="ch"><h2>👶 ${t("children")}</h2><button class="btn sm" data-act="kidForm">＋ ${t("add_child")}</button></div>
    <ul class="vlist">${S.kids.map(c => `<li><div><b>${c.sex==="girl"?"👧":c.sex==="boy"?"👦":"🧒"} ${esc(c.name)}</b><br><span class="small mut">${ageText(c.dob)}${c.allergy ? " · "+t("allergy")+": "+esc(c.allergy) : ""}</span></div>
      <div class="vb">${c.id !== k.id ? `<button class="btn sm ghost" data-act="setKid" data-id="${c.id}">✓</button>` : ""}<button class="btn sm ghost" data-act="kidForm" data-id="${c.id}">${t("edit")}</button></div></li>`).join("")}</ul></section>
  <section class="card"><div class="ch"><h2>👨‍👩‍👧 ${t("family")}</h2><button class="btn sm" data-act="memberForm">＋ ${t("add_member")}</button></div>
    <ul class="vlist">${S.members.map(m => `<li><div><b>${esc(m.name)}</b>${m.id===S.me?` <span class="pill">${t("your_phone")}</span>`:""}<br><span class="small mut">${esc(roleLabel(m.role))}</span></div>
      <div class="vb">${m.id !== S.me ? `<button class="btn sm" data-act="invite" data-id="${m.id}">📲 ${lang()==="hi"?"न्योता":"Invite"}</button>` : ""}<button class="btn sm ghost" data-act="memberForm" data-id="${m.id}">${t("edit")}</button></div></li>`).join("")}</ul>
    <p class="small mut">${t("invite_sub")}</p></section>
  <section class="card"><h2>👵 ${t("care_mode")}</h2><p class="mut">${t("care_mode_sub")}</p>
    <label>${t("this_phone")}<select id="cm_who">${S.members.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select></label>
    <label>${t("pin")}<input id="cm_pin" inputmode="numeric" maxlength="4" pattern="[0-9]*"></label>
    <button class="btn" data-act="careOn">${t("care_on")}</button></section>`;
}
function roleLabel(r){ return ({mother:lang()==="hi"?"माँ":"Mother", partner:t("partner"), daycare:t("daycare"), nanny:t("nanny"), grandparent:t("grandparent")})[r] || r || ""; }
function settingsHTML(){
  return `<section class="card form"><h2>⚙️ ${t("settings")}</h2>
    <p class="lbl">${t("language")}</p><div class="chips"><button class="chip ${lang()==="en"?"on":""}" data-act="setLang" data-l="en">English</button><button class="chip ${lang()==="hi"?"on":""}" data-act="setLang" data-l="hi">हिंदी</button></div>
    <p class="lbl">${t("theme")}</p><div class="chips">${["auto","light","dark"].map(x => `<button class="chip ${S.theme===x?"on":""}" data-act="setTheme" data-v="${x}">${t(x)}</button>`).join("")}</div>
    <label>${t("your_name")}<input id="st_name" value="${esc(S.mom.name||"")}"></label>
    <label>${t("your_phone")}<input id="st_ph" type="tel" value="${esc(S.mom.ph||"")}"></label>
    <button class="btn" data-act="saveSettings">${t("save")}</button></section>
  ${lockSettingsHTML()}
  <section class="card"><h2>💾 ${t("backup")}</h2>${LOCK.key ? `<p class="small mut">${lt("backup_plain")}</p>` : ""}<div class="row"><button class="btn ghost" data-act="export">⬇️ ${t("export")}</button>
    <label class="btn ghost">⬆️ ${t("importf")}<input type="file" id="imp_file" accept=".json,application/json" hidden></label></div>
    <button class="btn danger wide" data-act="resetAll">${t("reset_all")}</button></section>
  <section class="card soft"><h2>🌸 ${t("about")}</h2><p>${t("privacy")}</p><p class="small">${t("disclaimer")}</p>
    <p class="small">WHO Child Growth Standards 2006 · ICMR-NIN RDA 2020 · WHO diarrhoea & zinc · CDC milk storage · IAP-ACVIP 2023 · UIP · AASM 2016 · IAP Screen Time 2021 · WHO 2019 · ICMR-NIN 2024 · CDC milestones 2022 · Harvard Center on the Developing Child</p>
    <p class="credit">${t("credit")}</p></section>`;
}
function meHTML(){
  if (UI.sub.me === "kids") UI.sub.me = "family";
  const sub = UI.sub.me;
  const nav = subnav("me", [["home","💗 "+t("for_you")],["tasks","📌 "+t("tasks")],["work","💼 "+(lang()==="hi"?"काम और अधिकार":"Work & rights")],["family","👨‍👩‍👧 "+(lang()==="hi"?"परिवार":"Family")],["settings","⚙️ "+t("settings")]]);
  const body = {home:meHomeHTML, tasks:tasksHTML, work:workHTML, family:familyHTML, settings:settingsHTML}[sub] || meHomeHTML;
  return nav + body();
}

/* ---------- forms ---------- */
function kidForm(id){
  const c = id ? S.kids.find(x => x.id === id) : {};
  sheet(`<h2>👶 ${id ? t("edit") : t("add_child")}</h2><div class="form">
    <label>${t("child_name")}<input id="kf_name" value="${esc(c.name||"")}"></label>
    <label>${t("dob")}<input id="kf_dob" type="date" max="${todayISO()}" value="${esc(c.dob||"")}"></label>
    <div class="chips">${[["boy","👦"],["girl","👧"],["","🧒"]].map(([v,i]) => `<button type="button" class="chip ${(c.sex||"")===v?"on":""}" data-act="kfSex" data-v="${v}">${i} ${v ? t(v) : t("skip_sex")}</button>`).join("")}</div>
    <div class="grid2"><label>${t("blood")}<input id="kf_blood" value="${esc(c.blood||"")}"></label><label>${t("allergy")}<input id="kf_allergy" value="${esc(c.allergy||"")}"></label></div>
    <div class="grid2"><label>${t("doctor")}<input id="kf_doc" value="${esc(c.doc||"")}"></label><label>${t("doc_phone")}<input id="kf_docph" type="tel" value="${esc(c.docPh||"")}"></label></div>
    <button class="btn" data-act="saveKid" data-id="${id||""}">${t("save")}</button>
    ${id && S.kids.length > 1 ? `<button class="btn danger" data-act="delKid" data-id="${id}">${t("del")}</button>` : ""}
    <button class="btn ghost" data-act="close">${t("cancel")}</button></div>`);
  UI.kfSex = c.sex || "";
}
function memberForm(id){
  const m = id ? member(id) : {};
  const roles = ["mother","partner","grandparent","nanny","daycare"];
  sheet(`<h2>👤 ${id ? t("edit") : t("add_member")}</h2><div class="form">
    <label>${t("member_name")}<input id="mf_name" value="${esc(m.name||"")}"></label>
    <label>${t("role")}<select id="mf_role">${roles.map(r => `<option value="${r}" ${m.role===r?"selected":""}>${roleLabel(r)}</option>`).join("")}</select></label>
    <button class="btn" data-act="saveMember" data-id="${id||""}">${t("save")}</button>
    ${id && id !== S.me ? `<button class="btn danger" data-act="delMember" data-id="${id}">${t("del")}</button>` : ""}
    <button class="btn ghost" data-act="close">${t("cancel")}</button></div>`);
}
function checkinSheet(){
  UI.ck = {s:0, f:0};
  const row = (k, q) => `<p class="lbl">${q}</p><div class="bigchips five">${["😣","😕","😐","🙂","😊"].map((e,i) => `<button class="bc" data-act="ckPick" data-k="${k}" data-v="${i+1}">${e}</button>`).join("")}</div>`;
  sheet(`<h2>🗓️ ${t("checkin")}</h2>${row("s", t("checkin_q1"))}${row("f", t("checkin_q2"))}
    <label>${t("checkin_q3")}<div class="inrow"><input id="ck_txt">${micBtn("ck_txt")}</div></label>
    <button class="btn wide" data-act="saveCheckin">${t("save")}</button>`);
}
function breatheSheet(){
  sheet(`<h2>🌬️ ${lang()==="hi"?"धीमी साँस":"Slow breathing"}</h2><div class="breathe"><div class="orb" id="orb"></div><p id="bmsg">${lang()==="hi"?"साँस लें... 4":"Breathe in... 4"}</p></div><button class="btn ghost wide" data-act="close">${t("close")}</button>`);
  let n = 0; const orb = $("#orb"), msg = $("#bmsg");
  const step = () => {
    if (!$("#orb")) return;
    const inhale = n % 2 === 0;
    orb.className = "orb " + (inhale ? "in" : "out");
    msg.textContent = inhale ? (lang()==="hi"?"साँस लें... 4":"Breathe in... 4") : (lang()==="hi"?"धीरे छोड़ें... 6":"Breathe out slowly... 6");
    n++; if (n < 12) UI.bt = setTimeout(step, inhale ? 4000 : 6000); else msg.textContent = "💗";
  };
  clearTimeout(UI.bt); step();
}
function templateSheet(id){
  const x = TEMPLATES.find(z => z.id === id);
  const body = L(x.b).replace(/\[(Your name|आपका नाम)\]/g, S.mom.name || "$&").replace(/\[(age|उम्र)\]/g, ageText(kid().dob));
  sheet(`<h2>✉️ ${L(x.t)}</h2><textarea id="tpl" rows="10">${esc(body)}</textarea>
    <div class="row"><button class="btn" data-act="tplShare">📤 ${lang()==="hi"?"भेजें":"Send"}</button><button class="btn ghost" data-act="tplCopy">📋 ${lang()==="hi"?"कॉपी":"Copy"}</button></div>
    <button class="btn ghost wide" data-act="close">${t("close")}</button>`);
}

/* ---------- emergency ---------- */
function medCardText(){
  const k = kid(), g = k.growth.slice().sort((a,b) => a.d < b.d ? 1 : -1)[0];
  const mom = member(S.members.find(m => m.role === "mother") ? S.members.find(m => m.role === "mother").id : S.me);
  return [`🆘 ${k.name} · ${t("medcard")}`, `${t("dob")}: ${niceDate(k.dob)} (${ageText(k.dob)})`,
    k.blood ? `${t("blood")}: ${k.blood}` : "", `${t("allergy")}: ${k.allergy || t("none")}`,
    g && g.w ? `${t("weight")}: ${g.w} kg (${g.d})` : "",
    k.meds.filter(m => m.active !== false).length ? `${t("medicines")}: ${k.meds.filter(m=>m.active!==false).map(m => m.name+" "+m.dose).join(", ")}` : "",
    k.doc || k.docPh ? `${t("doctor")}: ${k.doc||""} ${k.docPh||""}` : "",
    S.mom.ph ? `${mom ? mom.name : ""}: ${S.mom.ph}` : "",
    "112 · 108"].filter(Boolean).join("\n");
}
function sosSheet(){
  const k = kid();
  sheet(`<h2 class="red">🆘 ${t("emerg_title")}</h2>
    <div class="callgrid"><a class="btn red" href="tel:112">📞 112</a><a class="btn red" href="tel:108">🚑 108</a>${k.docPh ? `<a class="btn" href="tel:${esc(k.docPh)}">🩺 ${t("call_doc")}</a>` : ""}</div>
    ${EMERG.map(e => `<details class="aid"><summary>${e.i} ${L(e.t)}</summary><ol>${e.steps.map(s => `<li>${L(s)}</li>`).join("")}</ol></details>`).join("")}
    <section class="card medcard"><h3>🪪 ${t("medcard")}</h3><pre>${esc(medCardText())}</pre>
    <div class="row"><button class="btn" data-act="shareCard">📤 ${t("share_card")}</button>${S.care.on ? "" : `<button class="btn ghost" data-act="kidForm" data-id="${k.id}">${t("edit")}</button>`}</div></section>
    <p class="small mut">${lang()==="hi"?"प्राथमिक उपचार के क़दम 1 साल से बड़े बच्चों के लिए हैं। किसी प्रशिक्षित कोर्स से सीखना सबसे अच्छा है।":"First-aid steps are for children over 1 year. Taking a hands-on first-aid course is the best preparation."}</p>
    <button class="btn ghost wide" data-act="close">${t("close")}</button>`, "tall");
}

/* ---------- sharing and syncing via links ---------- */
function packEntries(list){ return list.map(e => { const o = {...e}; delete o.kid; return o; }); }
function updateLink(day, onlyMine){
  const k = kid(), me = member(S.me);
  let list = kidLog(day); if (onlyMine) list = list.filter(e => e.by === S.me);
  const data = {v:1, kid:k.id, kn:k.name, from:{id:me.id, name:me.name, role:me.role}, ms: S.members.map(m => ({id:m.id, name:m.name, role:m.role})), e:packEntries(list)};
  return baseURL() + "#imp=" + enc(data);
}
function shareDay(day, onlyMine){
  const text = "🌸 " + summaryText(day) + "\n\n" + (lang()==="hi" ? "आँचल में जोड़ने के लिए खोलें:" : "Open to add to Aanchal:") + "\n" + updateLink(day, onlyMine);
  shareText(text);
}
function inviteLink(mid){
  const k = kid(), m = member(mid);
  const data = {v:1, kid:{id:k.id, name:k.name, dob:k.dob, sex:k.sex, plan:k.plan, blood:k.blood, allergy:k.allergy, doc:k.doc, docPh:k.docPh, instr:k.instr, meds:k.meds},
    mom:{name:S.mom.name, ph:S.mom.ph}, m:{id:m.id, name:m.name, role:m.role}, ms:S.members.map(x => ({id:x.id, name:x.name, role:x.role})), lang:lang(),
    e: packEntries(S.log.filter(x => x.kid === k.id && x.k === "med" && x.ts > Date.now() - 2*864e5))};
  return baseURL() + "#join=" + enc(data);
}
function importData(data){
  if (!data || !data.e) return 0;
  let k = S.kids.find(x => x.id === data.kid) || kid();
  (data.ms || [data.from]).forEach(m => { if (m && !member(m.id)) S.members.push({id:m.id, name:m.name, role:m.role}); });
  const have = new Set(S.log.map(e => e.id)); let n = 0;
  data.e.forEach(e => {
    if (have.has(e.id)) { // sleep may have ended later: update it
      const old = S.log.find(x => x.id === e.id); if (old && e.end && !old.end) { old.end = e.end; n++; } return;
    }
    e.kid = k.id; S.log.push(e); n++;
  });
  save(); return n;
}
function handleHash(){
  const h = location.hash;
  if (!h || h.length < 6) return false;
  const [key, val] = h.slice(1).split("=");
  let data = null; try { data = dec(val); } catch(e){ history.replaceState(null, "", location.pathname); return false; }
  history.replaceState(null, "", location.pathname);
  if (key === "imp") {
    if (!S) { UI.pendingImp = data; return false; }
    const n = importData(data);
    toast(n ? n+" "+t("imported") : t("nothing_new"));
    UI.tab = S.care.on ? UI.tab : "diary"; UI.day = null;
    return true;
  }
  if (key === "join") { UI.join = data; return true; }
  return false;
}
function joinHTML(d){
  UI.lang = d.lang || "en";
  return `<div class="onb"><div class="onbhero">${LOGO.replace('width="40" height="40"','width="96" height="96"')}
    <h1>${t("join_title")}</h1><p>${fmt(t("join_sub"), {mom: esc(d.mom.name || "Mummy"), kid: esc(d.kid.name)})}</p></div>
    <section class="card"><p class="big center">${t("care_hello")}, ${esc(d.m.name)} 🙏</p>
    <div class="langsw"><button class="chip ${UI.lang==="en"?"on":""}" data-act="joinLang" data-l="en">English</button><button class="chip ${UI.lang==="hi"?"on":""}" data-act="joinLang" data-l="hi">हिंदी</button></div>
    <button class="btn big wide" data-act="joinGo">${t("start")} 💗</button></section><p class="credit">${t("credit")}</p></div>`;
}
function joinGo(){
  const d = UI.join; const kd = d.kid;
  const k = {id:kd.id, name:kd.name, dob:kd.dob, sex:kd.sex||"", plan:kd.plan||"iap", blood:kd.blood, allergy:kd.allergy, doc:kd.doc, docPh:kd.docPh, vax:{}, due:{}, ms:{}, growth:[], moments:[], meds:kd.meds||[], instr:kd.instr||[]};
  const careRole = !["partner","mother"].includes(d.m.role);
  if (S) {
    const ex = S.kids.find(x => x.id === k.id);
    if (ex) { ex.meds = k.meds; ex.instr = k.instr; } else S.kids.push(k);
    d.ms.forEach(m => { if (!member(m.id)) S.members.push(m); });
    S.me = d.m.id; S.kid = k.id; if (careRole) S.care = {on:true, pin:""};
  } else {
    S = { v:1, lang: UI.lang || "en", theme:"auto", mom:{name:d.mom.name, ph:d.mom.ph}, kids:[k], kid:k.id, members:d.ms, me:d.m.id,
      log:[], tasks:[], checkins:[], done20:{}, morning: MORNING_DEFAULT.map(x => ({id:uid(), text:L(x)})), mDone:{},
      bed: BEDTIME_DEFAULT.map(x => ({id:uid(), text:L(x)})), bDone:{}, checks:{}, diet:"v", meal:null, care:{on:careRole, pin:""} };
  }
  if (d.e && d.e.length) importData({kid:k.id, ms:d.ms, e:d.e});
  UI.join = null; save(); render();
}

/* ---------- caregiver mode ---------- */
function caregiverHTML(){
  const k = kid(), me = member(S.me) || {name:""};
  const mom = S.members.find(m => m.role === "mother");
  const mine = kidLog(todayISO());
  const meds = k.meds.filter(m => m.active !== false);
  const os = openSleep();
  return `<div class="care">
    <header class="carehd"><div><p class="small">${t("care_hello")}, ${esc(me.name)} 🙏</p><h1>${esc(k.name)} · ${ageText(k.dob)}</h1></div>
      <div class="hdbtns">${LOCK.key ? `<button class="lockbtn" data-act="lockNowBtn" aria-label="Lock">🔒</button>` : ""}<button class="sos" data-act="sos">${t("sos")}</button></div></header>
    ${k.instr.length || k.allergy ? `<section class="card banner soft"><h2>📋 ${t("care_instr")}</h2><ul class="plain big">${k.allergy ? `<li>⚠️ ${t("allergy")}: ${esc(k.allergy)}</li>` : ""}${k.instr.map(i => `<li>• ${esc(i.text)}</li>`).join("")}</ul></section>` : ""}
    ${os ? `<button class="alert sleep big" data-act="wake">😴 ${t("sleeping_since")} ${hm(os.ts)} · ${t("woke_up")}</button>` : ""}
    <div class="carebtns">${["food","sleep","potty","med","mood","note"].map(x => `<button class="cb q-${x}" data-act="log" data-k="${x}"><span>${KIND_ICON[x]}</span>${t(x)}</button>`).join("")}</div>
    ${meds.length ? `<section class="card"><h2>💊 ${t("medicines")}</h2><ul class="vlist">${meds.map(m => medRow(m)).join("")}</ul></section>` : ""}
    <section class="card"><h2>${t("today_so_far")}</h2>${mine.length ? `<ul class="tl">${mine.slice().reverse().map(entryLi).join("")}</ul>` : `<p class="mut">${t("none_yet")}</p>`}</section>
    <button class="btn big wide wa" data-act="careSend">📤 ${t("care_send")} ${esc(mom ? mom.name : "Mummy")} (WhatsApp)</button>
    <div class="row center"><button class="chip" data-act="setLang" data-l="${lang()==="hi"?"en":"hi"}">${lang()==="hi"?"English":"हिंदी"}</button><button class="chip" data-act="careExit">🔒 ${t("exit")}</button></div>
    <p class="credit">${t("credit")}</p></div>`;
}

/* ---------- render ---------- */
function applyTheme(){ document.documentElement.dataset.theme = S ? S.theme : "auto"; document.documentElement.lang = lang(); }
function render(){
  applyTheme();
  const app = $("#app");
  if (UI.locked) { app.innerHTML = lockHTML(); setTimeout(() => { const p = $("#lk_pw"); if (p) p.focus(); }, 50); return; }
  if (UI.join) { app.innerHTML = joinHTML(UI.join); return; }
  if (UI.game && S) { app.innerHTML = gameScreenHTML(); return; }
  if (!S) { app.innerHTML = onboardHTML(); return; }
  if (UI.pendingImp) { const n = importData(UI.pendingImp); UI.pendingImp = null; if (n) toast(n+" "+t("imported")); }
  if (S.care.on) { app.innerHTML = caregiverHTML(); return; }
  const tabs = [["today","🏡"],["diary","📒"],["health","🩺"],["grow","🌱"],["me","💗"]];
  const body = {today:todayHTML, diary:diaryHTML, health:healthHTML, grow:growHTML, me:meHTML}[UI.tab]();
  app.innerHTML = `<header class="top">${headerHTML()}</header><main class="wrap" id="main">${body}</main>
    <nav class="tabs">${tabs.map(([k,i]) => `<button class="${UI.tab===k?"on":""}" data-act="tab" data-tab="${k}" ${UI.tab===k?'aria-current="page"':""}><span>${i}</span>${t("tab_"+k)}</button>`).join("")}</nav>`;
}
function rerender(keepScroll){ const y = window.scrollY; render(); if (keepScroll) window.scrollTo(0, y); }

/* ---------- actions ---------- */
const A = {
  close: closeSheet,
  tab(el){ UI.tab = el.dataset.tab; if (UI.tab === "diary") UI.day = null; closeSheet(); render(); window.scrollTo(0,0); },
  go(el){ UI.tab = el.dataset.tab; if (el.dataset.sub) UI.sub[UI.tab] = el.dataset.sub; closeSheet(); render(); window.scrollTo(0,0); },
  sub(el){ UI.sub[el.dataset.tab] = el.dataset.sub; render(); window.scrollTo(0,0); },
  sos: sosSheet,
  mic: startMic,
  obLang(el){ UI.lang = el.dataset.l; render(); },
  obPick(el){ OB[el.dataset.g] = el.dataset.v; $$(`[data-g="${el.dataset.g}"]`).forEach(b => b.classList.toggle("on", b === el)); },
  obToggle(el){ const v = el.dataset.v; OB.helps.has(v) ? OB.helps.delete(v) : OB.helps.add(v); el.classList.toggle("on"); },
  obDone,
  joinLang(el){ UI.lang = el.dataset.l; render(); },
  joinGo,
  switchKid(){ sheet(`<h2>${t("more_kids")}</h2><div class="bigchips two">${S.kids.map(c => `<button class="bc" data-act="setKid" data-id="${c.id}">${c.sex==="girl"?"👧":c.sex==="boy"?"👦":"🧒"}<span>${esc(c.name)}</span></button>`).join("")}</div>`); },
  setKid(el){ S.kid = el.dataset.id; save(); closeSheet(); render(); },
  log(el){ logSheet(el.dataset.k); },
  chooseKind: chooseKindSheet,
  saveFood(el){ addLog({k:"food", amt:el.dataset.amt, what:$("#f_what").value.trim(), ts:tsFrom("f_time")}); done(); },
  asleep(){ addLog({k:"sleep"}); done(); },
  wake(){ const os = openSleep(); if (os) { os.end = Date.now(); save(); } done(); },
  savePastSleep(){ const f = $("#s_from").value, to = $("#s_to").value; if (!f || !to) return;
    let a = tsFrom("s_from"), b = tsFrom("s_to"); if (b <= a) a -= 864e5; addLog({k:"sleep", ts:a, end:b}); done(); },
  savePotty(el){ addLog({k:"potty", type:el.dataset.v, ts:tsFrom("p_time")}); done(); },
  saveMood(el){ addLog({k:"mood", m:+el.dataset.v}); done(); },
  saveNote(el){ const x = $("#n_text").value.trim(); if (!x) return; addLog({k:el.dataset.k, text:x, ts:tsFrom("n_time")}); done(); },
  saveTemp(){ let c = parseFloat($("#tp_c").value); const f = parseFloat($("#tp_f").value);
    if (isNaN(c) && !isNaN(f)) c = (f - 32) * 5/9; if (isNaN(c) || c < 30 || c > 45) return; addLog({k:"temp", c:Math.round(c*10)/10, ts:tsFrom("tp_time")}); done(); },
  saveScreen(el){ addLog({k:"screen", min:+el.dataset.v}); done(); },
  delEntry(el){ if (!confirm(t("del")+"?")) return; S.log = S.log.filter(e => e.id !== el.dataset.id); save(); rerender(true); },
  dayMove(el){ const d = addDays(UI.day || todayISO(), +el.dataset.n); if (d <= todayISO()) { UI.day = d; render(); } },
  shareDay(el){ shareDay(el.dataset.d); },
  importLink(){ const v = $("#imp_link").value.trim(); const m = v.match(/#imp=([A-Za-z0-9_-]+)/);
    if (!m) { toast(t("nothing_new")); return; } let d; try { d = dec(m[1]); } catch(e){ toast(t("nothing_new")); return; }
    const n = importData(d); toast(n ? n+" "+t("imported") : t("nothing_new")); render(); },
  tick(el){ const day = todayISO(), l = el.dataset.l; S[l][day] = S[l][day] || {}; S[l][day][el.dataset.id] = el.checked; save(); rerender(true); },
  editList(el){ const key = el.dataset.l;
    sheet(`<h2>${t("edit")}</h2><textarea id="el_txt" rows="8">${esc(S[key].map(x => x.text).join("\n"))}</textarea><p class="small mut">${lang()==="hi"?"हर लाइन एक काम":"One item per line"}</p>
      <button class="btn" data-act="saveList" data-l="${key}">${t("save")}</button>`); },
  saveList(el){ const key = el.dataset.l; S[key] = $("#el_txt").value.split("\n").map(s => s.trim()).filter(Boolean).map(text => ({id:uid(), text})); save(); done(); },
  energy(el){ UI.energy = +el.dataset.e; UI.playSkip = 0; rerender(true); },
  another(){ UI.playSkip++; rerender(true); },
  did20(el){ const d = todayISO(); S.done20[d] = S.done20[d] || []; if (!S.done20[d].includes(el.dataset.id)) S.done20[d].push(el.dataset.id); save(); toast("💗"); rerender(true); },
  // health
  vaxPlan(el){ kid().plan = el.dataset.v; save(); render(); },
  vaxGive(el){ const d = prompt(t("date")+" (YYYY-MM-DD)", todayISO()); if (!d) return; kid().vax[el.dataset.k] = {g: /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : todayISO()}; save(); rerender(true); },
  vaxUndo(el){ delete kid().vax[el.dataset.k]; save(); rerender(true); },
  vaxDue(el){ const k = kid(), v = vaxStatus(k).find(x => x.k === el.dataset.k); const d = prompt(t("change_due")+" (YYYY-MM-DD)", v.due);
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) { k.due[v.k] = d; save(); rerender(true); } },
  ics(el){ const v = vaxStatus(kid()).find(x => x.k === el.dataset.k); download(kid().name+"-"+v.k+".ics", icsFor(v.n, v.due), "text/calendar"); },
  medForm,
  saveMed(){ const n = $("#md_name").value.trim(), d = $("#md_dose").value.trim(); if (!n) return;
    kid().meds.push({id:uid(), name:n, dose:d, gap:+$("#md_gap").value || 0, note:$("#md_note").value.trim(), active:true}); save(); done(); },
  toggleMed(el){ const m = kid().meds.find(x => x.id === el.dataset.id); m.active = m.active === false; save(); rerender(true); },
  giveMed(el){ const m = kid().meds.find(x => x.id === el.dataset.id), ld = lastDose(m.id);
    if (ld && m.gap && Date.now() - ld.ts < m.gap * 36e5) {
      if (!confirm("⚠️ " + t("too_soon") + "\n\n" + fmt(t("too_soon_msg"), {t: dur(Date.now()-ld.ts), who: memberName(ld.by), h: m.gap}))) return; }
    addLog({k:"med", mid:m.id, name:m.name, dose:m.dose}); toast("💊 ✓"); done(); },
  instrForm(){ sheet(`<h2>📋 ${t("instr_add")}</h2><div class="inrow"><input id="in_txt" placeholder="${t("instr_ph")}">${micBtn("in_txt")}</div><button class="btn" data-act="saveInstr">${t("save")}</button>`); },
  saveInstr(){ const x = $("#in_txt").value.trim(); if (!x) return; kid().instr.push({id:uid(), text:x}); save(); done(); },
  delInstr(el){ kid().instr = kid().instr.filter(i => i.id !== el.dataset.id); save(); rerender(true); },
  tri(el){ UI.tri = UI.tri || {}; UI.tri[el.dataset.id] = el.checked; rerender(true); },
  backupAsk(el){ const m = member(el.dataset.id); shareText((lang()==="hi" ? `नमस्ते ${m.name}, ${kid().name} की तबियत ठीक नहीं है। क्या आप कल घर पर रुक सकते हैं?` : `Hi ${m.name}, ${kid().name} is unwell. Could you be home with them tomorrow?`)); },
  growthForm,
  saveGrowth(){ const d = $("#gr_d").value, w = parseFloat($("#gr_w").value), h = parseFloat($("#gr_h").value), hc = parseFloat($("#gr_hc").value);
    if (!d || (isNaN(w) && isNaN(h) && isNaN(hc))) return; const k = kid(); k.growth = k.growth.filter(p => p.d !== d);
    k.growth.push({d, w: isNaN(w) ? null : w, h: isNaN(h) ? null : h, hc: isNaN(hc) ? null : hc}); save(); done(); },
  delGrowth(el){ kid().growth = kid().growth.filter(p => p.d !== el.dataset.d); save(); rerender(true); },
  print(){ document.body.classList.add("printing"); window.print(); setTimeout(() => document.body.classList.remove("printing"), 500); },
  // grow
  ms(el){ const k = kid(); k.ms[el.dataset.k] = el.checked; save(); rerender(true); },
  diet(el){ S.diet = el.dataset.v; makePlan(); render(); },
  newPlan(){ makePlan(); rerender(true); },
  swapMeal(el){ const d = +el.dataset.d, s = el.dataset.s; const pool = mealsFor(s === "b" ? "b" : s === "k" ? "k" : "m");
    const cur = S.meal.days[d][s]; let n = pool[Math.floor(Math.random()*pool.length)]; let tries = 0;
    while (n.id === cur && tries++ < 8) n = pool[Math.floor(Math.random()*pool.length)]; S.meal.days[d][s] = n.id; save(); rerender(true); },
  shareGrocery(){ const ings = new Set(); S.meal.days.forEach(d => ["b","l","k","d"].forEach(s => { const m = mealById(d[s]); if (m) m.i.forEach(x => ings.add(x)); }));
    shareText("🛒 " + t("grocery") + "\n" + [...ings].map(i => "• " + L(ING[i])).join("\n")); },
  behave(el){ behaveSheet(el.dataset.id); },
  guide(el){ sheet(guideCard(el.dataset.id) + `<button class="btn ghost wide" data-act="close">${t("close")}</button>`); },
  chk(el){ const c = el.dataset.c; S.checks[c] = S.checks[c] || {}; S.checks[c][el.dataset.i] = el.checked; save(); const op = el.closest("details"); rerender(true); if (op) { const all = $$("details.card"); } },
  // me
  checkin: checkinSheet,
  ckPick(el){ UI.ck[el.dataset.k] = +el.dataset.v; $$(`[data-act=ckPick][data-k=${el.dataset.k}]`).forEach(b => b.classList.toggle("on", b === el)); },
  saveCheckin(){ if (!UI.ck.s || !UI.ck.f) return; S.checkins.push({d:todayISO(), s:UI.ck.s, f:UI.ck.f, txt:$("#ck_txt").value.trim()}); save(); closeSheet(); UI.tab = "me"; UI.sub.me = "home"; render(); toast("💗 "+t("saved")); },
  breathe: breatheSheet,
  resetDone(el){ el.classList.add("on"); toast("🌿"); },
  momentForm(){ sheet(`<h2>✨ ${t("add_moment")}</h2><div class="form"><label>${t("date")}<input id="mo_d" type="date" value="${todayISO()}" max="${todayISO()}"></label>
    <div class="inrow"><textarea id="mo_t" rows="3" placeholder="${t("moment_ph")}"></textarea>${micBtn("mo_t")}</div><button class="btn" data-act="saveMoment">${t("save")}</button></div>`); },
  saveMoment(){ const x = $("#mo_t").value.trim(); if (!x) return; kid().moments.push({id:uid(), d:$("#mo_d").value || todayISO(), text:x}); save(); done(); },
  delMoment(el){ if (!confirm(t("del")+"?")) return; kid().moments = kid().moments.filter(m => m.id !== el.dataset.id); save(); rerender(true); },
  addTask(){ const x = $("#tk_text").value.trim(); if (!x) return; S.tasks.push({id:uid(), text:x, who:$("#tk_who").value, due:$("#tk_due").value || "", rep:$("#tk_rep").checked, done:false}); save(); rerender(true); toast(t("saved")); },
  doneTask(el){ const x = S.tasks.find(z => z.id === el.dataset.id); x.done = true; x.doneAt = Date.now(); x.doneBy = S.me;
    if (x.rep) { const nd = x.due ? parseISO(x.due) : new Date(); nd.setMonth(nd.getMonth()+1); S.tasks.push({...x, id:uid(), done:false, doneAt:null, due:iso(nd)}); }
    save(); rerender(true); },
  delTask(el){ S.tasks = S.tasks.filter(z => z.id !== el.dataset.id); save(); rerender(true); },
  template(el){ templateSheet(el.dataset.id); },
  tplShare(){ shareText($("#tpl").value); },
  tplCopy(){ copyText($("#tpl").value); },
  kidForm(el){ kidForm(el && el.dataset ? el.dataset.id : null); },
  kfSex(el){ UI.kfSex = el.dataset.v; $$("[data-act=kfSex]").forEach(b => b.classList.toggle("on", b === el)); },
  saveKid(el){ const name = $("#kf_name").value.trim(), dob = $("#kf_dob").value; if (!name || !dob) { toast(t("need_name_dob")); return; }
    const id = el.dataset.id; let c = id ? S.kids.find(x => x.id === id) : null;
    if (!c) { c = {id:uid(), vax:{}, due:{}, ms:{}, growth:[], moments:[], meds:[], instr:[], plan:kid().plan || "iap"}; S.kids.push(c); S.kid = c.id; }
    Object.assign(c, {name, dob, sex:UI.kfSex, blood:$("#kf_blood").value.trim(), allergy:$("#kf_allergy").value.trim(), doc:$("#kf_doc").value.trim(), docPh:$("#kf_docph").value.trim()});
    save(); done(); },
  delKid(el){ if (!confirm(t("del")+"?")) return; S.kids = S.kids.filter(c => c.id !== el.dataset.id); S.log = S.log.filter(e => e.kid !== el.dataset.id); S.kid = S.kids[0].id; save(); done(); },
  memberForm(el){ memberForm(el && el.dataset ? el.dataset.id : null); },
  saveMember(el){ const name = $("#mf_name").value.trim(); if (!name) return; const id = el.dataset.id;
    if (id) Object.assign(member(id), {name, role:$("#mf_role").value}); else S.members.push({id:uid(), name, role:$("#mf_role").value}); save(); done(); },
  delMember(el){ if (!confirm(t("del")+"?")) return; S.members = S.members.filter(m => m.id !== el.dataset.id); save(); done(); },
  invite(el){ const m = member(el.dataset.id), k = kid();
    const msg = lang()==="hi"
      ? `🌸 नमस्ते ${m.name}! ${k.name} के दिन की बातें मुझसे बाँटने के लिए ये लिंक खोलिए। फ़ोन में "होम स्क्रीन पर जोड़ें" कर लीजिए।\n\n${inviteLink(m.id)}`
      : `🌸 Hi ${m.name}! Open this link to share ${k.name}'s day with me. Add it to your home screen so it's one tap away.\n\n${inviteLink(m.id)}`;
    shareText(msg); },
  careOn(){ S.me = $("#cm_who").value; S.care = {on:true, pin:($("#cm_pin").value || "").replace(/\D/g,"").slice(0,4)}; save(); render(); window.scrollTo(0,0); },
  careExit(){ if (S.care.pin) { const p = prompt(t("enter_pin")); if (p !== S.care.pin) { if (p !== null) toast(t("wrong_pin")); return; } }
    else if (!confirm(t("exit")+"?")) return;
    S.care.on = false; const mom = S.members.find(m => m.role === "mother"); if (mom) S.me = mom.id; save(); render(); },
  careSend(){ shareDay(todayISO(), true); },
  shareCard(){ shareText(medCardText()); },
  setLang(el){ S.lang = el.dataset.l; S.morning.length; save(); render(); },
  setTheme(el){ S.theme = el.dataset.v; save(); render(); },
  saveSettings(){ S.mom.name = $("#st_name").value.trim(); S.mom.ph = $("#st_ph").value.trim();
    const mom = S.members.find(m => m.role === "mother"); if (mom && S.mom.name) mom.name = S.mom.name; save(); toast(t("saved")); render(); },
  export(){ download("aanchal-backup-"+todayISO()+".json", JSON.stringify(S), "application/json"); },
  resetAll(){ if (!confirm(t("reset_q"))) return; ls.del(KEY); ls.del(EKEY); LOCK.key = null; S = null; render(); }
};
function done(){ closeSheet(); rerender(true); }

document.addEventListener("click", ev => {
  const el = ev.target.closest("[data-act]"); if (!el) return;
  const fn = A[el.dataset.act]; if (!fn) return;
  if (el.tagName !== "INPUT") ev.preventDefault();
  fn(el, ev);
});
document.addEventListener("change", ev => {
  if (ev.target.id === "imp_file") {
    const f = ev.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (d && d.kids) { S = d; save(); toast(t("restored")); render(); } } catch(e){ toast("✕"); } };
    r.readAsText(f);
  }
});
document.addEventListener("keydown", ev => { if (ev.key === "Escape") closeSheet(); });
$("#sheet").addEventListener("click", ev => { if (ev.target.id === "sheet") closeSheet(); });
window.addEventListener("hashchange", () => { if (handleHash()) render(); });

/* ---------- start (after every script, including lock.js, has loaded) ---------- */
document.addEventListener("DOMContentLoaded", () => { handleHash(); render(); });
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
// refresh Today when the part of day changes
setInterval(() => { if (S && !S.care.on && UI.tab === "today" && !$("#sheet").classList.contains("on")) rerender(true); }, 5*60*1000);
