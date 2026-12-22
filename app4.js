/* Aanchal: growth (WHO z-scores), nutrition calculator, medicine guide and dose check,
   ages & stages, situations, infant feeding and pumping log. */
"use strict";
const H = (en, hi) => lang() === "hi" ? hi : en;

/* =================== GROWTH: WHO standards =================== */
function erf(x){ const s = Math.sign(x); x = Math.abs(x); const t = 1/(1+0.3275911*x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x); return s*y; }
const pctl = z => 50 * (1 + erf(z / Math.SQRT2));
function lmsZ(x, l, m, s, adjust){
  let z = Math.abs(l) < 1e-7 ? Math.log(x/m)/s : (Math.pow(x/m, l) - 1)/(l*s);
  if (adjust && Math.abs(z) > 3) {
    const sd = k => m * Math.pow(1 + l*s*k, 1/l);
    if (z > 3) { const s3 = sd(3), d = s3 - sd(2); z = 3 + (x - s3)/d; }
    else { const s3 = sd(-3), d = sd(-2) - s3; z = -3 + (x - s3)/d; }
  }
  return z;
}
function lmsAt(tab, age){ const a = Math.max(0, Math.min(60, age)); const i = Math.min(Math.floor(a), 59), f = a - i;
  const p = tab[i], q = tab[i+1]; return [0,1,2].map(j => p[j] + (q[j] - p[j]) * f); }
function lmsLen(o, cm){ const pos = (cm - o.start) / o.step; if (pos < 0 || pos > o.d.length - 1) return null;
  const i = Math.floor(pos), f = pos - i, p = o.d[i], q = o.d[Math.min(i+1, o.d.length-1)]; return [0,1,2].map(j => p[j] + (q[j] - p[j]) * f); }
const valAtZ = (lms, z) => { const [l,m,s] = lms; return Math.abs(l) < 1e-7 ? m*Math.exp(s*z) : m*Math.pow(1 + l*s*z, 1/l); };
const ageMoAt = (dob, d) => (parseISO(d) - parseISO(dob)) / 864e5 / 30.4375;
function assess(k, p){
  const sx = k.sex === "girl" ? "g" : k.sex === "boy" ? "b" : null; if (!sx) return null;
  const age = ageMoAt(k.dob, p.d); if (age < 0 || age > 60.5) return null;
  const o = {age};
  if (p.w) o.waz = lmsZ(p.w, ...lmsAt(WHO["wfa_"+sx], age), true);
  if (p.h) o.haz = lmsZ(p.h, ...lmsAt(WHO["lhfa_"+sx], age), false);
  if (p.w && p.h) { const lms = lmsLen(WHO[(age < 24 ? "wfl_" : "wfh_")+sx], p.h); if (lms) o.whz = lmsZ(p.w, ...lms, true);
    o.bmiz = lmsZ(p.w / Math.pow(p.h/100, 2), ...lmsAt(WHO["bmi_"+sx], age), true); }
  if (p.hc) o.hcz = lmsZ(p.hc, ...lmsAt(WHO["hcfa_"+sx], age), false);
  return o;
}
function classify(kind, z){
  if (z == null || isNaN(z)) return null;
  const R = (en, hi, c) => ({t:H(en, hi), c});
  if (kind === "waz") return z < -3 ? R("Severely underweight","बहुत कम वज़न","red") : z < -2 ? R("Underweight","कम वज़न","amber") : z > 2 ? R("Heavy for age: check weight-for-height","उम्र से ज़्यादा वज़न: लंबाई के हिसाब से वज़न देखें","amber") : R("Normal","सामान्य","ok");
  if (kind === "haz") return z < -3 ? R("Severely short (stunted)","बहुत कम लंबाई (गंभीर ठिगनापन)","red") : z < -2 ? R("Short for age (stunted)","उम्र से कम लंबाई (ठिगनापन)","amber") : z > 3 ? R("Very tall","बहुत लंबा/लंबी","amber") : R("Normal","सामान्य","ok");
  if (kind === "whz" || kind === "bmiz") return z < -3 ? R("Severe wasting: see a doctor now","गंभीर दुबलापन: अभी डॉक्टर को दिखाएँ","red") : z < -2 ? R("Wasted (too thin)","दुबलापन","amber") : z > 3 ? R("Obese","मोटापा","red") : z > 2 ? R("Overweight","ज़्यादा वज़न","amber") : z > 1 ? R("At risk of overweight","ज़्यादा वज़न का ख़तरा","amber") : R("Normal","सामान्य","ok");
  if (kind === "hcz") return z < -2 ? R("Small head: discuss with doctor","छोटा सिर: डॉक्टर से बात करें","amber") : z > 2 ? R("Large head: discuss with doctor","बड़ा सिर: डॉक्टर से बात करें","amber") : R("Normal","सामान्य","ok");
}
const IND = {waz:{en:"Weight for age",hi:"उम्र के हिसाब से वज़न"}, haz:{en:"Height for age",hi:"उम्र के हिसाब से लंबाई"},
  whz:{en:"Weight for height",hi:"लंबाई के हिसाब से वज़न"}, bmiz:{en:"BMI for age",hi:"उम्र के हिसाब से BMI"}, hcz:{en:"Head for age",hi:"उम्र के हिसाब से सिर"}};
