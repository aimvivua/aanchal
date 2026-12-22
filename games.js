/* Aanchal: learning games for ages 2 to 5. Each game adapts its level to the child:
   3 right in a row moves up a level, 2 misses in a row moves down. Sessions are time-limited and
   counted as screen time, following IAP advice (no screens under 2, at most 1 hour a day from 2 to 5). */
"use strict";

const ANIMALS = [["🐄","cow","गाय"],["🐕","dog","कुत्ता"],["🐈","cat","बिल्ली"],["🐘","elephant","हाथी"],["🦁","lion","शेर"],["🐒","monkey","बंदर"],
  ["🐎","horse","घोड़ा"],["🦜","parrot","तोता"],["🐟","fish","मछली"],["🦆","duck","बत्तख"],["🐇","rabbit","ख़रगोश"],["🐐","goat","बकरी"],["🦚","peacock","मोर"],["🐫","camel","ऊँट"]];
const COLOURS = [["#e53935","red","लाल"],["#1e88e5","blue","नीला"],["#43a047","green","हरा"],["#fdd835","yellow","पीला"],["#fb8c00","orange","नारंगी"],
  ["#8e24aa","purple","बैंगनी"],["#ec407a","pink","गुलाबी"],["#212121","black","काला"],["#6d4c41","brown","भूरा"]];
const SHAPES = [["circle","circle","गोला"],["square","square","चौकोर"],["triangle","triangle","तिकोना"],["star","star","तारा"],["heart","heart","दिल"],["rect","rectangle","आयत"]];
const NUMHI = ["शून्य","एक","दो","तीन","चार","पाँच","छह","सात","आठ","नौ","दस"];
const NUMEN = ["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const GROUPS = {
  fruit:["🍎","🍌","🍇","🥭","🍐","🍊","🍉","🍓"], animal:["🐄","🐕","🐈","🐘","🦁","🐒","🐎","🐇"],
  vehicle:["🚗","🚌","🚲","🚂","✈️","🛺","🚜","🚤"], clothes:["👕","👗","🧦","🧢","👟","🧣","👖","🧤"]
};
const LETTERS_EN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const LETTERS_HI = ["अ","आ","इ","ई","उ","ऊ","ए","ऐ","ओ","औ","क","ख","ग","घ","च","ज","ट","त","द","न","प","ब","म","र","ल","स","ह"];
const PRAISE = {en:["Well done!","Super!","Shabash!","You got it!","Wow!"], hi:["शाबाश!","बहुत बढ़िया!","वाह!","एकदम सही!","कमाल!"]};

