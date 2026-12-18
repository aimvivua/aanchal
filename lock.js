/* Aanchal: password lock. When the lock is on, everything is stored encrypted
   (AES-GCM, key made from the password with PBKDF2-SHA256). Nothing is readable without the password. */
"use strict";

const ITER = 250000;
const LT = {
  en:{ locked:"Aanchal is locked", locked_sub:"Enter your password to open", password:"Password", unlock:"Unlock",
    wrong:"Wrong password", wait:"Too many tries. Wait {s} seconds.", forgot:"Forgot password?",
    forgot_q:"There is no way to recover a forgotten password. Delete all Aanchal data on this phone and start again? This cannot be undone.",
    applock:"Password lock", applock_sub:"Ask for a password every time Aanchal opens. Your data on this phone is encrypted with it.",
    newpw:"New password (at least 4 characters)", confirmpw:"Type it again", currentpw:"Current password",
    turn_on:"Turn on lock", turn_off:"Turn off lock", change:"Change password", mismatch:"The two passwords don't match",
    tooshort:"Use at least 4 characters", lock_on:"Lock is on 🔒", lock_off:"Lock is off", lock_now:"Lock now",
    lock_after:"Lock again after leaving the app for", immediately:"Right away", min:"min",
    no_recover:"Write your password somewhere safe. If you forget it, the data cannot be recovered.",
    backup_plain:"Note: the backup file is not password protected. Keep it private.",
    emergency_any:"Emergency? You don't need the password to call.", working:"Please wait…" },
  hi:{ locked:"आँचल लॉक है", locked_sub:"खोलने के लिए पासवर्ड डालें", password:"पासवर्ड", unlock:"खोलें",
    wrong:"गलत पासवर्ड", wait:"बहुत बार गलत। {s} सेकंड रुकें।", forgot:"पासवर्ड भूल गईं?",
    forgot_q:"भूला हुआ पासवर्ड वापस नहीं मिल सकता। इस फ़ोन से आँचल का सारा डेटा हटाकर नए सिरे से शुरू करें? ये वापस नहीं होगा।",
    applock:"पासवर्ड लॉक", applock_sub:"हर बार आँचल खुलने पर पासवर्ड माँगे। इस फ़ोन में आपका डेटा इसी से सुरक्षित (एन्क्रिप्ट) रहेगा।",
    newpw:"नया पासवर्ड (कम से कम 4 अक्षर)", confirmpw:"दोबारा लिखें", currentpw:"मौजूदा पासवर्ड",
    turn_on:"लॉक चालू करें", turn_off:"लॉक बंद करें", change:"पासवर्ड बदलें", mismatch:"दोनों पासवर्ड मेल नहीं खाते",
    tooshort:"कम से कम 4 अक्षर रखें", lock_on:"लॉक चालू है 🔒", lock_off:"लॉक बंद है", lock_now:"अभी लॉक करें",
    lock_after:"ऐप छोड़ने के कितनी देर बाद फिर लॉक हो", immediately:"तुरंत", min:"मिनट",
    no_recover:"पासवर्ड किसी सुरक्षित जगह लिख लें। भूलने पर डेटा वापस नहीं मिल सकता।",
    backup_plain:"ध्यान दें: बैकअप फ़ाइल पर पासवर्ड नहीं होता। इसे निजी रखें।",
    emergency_any:"इमरजेंसी? कॉल करने के लिए पासवर्ड की ज़रूरत नहीं।", working:"कृपया रुकें…" }
};
function lt(k){ const l = (S && S.lang) || (ls.get(EKEY) || {}).lang || UI.lang || "en"; return (LT[l] && LT[l][k]) || LT.en[k] || k; }

const b64e = u8 => btoa(String.fromCharCode(...u8));
const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function deriveKey(pw, salt){
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2", salt, iterations:ITER, hash:"SHA-256"}, base, {name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
}
let saveChain = Promise.resolve();
function encSave(){
  if (!LOCK.key || !S) return saveChain;
  const data = JSON.stringify(S), key = LOCK.key, salt = LOCK.salt, meta = {lang:S.lang, after:S.lockAfter ?? 1};
  saveChain = saveChain.then(async () => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({name:"AES-GCM", iv}, key, new TextEncoder().encode(data));
    ls.set(EKEY, {v:1, it:ITER, salt:b64e(salt), iv:b64e(iv), ct:b64e(new Uint8Array(ct)), ...meta});
  }).catch(() => toast("Save failed"));
  return saveChain;
}
async function tryUnlock(pw){
  const box = ls.get(EKEY); if (!box) return false;
  const salt = b64d(box.salt);
  try {
    const key = await deriveKey(pw, salt);
    const plain = await crypto.subtle.decrypt({name:"AES-GCM", iv:b64d(box.iv)}, key, b64d(box.ct));
    S = JSON.parse(new TextDecoder().decode(plain));
    LOCK.key = key; LOCK.salt = salt; UI.locked = false;
    return true;
  } catch(e){ return false; }
}
async function enableLock(pw){
  LOCK.salt = crypto.getRandomValues(new Uint8Array(16));
  LOCK.key = await deriveKey(pw, LOCK.salt);
  if (S.lockAfter == null) S.lockAfter = 1;
  await encSave();
  if (ls.get(EKEY)) ls.del(KEY); // plaintext copy removed only after the encrypted one is safely written
}
async function disableLock(){
  await saveChain; LOCK.key = null; LOCK.salt = null;
  ls.set(KEY, S); ls.del(EKEY);
}
async function lockNow(){
  if (!LOCK.key) return;
  await encSave();
  S = null; LOCK.key = null; LOCK.salt = null; UI.locked = true;
  closeSheet(); render();
}