function statusTable(k, p){
  const a = assess(k, p); if (!a) return "";
  const rows = ["waz","haz","whz","bmiz","hcz"].filter(x => a[x] != null).map(x => { const c = classify(x, a[x]);
    return `<tr><td>${L(IND[x])}</td><td><b>${a[x].toFixed(1)}</b></td><td>${Math.round(pctl(a[x]))}</td><td><span class="tag ${c.c}">${c.t}</span></td></tr>`; }).join("");
  return `<table class="tbl"><thead><tr><th></th><th>Z</th><th>${H("Percentile","पर्सेंटाइल")}</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
}
function whoChart(k, kind){
  const sx = k.sex === "girl" ? "g" : "b";
  const tab = WHO[{w:"wfa_",h:"lhfa_",hc:"hcfa_"}[kind] + sx];
  const pts = k.growth.filter(p => p[kind]).map(p => ({x: ageMoAt(k.dob, p.d), y: p[kind]})).filter(p => p.x >= 0 && p.x <= 60);
  const nowAge = Math.min(60, ageMoAt(k.dob, todayISO()));
  const x1 = Math.min(60, Math.max(12, Math.ceil((Math.max(nowAge, ...pts.map(p => p.x)) + 6) / 6) * 6)), x0 = 0;
  const lines = [-3,-2,0,2,3].map(z => { const arr = []; for (let a = x0; a <= x1; a += 0.5) arr.push([a, valAtZ(lmsAt(tab, a), z)]); return {z, arr}; });
  const ys = lines.flatMap(l => l.arr.map(p => p[1])).concat(pts.map(p => p.y));
  const y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
  const W = 340, Ht = 220, P = 30, X = x => P + (x - x0)/(x1 - x0)*(W - P - 8), Y = y => Ht - 22 - (y - y0)/(y1 - y0)*(Ht - 34);
  const path = arr => arr.map((p,i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(" ");
  const band = lines[1].arr.map((p,i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(" ") + " " +
    lines[3].arr.slice().reverse().map(p => "L" + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(" ") + "Z";
  const col = {"-3":"#d64545","-2":"#e0a020","0":"#3f8a5a","2":"#e0a020","3":"#d64545"};
  const ticks = []; for (let a = 0; a <= x1; a += (x1 > 36 ? 12 : 6)) ticks.push(a);
  return `<svg class="chart who" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="WHO chart">
    <path d="${band}" fill="#3f8a5a" opacity=".08"/>
    ${lines.map(l => `<path d="${path(l.arr)}" fill="none" stroke="${col[l.z]}" stroke-width="${l.z===0?2:1.3}" ${Math.abs(l.z)===3?'stroke-dasharray="4 3"':""}/>`).join("")}
    <line x1="${P}" y1="${Ht-22}" x2="${W-8}" y2="${Ht-22}" class="ax"/><line x1="${P}" y1="6" x2="${P}" y2="${Ht-22}" class="ax"/>
    ${ticks.map(a => `<text x="${X(a)-6}" y="${Ht-6}" class="tk">${a}</text>`).join("")}
    <text x="2" y="${Y(y1)+8}" class="tk">${y1}</text><text x="2" y="${Y(y0)}" class="tk">${y0}</text>
    ${pts.length > 1 ? `<path d="${path(pts.map(p => [p.x,p.y]))}" class="ln"/>` : ""}
    ${pts.map(p => `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4.5" class="dt"/>`).join("")}
    <text x="${W-60}" y="${Ht-6}" class="tk">${H("months","महीने")}</text></svg>
    <p class="small mut legend"><span style="color:#3f8a5a">━</span> ${H("median","औसत")} · <span style="color:#e0a020">━</span> −2/+2 SD · <span style="color:#d64545">┅</span> −3/+3 SD</p>`;
}
function growthHTML(){
  const k = kid(), pts = k.growth.slice().sort((a,b) => a.d < b.d ? -1 : 1), last = pts[pts.length-1];
  UI.gchart = UI.gchart || "w";
  if (!k.sex) return `<section class="card"><h2>📏 ${t("growth")}</h2><p>${H("WHO growth standards are different for boys and girls. Please choose:","WHO के मानक लड़के और लड़की के लिए अलग हैं। कृपया चुनें:")}</p>
    <div class="row"><button class="btn" data-act="setSex" data-v="boy">👦 ${t("boy")}</button><button class="btn" data-act="setSex" data-v="girl">👧 ${t("girl")}</button></div></section>`;
  const tooOld = ageMoAt(k.dob, todayISO()) > 60.5;
  return `<section class="card"><div class="ch"><h2>📏 ${t("growth")}</h2><button class="btn sm" data-act="growthForm">＋ ${t("add")}</button></div>
    ${last ? `<p class="small mut">${H("Latest","आख़िरी")}: ${niceDate(last.d)} · ${last.w ? last.w+" kg" : ""} ${last.h ? "· "+last.h+" cm" : ""} ${last.hc ? "· "+t("hc")+" "+last.hc+" cm" : ""}</p>${statusTable(k, last)}` : `<p class="mut">${H("Add a weight and height to see where your child stands on the WHO growth standards.","WHO मानकों पर बच्चे की स्थिति देखने के लिए वज़न और लंबाई जोड़ें।")}</p>`}
    ${tooOld ? `<p class="small">${H("After 5 years, doctors use the IAP 2015 charts.","5 साल के बाद डॉक्टर IAP 2015 चार्ट इस्तेमाल करते हैं।")}</p>` : ""}
  </section>
  <section class="card"><div class="chips sm">${[["w",H("Weight","वज़न")],["h",H("Height","लंबाई")],["hc",H("Head","सिर")]].map(([v,l]) => `<button class="chip ${UI.gchart===v?"on":""}" data-act="gchart" data-v="${v}">${l}</button>`).join("")}</div>
    ${whoChart(k, UI.gchart)}</section>
  ${pts.length ? `<section class="card"><table class="tbl"><thead><tr><th>${t("date")}</th><th>kg</th><th>cm</th><th>${t("hc")}</th><th>WAZ</th><th></th></tr></thead><tbody>
    ${pts.slice().reverse().map(p => { const a = assess(k, p); return `<tr><td>${niceDate(p.d)}</td><td>${p.w||"–"}</td><td>${p.h||"–"}</td><td>${p.hc||"–"}</td><td>${a && a.waz!=null ? a.waz.toFixed(1) : "–"}</td><td><button class="x" data-act="delGrowth" data-d="${p.d}">✕</button></td></tr>`; }).join("")}</tbody></table></section>` : ""}
  <p class="small mut pad">${H("Under 5 years, IAP and the Government of India use the WHO Child Growth Standards (2006). Z between −2 and +2 is the healthy range. Measure lying down under 2 years, standing after.","5 साल से कम उम्र में IAP और भारत सरकार WHO के बाल विकास मानक (2006) इस्तेमाल करते हैं। −2 से +2 के बीच Z स्वस्थ है। 2 साल से कम में लिटाकर, उसके बाद खड़ा करके नापें।")}
  <a href="https://indianpediatrics.net/jan2015/47.pdf" target="_blank" rel="noopener">${t("sources")}</a></p>`;
}
function growthAlert(){
  const k = kid(); if (!k.growth.length || !k.sex) return "";
  const p = k.growth.slice().sort((a,b) => a.d < b.d ? 1 : -1)[0]; if (daysBetween(p.d, todayISO()) > 183) return "";
  const a = assess(k, p); if (!a) return "";
  const bad = ["whz","waz","haz"].map(x => [x, classify(x, a[x])]).filter(([x,c]) => c && c.c !== "ok");
  if (!bad.length) return "";
  const red = bad.some(([x,c]) => c.c === "red");
  return `<button class="alert ${red ? "red" : "amber"}" data-act="go" data-tab="health" data-sub="growth">📏 ${bad[0][1].t} · ${H("talk to your doctor","डॉक्टर से बात करें")}</button>`;
}
const _alertsHTML = alertsHTML;
alertsHTML = function(){ const g = growthAlert(); const base = _alertsHTML(); if (!g) return base;
  return base ? base.replace('<section class="stack">', '<section class="stack">' + g) : `<section class="stack">${g}</section>`; };

/* =================== NUTRITION =================== */
function nutOf(recipe, factor){
  const out = new Array(10).fill(0); factor = factor == null ? 1 : factor;
  Object.entries(recipe || {}).forEach(([ing, g]) => { const n = NUT[ing]; if (!n) return; for (let i = 0; i < 10; i++) out[i] += n[i] * g / 100 * factor; });
  return out;
}
const AMT = {all:1, half:.5, little:.25, none:0};
function entryNut(e){
  if (e.k !== "food") return null;
  const f = AMT[e.amt] ?? 1;
  if (e.dish && RECIPE[e.dish]) return nutOf(RECIPE[e.dish], f);
  if (e.items) return nutOf(e.items, f);
  return null;
}
function dayNut(day){ const tot = new Array(10).fill(0); let n = 0;
  kidLog(day).forEach(e => { const v = entryNut(e); if (v) { n++; v.forEach((x,i) => tot[i] += x); } }); return {tot, n}; }
function rdaFor(){ const m = ageMonths(kid().dob); return m < 12 ? null : m < 48 ? RDA["1-3"] : RDA["4-6"]; }
const fmtN = (v, i) => i === 0 ? Math.round(v) : v < 10 ? v.toFixed(1) : Math.round(v);
function nutBars(tot, rda){
  return NUTKEYS.map(n => { const tgt = rda && rda[n.k]; const pct = tgt ? Math.min(100, Math.round(tot[n.k] / tgt * 100)) : null;
    return `<div class="nrow"><span>${L(n)}</span><div class="sbar">${tgt ? `<i style="width:${pct}%" class="${pct>=80?"good":pct>=50?"mid":""}"></i>` : ""}</div>
      <b>${fmtN(tot[n.k], n.k)} ${n.u}${tgt ? ` <span class="mut small">/ ${tgt}</span>` : ""}</b></div>`; }).join("");
}
function nutTable(v){ return `<table class="tbl">${NUTKEYS.map(n => `<tr><td>${L(n)}</td><td><b>${fmtN(v[n.k], n.k)} ${n.u}</b></td></tr>`).join("")}</table>`; }
function dishName(id){ const m = MEALS.find(x => x.id === id); if (m) return L(m.n); const d = DRINKS.find(x => x.id === id); return d ? L(d.n) : id; }
function nutriHTML(){
  const k = kid(), m = ageMonths(k.dob), rda = rdaFor();
  const {tot, n} = dayNut(todayISO());
  const meals = kidLog(todayISO()).filter(e => e.k === "food");
  UI.calc = UI.calc || [["rice",25],["moong",15],["ghee",3]];
  const calcRec = {}; UI.calc.forEach(([i,g]) => { if (+g > 0) calcRec[i] = (calcRec[i]||0) + +g; });
  const calcV = nutOf(calcRec);
  const ingOpts = sel => Object.keys(NUT).map(i => `<option value="${i}" ${i===sel?"selected":""}>${esc(L(ING[i]))}</option>`).join("");
  return `
  ${m < 12 ? `<section class="card soft"><p>${H("Under 1 year, breast milk (or formula) is the main food. Daily targets below are for ages 1 and up. See Ages & stages for starting solids.","1 साल से कम उम्र में माँ का दूध (या फ़ॉर्मूला) मुख्य भोजन है। नीचे के लक्ष्य 1 साल और ऊपर के लिए हैं। ठोस खाना शुरू करने के लिए उम्र के पड़ाव देखें।")}</p></section>` : ""}
  <section class="card"><div class="ch"><h2>📊 ${H("Today's nutrition","आज का पोषण")}</h2><button class="btn sm" data-act="log" data-k="food">＋ ${t("food")}</button></div>
    ${n ? nutBars(tot, rda) : `<p class="mut">${H("Log a meal and pick the dish to see nutrients here.","खाना दर्ज करते समय डिश चुनें, यहाँ पोषण दिखेगा।")}</p>`}
    ${meals.length ? `<ul class="plain small">${meals.map(e => { const v = entryNut(e); return `<li>${hm(e.ts)} · ${esc(e.dish ? dishName(e.dish) : (e.what || t("food")))} (${t({all:"all",half:"half",little:"little",none:"nothing"}[e.amt]||"all")})${v ? ` · <b>${Math.round(v[0])} kcal</b>, ${v[1].toFixed(1)} g ${H("protein","प्रोटीन")}, ${v[6].toFixed(1)} mg ${H("iron","आयरन")}` : ` · <span class="mut">${H("no dish picked","डिश नहीं चुनी")}</span>`}</li>`; }).join("")}</ul>` : ""}
    ${rda ? `<p class="small mut">${H("Targets","लक्ष्य")}: ICMR-NIN RDA 2020, ${m < 48 ? "1–3" : "4–6"} ${t("yrs")}. ${H("Bars fill to 100% of the day's need.","पट्टी दिन की ज़रूरत के 100% तक भरती है।")}</p>` : ""}</section>
  <section class="card"><h2>🧮 ${H("Meal calculator","खाने का कैलकुलेटर")}</h2>
    <p class="small mut">${H("Pick ingredients and raw grams for one portion.","एक हिस्से के लिए सामग्री और कच्चे ग्राम चुनें।")}</p>
    <div class="calc">${UI.calc.map((r,i) => `<div class="crow"><select data-cact="calcIng" data-i="${i}">${ingOpts(r[0])}</select>
      <input type="number" inputmode="decimal" min="0" value="${r[1]}" data-cact="calcG" data-i="${i}" aria-label="grams"><span>g</span><button class="x" data-act="calcDel" data-i="${i}">✕</button></div>`).join("")}</div>
    <div class="row"><button class="btn ghost sm" data-act="calcAdd">＋ ${H("Ingredient","सामग्री")}</button>
      <select data-cact="calcLoad" class="sm"><option value="">${H("Start from a dish…","किसी डिश से शुरू करें…")}</option>${MEALS.map(x => `<option value="${x.id}">${esc(L(x.n))}</option>`).join("")}</select></div>
    <div id="calcOut">${nutBars(calcV, rda)}</div>
    <button class="btn wide" data-act="calcSave">${H("Add this to today's food","इसे आज के खाने में जोड़ें")}</button></section>
  <details class="card"><summary>🍲 ${H("Nutrition of every dish (one toddler portion)","हर डिश का पोषण (बच्चे का एक हिस्सा)")}</summary>
    <table class="tbl small"><thead><tr><th></th><th>kcal</th><th>${H("Protein","प्रोटीन")} g</th><th>${H("Iron","आयरन")} mg</th><th>Ca mg</th></tr></thead><tbody>
    ${MEALS.map(x => { const v = nutOf(RECIPE[x.id]); return `<tr><td>${esc(L(x.n))}${x.f?" 🩸":""}</td><td>${Math.round(v[0])}</td><td>${v[1].toFixed(1)}</td><td>${v[6].toFixed(1)}</td><td>${Math.round(v[5])}</td></tr>`; }).join("")}</tbody></table></details>
  <section class="card"><div class="ch"><h2>🥄 ${H("New foods tried","नए खाने आज़माए")}</h2><button class="btn sm" data-act="newFoodForm">＋ ${t("add")}</button></div>
    ${(k.foods||[]).length ? `<ul class="plain">${k.foods.slice().reverse().map(f => `<li>${niceDate(f.d)} · <b>${esc(f.n)}</b> · ${f.r === "ok" ? "👍" : f.r === "no" ? H("didn't like","पसंद नहीं") : `<span class="warn">⚠️ ${esc(f.r)}</span>`}</li>`).join("")}</ul>` : `<p class="small mut">${H("Introduce one new food at a time and note any reaction.","एक बार में एक नया खाना दें और कोई प्रतिक्रिया हो तो लिखें।")}</p>`}</section>
  <p class="small mut pad">${H("Nutrient values are estimates from Indian food composition and USDA data for raw ingredients. Real portions and recipes vary.","पोषण के आँकड़े कच्ची सामग्री के भारतीय और USDA आँकड़ों पर आधारित अनुमान हैं। असली हिस्से और तरीक़े अलग हो सकते हैं।")}
   <a href="https://www.nin.res.in/rdabook/brief_note.pdf" target="_blank" rel="noopener">ICMR-NIN RDA 2020</a></p>`;
}
function refreshCalc(){ const out = $("#calcOut"); if (!out) return;
  const rec = {}; UI.calc.forEach(([i,g]) => { if (+g > 0) rec[i] = (rec[i]||0) + +g; }); out.innerHTML = nutBars(nutOf(rec), rdaFor()); }
document.addEventListener("input", ev => { const el = ev.target; if (!el.dataset) return;
  if (el.dataset.cact === "calcG") { UI.calc[+el.dataset.i][1] = +el.value || 0; refreshCalc(); } });
document.addEventListener("change", ev => { const el = ev.target; if (!el.dataset) return;
  if (el.dataset.cact === "calcIng") { UI.calc[+el.dataset.i][0] = el.value; refreshCalc(); }
  if (el.dataset.cact === "calcLoad" && el.value) { UI.calc = Object.entries(RECIPE[el.value]).map(([i,g]) => [i,g]); rerender(true); } });

/* =================== AGES & STAGES =================== */
function stageFor(m){ return STAGES.find(s => m >= s.from && m <= s.to) || STAGES[STAGES.length-1]; }
function stageBlock(s, open){
  const row = (i, k, lbl) => `<div class="srow"><span>${i}</span><div><b>${lbl}</b><p>${L(s[k])}</p></div></div>`;
  return `<details class="card stage" ${open ? "open" : ""}><summary>${s.i} ${L(s.t)}</summary>
    <p class="lead">${L(s.now)}</p>
    ${row("🍲","feed",H("Food","खाना"))}${row("😴","sleep",H("Sleep","नींद"))}${row("🧸","play",H("Play and talk","खेल और बातचीत"))}
    ${row("🛡️","safe",H("Safety","सुरक्षा"))}${row("💗","mom",H("For you","आपके लिए"))}${row("🩺","doc",H("See a doctor if","डॉक्टर को दिखाएँ अगर"))}</details>`;
}
function agesHTML(){
  const m = ageMonths(kid().dob), cur = stageFor(m);
  return `${stageBlock(cur, true)}
    <h2 class="pad">🧭 ${H("Common situations","आम परेशानियाँ")}</h2>
    <div class="tiles">${SITUATIONS.map(s => `<button class="tile" data-act="situation" data-id="${s.id}"><span>${s.i}</span>${L(s.t)}</button>`).join("")}</div>
    <h2 class="pad">📅 ${H("All ages, birth to 5","सभी उम्र, जन्म से 5 साल")}</h2>
    ${STAGES.filter(s => s !== cur).map(s => stageBlock(s, false)).join("")}`;
}
function situationSheet(id){
  const s = SITUATIONS.find(x => x.id === id);
  sheet(`<h2>${s.i} ${L(s.t)}</h2>
    <div class="bstep later"><h3>✅ ${H("What helps","क्या करें")}</h3><p>${L(s.do)}</p></div>
    <div class="bstep avoid"><h3>🚫 ${H("Avoid","इनसे बचें")}</h3><p>${L(s.avoid)}</p></div>
    <div class="bstep now"><h3>🩺 ${H("See a doctor if","डॉक्टर को दिखाएँ अगर")}</h3><p>${L(s.doc)}</p></div>
    <button class="btn ghost wide" data-act="close">${t("close")}</button>`);
}

/* =================== MEDICINE GUIDE =================== */
function latestWeight(){ const g = kid().growth.filter(p => p.w).sort((a,b) => a.d < b.d ? 1 : -1)[0]; return g || null; }
function medGuideHTML(){
  return `<section class="card banner amber"><h2>⚠️ ${H("Only as your doctor advises","सिर्फ़ डॉक्टर की सलाह से")}</h2>
    <p>${H("These are standard reference doses so you can double-check what the doctor prescribed and read the bottle correctly. They are not a prescription. If the doctor's dose is different, follow the doctor.","ये मानक संदर्भ ख़ुराकें हैं ताकि आप डॉक्टर की लिखी ख़ुराक दोबारा जाँच सकें और बोतल सही पढ़ सकें। ये पर्चा नहीं हैं। डॉक्टर की ख़ुराक अलग हो तो डॉक्टर की मानें।")}</p></section>
  ${MEDREF.map(m => `<section class="card"><div class="ch"><h2>${m.i} ${L(m.n)}</h2>${m.calc ? `<button class="btn sm" data-act="doseForm" data-id="${m.id}">🧮 ${H("Check dose","ख़ुराक जाँचें")}</button>` : ""}</div>
    <p><b>${H("For","किसलिए")}:</b> ${L(m.use)}</p><p class="small">${L(m.note)}</p>
    ${m.src ? `<p class="small"><a href="${m.src}" target="_blank" rel="noopener">${t("sources")} ↗</a></p>` : ""}</section>`).join("")}
  <section class="card banner red"><h2>🚫 ${H("Never give","कभी न दें")}</h2><ul class="plain">${NEVER_GIVE.map(x => `<li>• ${L(x)}</li>`).join("")}</ul></section>`;
}
function doseForm(id){
  const m = MEDREF.find(x => x.id === id), lw = latestWeight(), age = ageMonths(kid().dob);
  const fresh = lw && daysBetween(lw.d, todayISO()) <= 30;
  sheet(`<h2>${m.i} ${L(m.n)}: ${H("dose check","ख़ुराक जाँच")}</h2>
    ${age < m.minMonths ? `<div class="bstep avoid"><p>${H(`Not for checking at home under ${m.minMonths} months. Please speak to your doctor.`,`${m.minMonths} महीने से छोटे बच्चे के लिए घर पर जाँच नहीं। कृपया डॉक्टर से बात करें।`)}</p></div><button class="btn ghost wide" data-act="close">${t("close")}</button>` : `
    <div class="form">
      <label>${H("Weight today (kg)","आज का वज़न (kg)")}<input id="ds_w" type="number" step="0.1" inputmode="decimal" value="${fresh ? lw.w : ""}"></label>
      ${lw ? `<p class="small ${fresh ? "mut" : "warn"}">${H("Last weighed","पिछली बार वज़न")}: ${lw.w} kg · ${niceDate(lw.d)}${fresh ? "" : " · " + H("weigh again: doses depend on today's weight","फिर से तौलें: ख़ुराक आज के वज़न पर निर्भर है")}</p>` : ""}
      <label>${H("Strength written on the bottle","बोतल पर लिखी ताक़त")}<select id="ds_f">${m.forms.map((f,i) => `<option value="${i}">${f.n}</option>`).join("")}<option value="x">${H("Other (type mg per ml)","अन्य (mg प्रति ml लिखें)")}</option></select></label>
      <input id="ds_custom" type="number" step="0.1" inputmode="decimal" placeholder="mg / ml" hidden>
      <label class="check"><input type="checkbox" id="ds_ok"> ${H("My child's doctor has advised this medicine for this illness","डॉक्टर ने इस बीमारी में ये दवा बताई है")}</label>
      <button class="btn" data-act="doseCalc" data-id="${id}">${H("Show reference dose","संदर्भ ख़ुराक दिखाएँ")}</button>
      <div id="ds_out"></div>
    </div>`}`);
  const f = $("#ds_f"); if (f) f.addEventListener("change", () => { $("#ds_custom").hidden = f.value !== "x"; });
}
function doseCalc(id){
  const m = MEDREF.find(x => x.id === id), out = $("#ds_out");
  const w = parseFloat($("#ds_w").value), fsel = $("#ds_f").value;
  const mgml = fsel === "x" ? parseFloat($("#ds_custom").value) : m.forms[+fsel].mgml;
  if (!$("#ds_ok").checked) { out.innerHTML = `<p class="warn">${H("Please confirm the doctor has advised it first.","पहले पुष्टि करें कि डॉक्टर ने ये दवा बताई है।")}</p>`; return; }
  if (!(w >= 3 && w <= 40)) { out.innerHTML = `<p class="warn">${H("Enter a weight between 3 and 40 kg.","3 से 40 kg के बीच वज़न डालें।")}</p>`; return; }
  if (!(mgml > 0 && mgml <= 200)) { out.innerHTML = `<p class="warn">${H("Check the strength on the bottle.","बोतल पर ताक़त देखें।")}</p>`; return; }
  const mg = Math.round(m.mgkg * w), drops = mgml >= 40, step = drops ? 0.1 : 0.5;
  const ml = Math.floor(mg / mgml / step) * step, mlTxt = ml.toFixed(drops ? 1 : 1).replace(/\.0$/,"");
  const dayMg = Math.min(m.maxDoses * mg, Math.round(m.maxMgKgDay * w));
  const since = Date.now() - 864e5; const given = S.log.filter(e => e.kid === kid().id && e.k === "med" && e.ts > since && (e.name||"").toLowerCase().includes(L(m.n).toLowerCase().slice(0,5).toLowerCase())).length;
  out.innerHTML = `<div class="dose"><p>${H("Reference","संदर्भ")}: ${m.mgkg} mg/kg × ${w} kg = <b>${mg} mg</b></p>
    <p class="big">≈ ${mlTxt} ml</p><p class="small">${H("of this bottle, rounded down","इस बोतल से, नीचे की ओर गोल")}</p>
    <p>${H(`No sooner than every ${m.gapH} hours. At most ${m.maxDoses} doses or ${dayMg} mg in 24 hours.`,`${m.gapH} घंटे से पहले दोबारा नहीं। 24 घंटे में अधिकतम ${m.maxDoses} ख़ुराक या ${dayMg} mg।`)}</p>
    <p class="small">${H("Doses logged in the last 24 hours","पिछले 24 घंटे में दर्ज ख़ुराकें")}: <b>${given}</b></p>
    <p class="small warn">${H("Use the syringe or cup that came with the medicine, never a kitchen spoon. If this differs from what the doctor wrote, follow the doctor.","दवा के साथ आई सिरिंज या कप इस्तेमाल करें, रसोई का चम्मच कभी नहीं। अगर ये डॉक्टर की लिखी ख़ुराक से अलग है तो डॉक्टर की मानें।")}</p>
    <button class="btn wide" data-act="doseSave" data-id="${id}" data-ml="${mlTxt}" data-mg="${mg}" data-w="${w}" data-f="${esc(fsel === "x" ? mgml+" mg/ml" : m.forms[+fsel].n)}">💊 ${H("Save as this child's medicine","इस बच्चे की दवा में सहेजें")}</button></div>`;
}
const _giveMed = A.giveMed;
A.giveMed = function(el){
  const m = kid().meds.find(x => x.id === el.dataset.id);
  if (m && m.maxDay) { const n = S.log.filter(e => e.k === "med" && e.mid === m.id && e.ts > Date.now() - 864e5).length;
    if (n >= m.maxDay && !confirm("⚠️ " + H(`${n} doses already given in the last 24 hours. The maximum is ${m.maxDay}. Please call your doctor before giving more. Give anyway?`,`पिछले 24 घंटे में ${n} ख़ुराक दी जा चुकी हैं। अधिकतम ${m.maxDay} है। और देने से पहले डॉक्टर को फ़ोन करें। फिर भी दें?`))) return; }
  return _giveMed(el);
};

/* =================== INFANT FEEDING, PUMPING, FOOD PICKER =================== */
Object.assign(KIND_ICON, {feed:"🍼", pump:"🫙"});
Object.assign(T.en, {feed:"Feed", pump:"Pumped milk", left:"Left", right:"Right", bottle:"Bottle", cup:"Cup/paladai", dish:"Pick the dish (for nutrition)"});
Object.assign(T.hi, {feed:"दूध पिलाना", pump:"निकाला दूध", left:"बायाँ", right:"दायाँ", bottle:"बोतल", cup:"कप/पलड़ी", dish:"डिश चुनें (पोषण के लिए)"});
const _entryText = entryText;
entryText = function(e){
  if (e.k === "feed") return `${t(e.side || "left")}${e.min ? " · " + e.min + " " + t("minutes") : ""}${e.ml ? " · " + e.ml + " ml" : ""}`;
  if (e.k === "pump") return `${e.ml || 0} ml`;
  if (e.k === "food" && e.dish) { const v = entryNut(e); return t({all:"all",half:"half",little:"little",none:"nothing"}[e.amt] || "all") + " · " + dishName(e.dish) + (v ? ` (${Math.round(v[0])} kcal)` : ""); }
  return _entryText(e);
};
const _quickRow = quickRow;
quickRow = function(){
  if (ageMonths(kid().dob) >= 12) return _quickRow();
  const ks = ["feed","sleep","potty","med","mood","note"];
  return `<div class="quick">${ks.map(k => `<button class="qb q-${k === "feed" ? "food" : k}" data-act="log" data-k="${k}"><span>${KIND_ICON[k]}</span>${t(k)}</button>`).join("")}</div>`;
};
const _chooseKindSheet = chooseKindSheet;
chooseKindSheet = function(){ _chooseKindSheet();
  const g = $("#sheetBody .bigchips"); if (g) g.insertAdjacentHTML("afterbegin", ["feed","pump"].map(k => `<button class="bc" data-act="log" data-k="${k}">${KIND_ICON[k]}<span>${t(k)}</span></button>`).join("")); };
const _logSheet = logSheet;
logSheet = function(k){
  const kn = esc(kid().name);
  if (k === "feed") {
    sheet(`<h2>🍼 ${t("feed")} · ${kn}</h2>
      <div class="bigchips">${["left","right","bottle","cup"].map((s,i) => `<button class="bc" data-act="feedSide" data-v="${s}">${["⬅️","➡️","🍼","🥛"][i]}<span>${t(s)}</span></button>`).join("")}</div>
      <div class="grid2"><label>${t("minutes")}<input id="fd_min" type="number" inputmode="numeric" min="0"></label><label>ml<input id="fd_ml" type="number" inputmode="numeric" min="0"></label></div>
      ${timeField("fd_time")}<button class="btn" data-act="saveFeed">${t("save")}</button><button class="btn ghost wide" data-act="close">${t("close")}</button>`);
    UI.feedSide = "left"; return;
  }
  if (k === "pump") {
    sheet(`<h2>🫙 ${t("pump")}</h2><label>ml<input id="pm_ml" type="number" inputmode="numeric" min="0"></label>${timeField("pm_time")}
      <p class="small mut">${H("Fresh milk: 4 hours at room temperature, 4 days in the fridge, about 6 months in the freezer (CDC).","ताज़ा दूध: कमरे में 4 घंटे, फ़्रिज में 4 दिन, फ़्रीज़र में लगभग 6 महीने (CDC)।")}</p>
      <button class="btn" data-act="savePump">${t("save")}</button><button class="btn ghost wide" data-act="close">${t("close")}</button>`);
    return;
  }
  _logSheet(k);
  if (k === "food") {
    const lbl = $("#sheetBody label"); if (!lbl) return;
    const opts = `<option value="">–</option>` + ["b","m","k"].map(s => `<optgroup label="${t(s==="b"?"b":s==="k"?"k":"l")}">${MEALS.filter(x => x.s === s).map(x => `<option value="${x.id}">${esc(L(x.n))}</option>`).join("")}</optgroup>`).join("")
      + `<optgroup label="${H("Milk","दूध")}">${DRINKS.map(d => `<option value="${d.id}">${esc(L(d.n))}</option>`).join("")}</optgroup>`;
    lbl.insertAdjacentHTML("beforebegin", `<label>${t("dish")}<select id="f_dish">${opts}</select></label>`);
  }
};
const _saveFood = A.saveFood;
A.saveFood = function(el){
  const dish = ($("#f_dish") || {}).value;
  if (!dish) return _saveFood(el);
  addLog({k:"food", amt:el.dataset.amt, dish, what:$("#f_what").value.trim(), ts:tsFrom("f_time")}); done();
};

/* =================== screens wiring =================== */
Object.assign(A, {
  setSex(el){ kid().sex = el.dataset.v; save(); render(); },
  gchart(el){ UI.gchart = el.dataset.v; rerender(true); },
  situation(el){ situationSheet(el.dataset.id); },
  doseForm(el){ doseForm(el.dataset.id); },
  doseCalc(el){ doseCalc(el.dataset.id); },
  doseSave(el){ const m = MEDREF.find(x => x.id === el.dataset.id);
    kid().meds.push({id:uid(), name:L(m.n) + " · " + el.dataset.f, dose:`${el.dataset.ml} ml (${el.dataset.mg} mg)`, gap:m.gapH, maxDay:m.maxDoses, active:true,
      note:H(`Checked for ${el.dataset.w} kg on ${niceDate(todayISO())}. Follow the doctor's dose if different.`,`${niceDate(todayISO())} को ${el.dataset.w} kg के लिए जाँचा। डॉक्टर की ख़ुराक अलग हो तो वही मानें।`)});
    save(); closeSheet(); UI.tab = "health"; UI.sub.health = "meds"; render(); toast(t("saved")); },
  calcAdd(){ UI.calc.push(["rice", 20]); rerender(true); },
  calcDel(el){ UI.calc.splice(+el.dataset.i, 1); rerender(true); },
  calcIng(){}, calcG(){}, calcLoad(){},
  calcSave(){ const rec = {}; UI.calc.forEach(([i,g]) => { if (+g > 0) rec[i] = (rec[i]||0) + +g; }); if (!Object.keys(rec).length) return;
    addLog({k:"food", amt:"all", items:rec, what:H("Custom meal","अपना बनाया खाना")}); toast(t("saved")); rerender(true); },
  newFoodForm(){ sheet(`<h2>🥄 ${H("New food tried","नया खाना आज़माया")}</h2><div class="form">
    <label>${H("Food","खाना")}<input id="nf_n"></label>
    <div class="chips">${[["ok","👍 "+H("Liked it / no problem","पसंद आया / कोई दिक़्क़त नहीं")],["no","🙅 "+H("Didn't like it","पसंद नहीं आया")],["rash","⚠️ "+H("Rash or swelling","दाने या सूजन")],["vomit","⚠️ "+H("Vomited","उल्टी")]].map(([v,l]) => `<button class="chip" data-act="nfPick" data-v="${v}">${l}</button>`).join("")}</div>
    <button class="btn" data-act="nfSave">${t("save")}</button></div>`); UI.nf = "ok"; },
  nfPick(el){ UI.nf = el.dataset.v; $$("[data-act=nfPick]").forEach(b => b.classList.toggle("on", b === el)); },
  nfSave(){ const n = $("#nf_n").value.trim(); if (!n) return; const k = kid(); k.foods = k.foods || [];
    const r = UI.nf === "rash" ? H("rash or swelling","दाने या सूजन") : UI.nf === "vomit" ? H("vomited","उल्टी") : UI.nf;
    k.foods.push({d:todayISO(), n, r}); save(); done();
    if (UI.nf === "rash" || UI.nf === "vomit") toast(H("Stop this food and tell your doctor. Swelling of lips or trouble breathing: call 112.","ये खाना बंद करें और डॉक्टर को बताएँ। होंठ सूजें या साँस में दिक़्क़त हो: 112 पर कॉल करें।")); },
  feedSide(el){ UI.feedSide = el.dataset.v; $$("[data-act=feedSide]").forEach(b => b.classList.toggle("on", b === el)); },
  saveFeed(){ addLog({k:"feed", side:UI.feedSide || "left", min:+$("#fd_min").value || 0, ml:+$("#fd_ml").value || 0, ts:tsFrom("fd_time")}); done(); },
  savePump(){ const ml = +$("#pm_ml").value; if (!ml) return; addLog({k:"pump", ml, ts:tsFrom("pm_time")}); done(); }
});