const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const nOpts = lvl => [2,3,4,4,6][lvl-1];
function shapeSVG(s, col){
  col = col || "#e46a8a";
  const p = {circle:`<circle cx="50" cy="50" r="40"/>`, square:`<rect x="12" y="12" width="76" height="76" rx="6"/>`,
    triangle:`<polygon points="50,8 92,88 8,88"/>`, star:`<polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38"/>`,
    heart:`<path d="M50 88 C10 60 5 35 25 20 C38 11 50 20 50 30 C50 20 62 11 75 20 C95 35 90 60 50 88Z"/>`, rect:`<rect x="6" y="28" width="88" height="44" rx="6"/>`}[s];
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="${col}">${p}</svg>`;
}
function lg(){ return lang(); }
function nm(arr){ return lg() === "hi" ? arr[2] : arr[1]; }

const GAMES = [
 {id:"animals", i:"🐘", minM:24, t:{en:"Find the animal",hi:"जानवर ढूँढो"}, skill:{en:"Words and listening",hi:"शब्द और सुनना"},
  gen(l){ const pool = sample(ANIMALS, nOpts(l)), ans = pool[0];
    return {say:{en:`Where is the ${ans[1]}?`, hi:`${ans[2]} कहाँ है?`}, opts: shuffle(pool.map(a => ({h:`<span class="ge">${a[0]}</span>`, ok:a===ans})))}; }},
 {id:"colours", i:"🎨", minM:30, t:{en:"Colours",hi:"रंग"}, skill:{en:"Colours",hi:"रंग"},
  gen(l){ const pool = sample(COLOURS, nOpts(l)), ans = pool[0];
    return {say:{en:`Tap ${ans[1]}`, hi:`${ans[2]} रंग दबाओ`}, opts: shuffle(pool.map(c => ({h:`<span class="gcol" style="background:${c[0]}"></span>`, ok:c===ans})))}; }},
 {id:"bigsmall", i:"🐘", minM:30, t:{en:"Big and small",hi:"बड़ा और छोटा"}, skill:{en:"Comparing",hi:"तुलना"},
  gen(l){ if (l >= 3) { const a = 1 + rnd(l + 3), b = a + 1 + rnd(3); const more = Math.random() < .5; const e = sample(GROUPS.fruit,1)[0];
      const grp = n => `<span class="gdots">${e.repeat(n)}</span>`; const opts = shuffle([{h:grp(a), ok:!more},{h:grp(b), ok:more}]);
      return {say: more ? {en:"Which has more?",hi:"किसमें ज़्यादा हैं?"} : {en:"Which has less?",hi:"किसमें कम हैं?"}, opts}; }
    const e = sample(GROUPS.animal,1)[0], big = Math.random() < .5;
    return {say: big ? {en:"Tap the big one",hi:"बड़े वाले को दबाओ"} : {en:"Tap the small one",hi:"छोटे वाले को दबाओ"},
      opts: shuffle([{h:`<span class="ge" style="font-size:84px">${e}</span>`, ok:big},{h:`<span class="ge" style="font-size:34px">${e}</span>`, ok:!big}])}; }},
 {id:"shapes", i:"🔺", minM:36, t:{en:"Shapes",hi:"आकार"}, skill:{en:"Shapes",hi:"आकार"},
  gen(l){ const pool = sample(SHAPES, Math.min(nOpts(l), SHAPES.length)), ans = pool[0];
    return {say:{en:`Find the ${ans[1]}`, hi:`${ans[2]} ढूँढो`}, opts: shuffle(pool.map(s => ({h:`<span class="gshape">${shapeSVG(s[0], COLOURS[rnd(7)][0])}</span>`, ok:s===ans})))}; }},
 {id:"count", i:"🥭", minM:36, t:{en:"Counting",hi:"गिनती"}, skill:{en:"Numbers",hi:"संख्या"},
  gen(l){ const max = [3,5,6,8,10][l-1]; const n = 1 + rnd(max); const e = sample(GROUPS.fruit,1)[0];
    const nums = new Set([n]); while (nums.size < Math.min(nOpts(l), max)) nums.add(1 + rnd(max));
    return {show:`<div class="gcount">${e.repeat(n)}</div>`, say:{en:"How many?", hi:"कितने हैं?"},
      opts: shuffle([...nums]).map(x => ({h:`<span class="gnum">${x}</span>`, ok:x===n, sayIt: lg()==="hi" ? NUMHI[x] : NUMEN[x]}))}; }},
 {id:"memory", i:"🃏", minM:42, t:{en:"Memory pairs",hi:"जोड़ी मिलाओ"}, skill:{en:"Memory",hi:"याददाश्त"}, memory:true},
 {id:"odd", i:"🔍", minM:48, t:{en:"Odd one out",hi:"अलग कौन?"}, skill:{en:"Thinking",hi:"सोचना"},
  gen(l){ const keys = sample(Object.keys(GROUPS), 2); const n = Math.max(3, nOpts(l)); const same = sample(GROUPS[keys[0]], n - 1), odd = sample(GROUPS[keys[1]],1)[0];
    return {say:{en:"Which one is different?", hi:"इनमें से कौन अलग है?"}, opts: shuffle(same.map(e => ({h:`<span class="ge">${e}</span>`, ok:false})).concat([{h:`<span class="ge">${odd}</span>`, ok:true}]))}; }},
 {id:"letters", i:"🔤", minM:48, t:{en:"Letters",hi:"अक्षर"}, skill:{en:"Letters",hi:"अक्षर"},
  gen(l){ const set = lg()==="hi" ? LETTERS_HI.slice(0, [6,10,16,22,27][l-1]) : LETTERS_EN.slice(0, [6,10,16,20,26][l-1]);
    const pool = sample(set, Math.min(nOpts(l), set.length)), ans = pool[0];
    return {say:{en:`Find the letter ${ans}`, hi:`अक्षर ${ans} ढूँढो`}, opts: shuffle(pool.map(x => ({h:`<span class="gletter">${x}</span>`, ok:x===ans})))}; }},
 {id:"pattern", i:"🔁", minM:48, t:{en:"What comes next?",hi:"आगे क्या आएगा?"}, skill:{en:"Patterns",hi:"पैटर्न"},
  gen(l){ const items = sample(GROUPS.fruit.concat(GROUPS.animal), 3);
    const pats = [[0,1],[0,0,1],[0,1,2],[0,1,1],[0,0,1,1]]; const p = pats[Math.min(l-1, pats.length-1)];
    const seq = []; for (let i = 0; i < p.length * 2 + 1; i++) seq.push(items[p[i % p.length]]);
    const ans = seq.pop(); const cand = [...new Set(items)];
    return {show:`<div class="gseq">${seq.join(" ")} <b>❓</b></div>`, say:{en:"What comes next?", hi:"आगे क्या आएगा?"},
      opts: shuffle(cand.slice(0, Math.max(2, Math.min(nOpts(l), 3)))).map(e => ({h:`<span class="ge">${e}</span>`, ok:e===ans}))}; }}
];

/* ---------- progress ---------- */
function gstate(id){
  S.games = S.games || {}; const k = kid().id; S.games[k] = S.games[k] || {};
  return S.games[k][id] = S.games[k][id] || {lvl:1, streak:0, miss:0, right:0, wrong:0, plays:0, last:null};
}
function speak(txt){
  if (!S.soundOff && window.speechSynthesis && txt) {
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = lg()==="hi" ? "hi-IN" : "en-IN"; u.rate = .9; speechSynthesis.speak(u); } catch(e){}
  }
}

/* ---------- hub ---------- */
function gamesHTML(){
  const m = ageMonths(kid().dob);
  const tod = kidLog(todayISO()).filter(e => e.k === "screen").reduce((a,e) => a + e.min, 0);
  if (m < 24) return `<section class="card soft"><h2>🎮 ${lg()==="hi"?"खेल":"Games"}</h2>
    <p>${lg()==="hi"?"IAP के अनुसार 2 साल से छोटे बच्चों के लिए स्क्रीन नहीं। इस उम्र में असली खेल ही सबसे अच्छी पढ़ाई है।":"IAP advises no screens under 2. At this age, real play is the best learning."}</p>
    <button class="btn" data-act="sub" data-tab="grow" data-sub="play">🧸 ${t("evening20")}</button></section>`;
  const mins = S.gameMins || 10;
  return `<section class="card warm"><h2>🎮 ${lg()==="hi"?"सीखने वाले खेल":"Learning games"}</h2>
    <p class="small">${lg()==="hi"?"हर खेल बच्चे के साथ बढ़ता है: सही जवाबों पर कठिन, मुश्किल लगे तो आसान। ये IQ टेस्ट नहीं है; इस उम्र में बच्चों के हुनर हफ़्ते-दर-हफ़्ते बदलते हैं। साथ बैठकर खिलाएँ।":"Each game grows with your child: harder after right answers, easier when they struggle. This is not an IQ test; young children's skills change week to week. Play together."}</p>
    <p class="small">${t("screen_today")}: <b class="${tod>=60?"warn":""}">${tod} ${t("minutes")}</b> · ${lg()==="hi"?"सत्र":"Session"}:
      ${[5,10,15].map(x => `<button class="chip sm ${mins===x?"on":""}" data-act="gameMins" data-v="${x}">${x} ${t("minutes")}</button>`).join("")}</p>
    ${tod >= 60 ? `<p class="warn small">${lg()==="hi"?"आज का स्क्रीन समय पूरा हो गया। कल फिर खेलेंगे!":"Today's screen time is used up. Let's play again tomorrow!"}</p>` : ""}
  </section>
  <div class="tiles">${GAMES.map(gm => { const st = gstate(gm.id), ok = m >= gm.minM;
    return `<button class="tile ${ok?"":"locked"}" data-act="${ok && tod < 60 ? "gameStart" : "noop"}" data-id="${gm.id}"><span>${gm.i}</span>${L(gm.t)}
      <small class="mut">${ok ? "⭐".repeat(st.lvl) + "☆".repeat(5-st.lvl) : (lg()==="hi" ? `${Math.ceil(gm.minM/12*10)/10} साल से` : `from ${Math.round(gm.minM/6)/2} yrs`)}</small></button>`; }).join("")}</div>
  <section class="card"><h2>📈 ${lg()==="hi"?"बच्चे की प्रगति":"Progress"}</h2>
    <table class="tbl"><thead><tr><th>${lg()==="hi"?"हुनर":"Skill"}</th><th>${lg()==="hi"?"स्तर":"Level"}</th><th>✓</th><th>✗</th></tr></thead><tbody>
    ${GAMES.filter(gm => m >= gm.minM).map(gm => { const st = gstate(gm.id); return `<tr><td>${gm.i} ${L(gm.skill)}</td><td>${st.lvl}/5</td><td>${st.right}</td><td>${st.wrong}</td></tr>`; }).join("")}</tbody></table>
    <p class="small mut">${lg()==="hi"?"स्क्रीन के बिना भी यही हुनर बढ़ते हैं: खेल वाले कार्ड देखें।":"The same skills grow without screens too: see the Play cards."}</p></section>
  <section class="card"><label class="check"><input type="checkbox" data-act="soundToggle" ${S.soundOff?"":"checked"}> 🔊 ${lg()==="hi"?"आवाज़ में बोलें":"Speak the questions"}</label></section>`;
}

/* ---------- play screen ---------- */
function newRound(){
  const gm = GAMES.find(x => x.id === UI.game.id), st = gstate(gm.id);
  if (gm.memory) { memSetup(st.lvl); return; }
  UI.game.round = gm.gen(st.lvl); UI.game.tried = false;
  setTimeout(() => speak(L(UI.game.round.say)), 250);
}
function gameScreenHTML(){
  const G = UI.game, gm = GAMES.find(x => x.id === G.id), st = gstate(gm.id);
  const left = Math.max(0, Math.ceil((G.end - Date.now()) / 60000));
  if (Date.now() >= G.end) return `<div class="gscreen"><div class="gdone"><div class="gbig">🌈</div>
    <h1>${lg()==="hi"?"आज के लिए बस!":"That's it for now!"}</h1>
    <p>${lg()==="hi"?"चलो उठकर कूदें, खिंचाव करें, पानी पिएँ।":"Let's get up, jump, stretch and drink some water."}</p>
    <button class="btn big" data-act="gameExit">${t("close")}</button></div></div>`;
  let body;
  if (gm.memory) {
    body = `<p class="gsay">${lg()==="hi"?"एक जैसे दो कार्ड ढूँढो":"Find the matching pairs"}</p>
      <div class="gmem" style="grid-template-columns:repeat(${G.cols},1fr)">${G.cards.map((c,i) => `<button class="gcard ${c.open||c.done?"open":""} ${c.done?"done":""}" data-act="memFlip" data-i="${i}">${c.open||c.done ? c.e : "🌸"}</button>`).join("")}</div>`;
  } else {
    const R = G.round;
    body = `${R.show || ""}<p class="gsay">${esc(L(R.say))} <button class="gspk" data-act="gameSay" aria-label="Speak">🔊</button></p>
      <div class="gopts n${R.opts.length}">${R.opts.map((o,i) => `<button class="gopt" data-act="gameAns" data-i="${i}">${o.h}</button>`).join("")}</div>`;
  }
  return `<div class="gscreen"><header class="ghd"><button class="btn ghost sm" data-act="gameExit">✕</button>
    <span>${gm.i} ${L(gm.t)}</span><span>${"⭐".repeat(st.lvl)} · ⏱ ${left}′</span></header>
    <div class="gbody" id="gbody">${body}</div><div class="gfb" id="gfb"></div></div>`;
}
function scoreAnswer(ok){
  const st = gstate(UI.game.id);
  if (ok) { st.right++; st.streak++; st.miss = 0; if (st.streak >= 3 && st.lvl < 5) { st.lvl++; st.streak = 0; UI.game.up = true; } }
  else { st.wrong++; st.miss++; st.streak = 0; if (st.miss >= 2 && st.lvl > 1) { st.lvl--; st.miss = 0; } }
  st.last = todayISO(); save();
}
function feedback(ok, extra){
  const fb = $("#gfb"); if (!fb) return;
  const p = pick(PRAISE[lg()] || PRAISE.en, rnd(99));
  fb.innerHTML = ok ? `<span class="gyes">✓ ${p}${UI.game.up ? " ⭐" : ""}</span>` : `<span class="gno">${lg()==="hi"?"फिर कोशिश करो":"Try again"} 🙂</span>`;
  fb.className = "gfb on " + (ok ? "ok" : "no");
  speak(ok ? (extra ? extra + ". " : "") + p : (lg()==="hi"?"फिर कोशिश करो":"Try again"));
}
function memSetup(lvl){
  const pairs = [2,3,4,6,6][lvl-1], cols = pairs <= 2 ? 2 : pairs <= 3 ? 3 : 4;
  const e = sample(GROUPS.animal.concat(GROUPS.fruit), pairs);
  UI.game.cards = shuffle(e.concat(e)).map(x => ({e:x, open:false, done:false}));
  UI.game.cols = cols; UI.game.flips = 0; UI.game.busy = false;
}

Object.assign(A, {
  noop(){},
  gameMins(el){ S.gameMins = +el.dataset.v; save(); rerender(true); },
  soundToggle(el){ S.soundOff = !el.checked; save(); },
  gameStart(el){
    UI.game = {id:el.dataset.id, start:Date.now(), end:Date.now() + (S.gameMins || 10) * 60000};
    gstate(el.dataset.id).plays++; newRound(); render(); window.scrollTo(0,0);
  },
  gameExit(){
    const G = UI.game; if (!G) return;
    const min = Math.max(1, Math.round((Math.min(Date.now(), G.end) - G.start) / 60000));
    addLog({k:"screen", min, text: L(GAMES.find(x => x.id === G.id).t)});
    try { speechSynthesis.cancel(); } catch(e){}
    UI.game = null; render();
  },
  gameSay(){ speak(L(UI.game.round.say)); },
  gameAns(el){
    const G = UI.game; if (!G || G.lock) return; const o = G.round.opts[+el.dataset.i];
    if (o.ok) {
      if (!G.tried) scoreAnswer(true); else gstate(G.id).last = todayISO();
      el.classList.add("right"); G.lock = true; feedback(true, o.sayIt);
      setTimeout(() => { G.lock = false; G.up = false; if (!UI.game) return; newRound(); render(); }, 1300);
    } else {
      if (!G.tried) { scoreAnswer(false); G.tried = true; }
      el.classList.add("wrong"); feedback(false);
      setTimeout(() => el.classList.remove("wrong"), 600);
    }
  },
  memFlip(el){
    const G = UI.game; if (G.busy) return; const c = G.cards[+el.dataset.i]; if (c.open || c.done) return;
    c.open = true; G.flips++; const open = G.cards.filter(x => x.open && !x.done);
    if (open.length === 2) {
      G.busy = true; render();
      setTimeout(() => {
        if (open[0].e === open[1].e) { open.forEach(x => { x.done = true; x.open = false; }); speak(pick(PRAISE[lg()], rnd(9))); }
        else open.forEach(x => x.open = false);
        G.busy = false;
        if (G.cards.every(x => x.done)) {
          const pairs = G.cards.length / 2; scoreAnswer(G.flips <= pairs * 2 + 4);
          feedback(true); setTimeout(() => { if (UI.game) { newRound(); render(); } }, 1400);
        }
        render();
      }, 800);
    } else render();
  }
});
// keep the timer moving while a game is open
setInterval(() => { if (UI.game && !$("#gfb.on")) { const h = $(".ghd span:last-child"); if (h) { const left = Math.max(0, Math.ceil((UI.game.end - Date.now())/60000)); h.textContent = "⭐".repeat(gstate(UI.game.id).lvl) + " · ⏱ " + left + "′"; } if (Date.now() >= UI.game.end && !$(".gdone")) render(); } }, 5000);