function lockHTML(){
  const wait = UI.lockUntil && UI.lockUntil > Date.now();
  return `<div class="onb lockscr"><div class="onbhero">${LOGO.replace('width="40" height="40"','width="96" height="96"')}
    <h1>🔒 ${lt("locked")}</h1><p>${lt("locked_sub")}</p></div>
    <form class="card form" id="lockForm" onsubmit="return false">
      <label>${lt("password")}<input id="lk_pw" type="password" autocomplete="current-password" autofocus ${wait ? "disabled" : ""}></label>
      <p class="small warn" id="lk_msg">${wait ? fmt(lt("wait"), {s: Math.ceil((UI.lockUntil - Date.now())/1000)}) : ""}</p>
      <button class="btn big" data-act="unlock" ${wait ? "disabled" : ""}>${lt("unlock")}</button>
      <button class="link" data-act="forgotPw">${lt("forgot")}</button>
    </form>
    <section class="card soft"><p class="small">${lt("emergency_any")}</p>
      <div class="callgrid"><a class="btn red" href="tel:112">📞 112</a><a class="btn red" href="tel:108">🚑 108</a></div></section>
    <p class="credit">Created by Raahi</p></div>`;
}

function lockSettingsHTML(){
  const on = !!LOCK.key;
  const opts = [0,1,5,15];
  return `<section class="card form" id="lockCard"><h2>🔐 ${lt("applock")}</h2><p class="mut small">${lt("applock_sub")}</p>
    <p><b>${on ? lt("lock_on") : lt("lock_off")}</b></p>
    ${on ? `
      <p class="lbl">${lt("lock_after")}</p>
      <div class="chips">${opts.map(m => `<button class="chip ${(S.lockAfter ?? 1)===m?"on":""}" data-act="lockAfter" data-v="${m}">${m === 0 ? lt("immediately") : m+" "+lt("min")}</button>`).join("")}</div>
      <div class="row"><button class="btn" data-act="lockNowBtn">🔒 ${lt("lock_now")}</button></div>
      <details><summary>${lt("change")} / ${lt("turn_off")}</summary><div class="form">
        <label>${lt("currentpw")}<input id="lk_cur" type="password" autocomplete="current-password"></label>
        <label>${lt("newpw")}<input id="lk_new" type="password" autocomplete="new-password"></label>
        <label>${lt("confirmpw")}<input id="lk_new2" type="password" autocomplete="new-password"></label>
        <button class="btn" data-act="changePw">${lt("change")}</button>
        <button class="btn danger" data-act="lockOff">${lt("turn_off")}</button></div></details>`
    : `
      <label>${lt("newpw")}<input id="lk_new" type="password" autocomplete="new-password"></label>
      <label>${lt("confirmpw")}<input id="lk_new2" type="password" autocomplete="new-password"></label>
      <p class="small mut">${lt("no_recover")}</p>
      <button class="btn" data-act="lockOn">🔒 ${lt("turn_on")}</button>`}
  </section>`;
}

async function verifyCurrent(pw){
  const box = ls.get(EKEY); if (!box) return false;
  try { const key = await deriveKey(pw, b64d(box.salt)); await crypto.subtle.decrypt({name:"AES-GCM", iv:b64d(box.iv)}, key, b64d(box.ct)); return true; }
  catch(e){ return false; }
}
function newPwOK(){
  const a = $("#lk_new").value, b = $("#lk_new2").value;
  if (a.length < 4) { toast(lt("tooshort")); return null; }
  if (a !== b) { toast(lt("mismatch")); return null; }
  return a;
}

Object.assign(A, {
  async unlock(){
    if (UI.lockUntil && UI.lockUntil > Date.now()) return;
    const inp = $("#lk_pw"), pw = inp.value; if (!pw) return;
    const btn = $("[data-act=unlock]"); btn.disabled = true; btn.textContent = lt("working");
    if (await tryUnlock(pw)) { UI.tries = 0; render(); return; }
    UI.tries = (UI.tries || 0) + 1;
    if (UI.tries >= 5) { UI.lockUntil = Date.now() + 30000; UI.tries = 0; setTimeout(render, 30500); }
    render(); const m = $("#lk_msg"); if (m && !m.textContent) m.textContent = lt("wrong");
    const f = $("#lockForm"); if (f) { f.classList.add("shake"); }
  },
  forgotPw(){
    if (!confirm(lt("forgot_q"))) return;
    if (!confirm(t("reset_q"))) return;
    ls.del(EKEY); ls.del(KEY); S = null; LOCK.key = null; UI.locked = false; render();
  },
  async lockOn(){
    const pw = newPwOK(); if (!pw) return;
    await enableLock(pw); toast(lt("lock_on")); render();
  },
  async changePw(){
    if (!(await verifyCurrent($("#lk_cur").value))) { toast(lt("wrong")); return; }
    const pw = newPwOK(); if (!pw) return;
    await saveChain; await enableLock(pw); toast(t("saved")); render();
  },
  async lockOff(){
    if (!(await verifyCurrent($("#lk_cur").value))) { toast(lt("wrong")); return; }
    await disableLock(); toast(lt("lock_off")); render();
  },
  lockAfter(el){ S.lockAfter = +el.dataset.v; save(); rerender(true); },
  lockNowBtn(){ lockNow(); }
});

// lock again after the app has been in the background
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { UI.hiddenAt = Date.now(); if (LOCK.key) encSave(); return; }
  if (LOCK.key && S && UI.hiddenAt && Date.now() - UI.hiddenAt >= (S.lockAfter ?? 1) * 60000) lockNow();
});
document.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target && ev.target.id === "lk_pw") { ev.preventDefault(); A.unlock(); } });
