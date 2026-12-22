/* Aanchal: core, language, state, helpers, onboarding, Today, Diary. Created by Raahi. */
"use strict";

/* ---------- words ---------- */
const T = {
en:{
  app:"Aanchal", tagline:"Your toddler's day, held together",
  tab_today:"Today", tab_diary:"Diary", tab_health:"Health", tab_grow:"Grow", tab_me:"Me",
  sos:"SOS", gm:"Good morning", ga:"Good afternoon", ge:"Good evening", gn:"Rest well",
  yr:"yr", yrs:"yrs", mo:"mo", days:"days", is:"is",
  food:"Food", sleep:"Sleep", potty:"Potty", med:"Medicine", mood:"Mood", note:"Note", temp:"Temperature", screen:"Screen", visit:"Doctor visit",
  quick:"Quick log", today_so_far:"Today so far", meals:"meals", slept:"slept", last_potty:"last potty", none_yet:"Nothing logged yet today.",
  share_update:"Share today's update", morning_list:"Morning checklist", bedtime:"Bedtime routine", evening20:"Evening 20",
  energy_q:"How much energy do you have?", e1:"Tired", e2:"Okay", e3:"Energetic", another:"Show another", done_it:"We did it",
  did_today:"Done today", minutes:"min", needs_attention:"Needs attention",
  vax_overdue:"vaccine overdue", vax_soon:"vaccine due soon", see:"See",
  save:"Save", cancel:"Cancel", del:"Delete", edit:"Edit", add:"Add", close:"Close", back:"Back", yes:"Yes", no:"No", next:"Next", start:"Start",
  ate:"How much did they eat?", all:"All", half:"Half", little:"A little", nothing:"None", what_eaten:"What was it? (optional)",
  fell_asleep:"Fell asleep now", woke_up:"Woke up now", sleeping_since:"Sleeping since", add_past_sleep:"Or add a past nap",
  from:"From", to:"To", wee:"Wee", poo:"Poo", both:"Both", dry:"Dry nappy",
  m1:"Happy", m2:"Okay", m3:"Fussy", m4:"Upset", write_note:"Write a note", speak:"Speak",
  by:"by", at:"at", time:"Time", date:"Date", today:"Today", yesterday:"Yesterday",
  diary:"Diary", add_entry:"Add entry", share_day:"Share this day", import_link:"Paste an update link",
  import_ph:"Paste the link someone sent you", import_btn:"Add to diary",
  imported:"entries added", nothing_new:"Nothing new to add",
  health:"Health", vaccines:"Vaccines", medicines:"Medicines", sickday:"Sick day", growth:"Growth", summary:"Health summary",
  grow:"Grow", milestones:"Milestones", play:"Play", foodtab:"Food", sleeptab:"Sleep", behaviour:"Behaviour", screens:"Screens", guides:"Guides",
  me:"Me", for_you:"For you", checkin:"Weekly check-in", resets:"Five-minute resets", moments:"Little moments", tasks:"Family to-do",
  fairshare:"Who did what (7 days)", rights:"Your rights at work", templates:"Ready messages", childcare:"Childcare toolkit",
  family:"Family and caregivers", children:"Children", settings:"Settings", backup:"Backup", about:"About",
  language:"Language", theme:"Theme", auto:"Auto", light:"Light", dark:"Dark",
  welcome:"Welcome to Aanchal", welcome_sub:"A calm helper for busy mothers of little ones. Everything stays on this phone.",
  your_name:"Your name", child_name:"Child's name", dob:"Date of birth", boy:"Boy", girl:"Girl", skip_sex:"Prefer not to say",
  who_helps:"Who looks after them while you work?", daycare:"Daycare", nanny:"Nanny", grandparent:"Nani / Dadi", partner:"Papa", wfh:"Me (work from home)",
  vax_plan:"Vaccines are given at", private_iap:"Private doctor (IAP)", govt_uip:"Government centre (UIP)",
  diet_q:"Food at home", veg:"Veg", egg:"Egg", nonveg:"Non-veg", jain:"Jain",
  uptodate:"All vaccines due before today have been given", lets_go:"Let's begin",
  need_name_dob:"Please add the child's name and date of birth.",
  overdue:"Overdue", due_soon:"Due soon", upcoming:"Upcoming", given:"Given", mark_given:"Mark given", undo:"Undo",
  add_cal:"Add to calendar", plan:"Schedule", vax_note:"Timings follow IAP-ACVIP 2023 or the government UIP. Your doctor may advise differently, so tap any due date to change it.",
  change_due:"Change due date",
  med_add:"Add a medicine", med_name:"Medicine name", med_dose:"Dose as prescribed (e.g. 5 ml)", med_gap:"Minimum hours between doses", med_note:"Notes from doctor",
  give_now:"Give now", last_given:"Last given", ago:"ago", never:"Not given yet", too_soon:"Too soon?",
  too_soon_msg:"The last dose was given {t} ago by {who}. Your note says at least {h} hours between doses. Give anyway?",
  med_safe:"This log only records what the doctor prescribed. It does not calculate doses.",
  stop_med:"Stop", active:"Active", stopped:"Stopped",
  temp_log:"Temperature log", temp_add:"Add temperature", fever:"Fever",
  tick_any:"Tick anything you see right now", call112:"Call 112", call108:"Call 108 (ambulance)", call_doc:"Call doctor",
  backup_care:"Who can stay home?", msg_manager:"Message to manager",
  w:"Weight (kg)", h:"Height (cm)", hc:"Head (cm)", add_growth:"Add measurement", growth_note:"Your doctor plots these on WHO growth charts. This shows the trend.",
  print_sum:"Print or save as PDF",
  age_now:"Right now", next_up:"Coming next", earlier:"Earlier ages", redflags:"Talk to your doctor if you notice",
  autism_due:"Ask your doctor about autism screening at this age. IAP advises it for every child at 18 and 24 to 30 months.",
  ms_note:"Milestones are things most children (3 in 4) can do by this age. Missing one means watch and ask, not panic.",
  week_plan:"This week's meals", new_plan:"Make a new plan", grocery:"Grocery list", food_rules:"Food basics", choking:"Choking safety", tiffin:"Tiffin ideas",
  b:"Breakfast", l:"Lunch", k:"Snack", d:"Dinner", iron:"Iron-rich", swap:"Swap",
  sleep_24:"Sleep in the last 24 hours", sleep_need:"Needs", hrs:"hrs", last7:"Last 7 days",
  screen_today:"Screen time today", screen_rule:"What experts advise", need20:"Need 20 minutes for a call?",
  checkin_q1:"How has your sleep been this week?", checkin_q2:"How have you been feeling?", checkin_q3:"One thing that went okay",
  checkin_low:"It sounds like a heavy few weeks. You don't have to carry it alone. Talk to someone you trust, or call Tele-MANAS on 14416 (free, 24x7, many languages).",
  add_moment:"Add a moment", moment_ph:"First word, first steps, a funny thing they said...",
  task_ph:"e.g. Pay daycare fee", assign:"Who", due:"Due", repeat_monthly:"Repeats monthly",
  invite:"Invite a caregiver", invite_sub:"They get a simple screen with big buttons on their own phone and can send you updates on WhatsApp.",
  member_name:"Name", role:"Role", add_member:"Add person", send_invite:"Send invite on WhatsApp", this_phone:"This phone belongs to",
  care_mode:"Caregiver mode", care_mode_sub:"Big buttons for Nani, Dadi or the nanny on this phone.", care_on:"Turn on", pin:"PIN to exit (4 digits, optional)",
  care_hello:"Namaste", care_instr:"Instructions", care_send:"Send update to", exit:"Exit",
  wrong_pin:"Wrong PIN", enter_pin:"Enter PIN to exit",
  join_title:"You're invited", join_sub:"{mom} wants to share {kid}'s day with you. Tap below to start. Your updates go to her on WhatsApp.",
  export:"Download backup", importf:"Restore from backup", restored:"Restored", reset_all:"Delete all data", reset_q:"Delete everything on this phone? This cannot be undone.",
  add_child:"Add a child", saved:"Saved", copied:"Copied", shared:"Shared",
  emerg_title:"Emergency", medcard:"Medical card", share_card:"Share card", blood:"Blood group", allergy:"Allergies", doctor:"Doctor", doc_phone:"Doctor's phone", weight:"Weight",
  your_phone:"Your phone",
  credit:"Created by Raahi", privacy:"Everything stays on this phone. Nothing is sent to any server. Share links go only where you send them.",
  disclaimer:"Aanchal gives general information, not a diagnosis. Always follow your child's doctor.",
  goodenough:"A note for you", sources:"Source",
  more_kids:"Switch child", none:"None",
  helped:"Helped", hindi:"हिंदी", english:"English",
  instr_add:"Add an instruction for caregivers", instr_ph:"e.g. No biscuits. Nap by 1 pm.",
  call:"Call"
},
hi:{
  app:"आँचल", tagline:"नन्हे के दिन की पूरी ख़बर, एक जगह",
  tab_today:"आज", tab_diary:"डायरी", tab_health:"सेहत", tab_grow:"बढ़ना", tab_me:"मैं",
  sos:"SOS", gm:"सुप्रभात", ga:"नमस्ते", ge:"शुभ संध्या", gn:"आराम कीजिए",
  yr:"साल", yrs:"साल", mo:"महीने", days:"दिन", is:"",
  food:"खाना", sleep:"नींद", potty:"पॉटी", med:"दवा", mood:"मूड", note:"नोट", temp:"तापमान", screen:"स्क्रीन", visit:"डॉक्टर विज़िट",
  quick:"झटपट दर्ज करें", today_so_far:"आज अब तक", meals:"बार खाना", slept:"नींद", last_potty:"आख़िरी पॉटी", none_yet:"आज अभी कुछ दर्ज नहीं हुआ।",
  share_update:"आज का हाल भेजें", morning_list:"सुबह की तैयारी", bedtime:"सोने की दिनचर्या", evening20:"शाम के 20 मिनट",
  energy_q:"आपमें आज कितनी ताक़त बची है?", e1:"थकी हूँ", e2:"ठीक हूँ", e3:"जोश में हूँ", another:"कोई और दिखाओ", done_it:"हमने किया",
  did_today:"आज किया", minutes:"मिनट", needs_attention:"ध्यान दें",
  vax_overdue:"टीका बाक़ी", vax_soon:"टीका जल्द", see:"देखें",
  save:"सहेजें", cancel:"रद्द करें", del:"हटाएँ", edit:"बदलें", add:"जोड़ें", close:"बंद करें", back:"वापस", yes:"हाँ", no:"नहीं", next:"आगे", start:"शुरू करें",
  ate:"कितना खाया?", all:"सारा", half:"आधा", little:"थोड़ा", nothing:"कुछ नहीं", what_eaten:"क्या खाया? (ज़रूरी नहीं)",
  fell_asleep:"अभी सो गया/गई", woke_up:"अभी उठा/उठी", sleeping_since:"सो रहा/रही है, कब से:", add_past_sleep:"या पहले की नींद जोड़ें",
  from:"से", to:"तक", wee:"सू-सू", poo:"पॉटी", both:"दोनों", dry:"सूखा डायपर",
  m1:"ख़ुश", m2:"ठीक", m3:"चिड़चिड़ा", m4:"परेशान", write_note:"नोट लिखें", speak:"बोलें",
  by:"द्वारा", at:"समय", time:"समय", date:"तारीख़", today:"आज", yesterday:"कल",
  diary:"डायरी", add_entry:"नया दर्ज करें", share_day:"ये दिन भेजें", import_link:"अपडेट वाला लिंक चिपकाएँ",
  import_ph:"किसी का भेजा लिंक यहाँ चिपकाएँ", import_btn:"डायरी में जोड़ें",
  imported:"चीज़ें जुड़ गईं", nothing_new:"जोड़ने को कुछ नया नहीं",
  health:"सेहत", vaccines:"टीके", medicines:"दवाएँ", sickday:"बीमारी का दिन", growth:"बढ़त", summary:"सेहत का सार",
  grow:"बढ़ना", milestones:"पड़ाव", play:"खेल", foodtab:"खाना", sleeptab:"नींद", behaviour:"व्यवहार", screens:"स्क्रीन", guides:"जानकारी",
  me:"मैं", for_you:"आपके लिए", checkin:"हफ़्ते का हाल", resets:"पाँच मिनट की राहत", moments:"छोटे-छोटे पल", tasks:"घर के काम",
  fairshare:"किसने क्या किया (7 दिन)", rights:"काम पर आपके अधिकार", templates:"तैयार संदेश", childcare:"बच्चे की देखभाल का इंतज़ाम",
  family:"परिवार और देखभाल करने वाले", children:"बच्चे", settings:"सेटिंग", backup:"बैकअप", about:"ऐप के बारे में",
  language:"भाषा", theme:"रंग", auto:"अपने आप", light:"उजला", dark:"गहरा",
  welcome:"आँचल में आपका स्वागत है", welcome_sub:"व्यस्त माँओं के लिए एक शांत साथी। सब कुछ इसी फ़ोन में रहता है।",
  your_name:"आपका नाम", child_name:"बच्चे का नाम", dob:"जन्म तिथि", boy:"लड़का", girl:"लड़की", skip_sex:"नहीं बताना",
  who_helps:"आपके काम के समय बच्चे को कौन संभालता है?", daycare:"डे-केयर", nanny:"नैनी", grandparent:"नानी / दादी", partner:"पापा", wfh:"मैं (घर से काम)",
  vax_plan:"टीके कहाँ लगते हैं", private_iap:"प्राइवेट डॉक्टर (IAP)", govt_uip:"सरकारी केंद्र (UIP)",
  diet_q:"घर का खाना", veg:"शाकाहारी", egg:"अंडा", nonveg:"मांसाहारी", jain:"जैन",
  uptodate:"आज से पहले के सभी टीके लग चुके हैं", lets_go:"शुरू करें",
  need_name_dob:"कृपया बच्चे का नाम और जन्म तिथि डालें।",
  overdue:"बाक़ी", due_soon:"जल्द", upcoming:"आगे", given:"लग गया", mark_given:"लग गया", undo:"वापस",
  add_cal:"कैलेंडर में जोड़ें", plan:"टीका सूची", vax_note:"समय IAP-ACVIP 2023 या सरकारी UIP के अनुसार है। आपके डॉक्टर अलग सलाह दे सकते हैं, इसलिए तारीख़ पर दबाकर बदल सकते हैं।",
  change_due:"तारीख़ बदलें",
  med_add:"दवा जोड़ें", med_name:"दवा का नाम", med_dose:"डॉक्टर की बताई ख़ुराक (जैसे 5 ml)", med_gap:"दो ख़ुराकों के बीच कम से कम घंटे", med_note:"डॉक्टर की बातें",
  give_now:"अभी दी", last_given:"आख़िरी बार", ago:"पहले", never:"अभी नहीं दी", too_soon:"बहुत जल्दी?",
  too_soon_msg:"पिछली ख़ुराक {t} पहले {who} ने दी थी। आपके नोट के अनुसार दो ख़ुराकों के बीच कम से कम {h} घंटे होने चाहिए। फिर भी दें?",
  med_safe:"ये सिर्फ़ डॉक्टर की लिखी दवा का रिकॉर्ड है। ये ख़ुराक नहीं निकालता।",
  stop_med:"बंद करें", active:"चालू", stopped:"बंद",
  temp_log:"तापमान रिकॉर्ड", temp_add:"तापमान जोड़ें", fever:"बुख़ार",
  tick_any:"अभी जो दिख रहा है उस पर निशान लगाएँ", call112:"112 पर कॉल", call108:"108 पर कॉल (एम्बुलेंस)", call_doc:"डॉक्टर को कॉल",
  backup_care:"घर पर कौन रुक सकता है?", msg_manager:"मैनेजर को संदेश",
  w:"वज़न (kg)", h:"लंबाई (cm)", hc:"सिर (cm)", add_growth:"नाप जोड़ें", growth_note:"डॉक्टर इन्हें WHO चार्ट पर देखते हैं। यहाँ सिर्फ़ रुझान दिखता है।",
  print_sum:"प्रिंट करें या PDF सहेजें",
  age_now:"इस उम्र में", next_up:"आगे आने वाले", earlier:"पिछली उम्र", redflags:"ये दिखे तो डॉक्टर से बात करें",
  autism_due:"इस उम्र में डॉक्टर से ऑटिज़्म जाँच के बारे में पूछें। IAP हर बच्चे के लिए 18 और 24 से 30 महीने पर इसकी सलाह देता है।",
  ms_note:"पड़ाव वो हैं जो ज़्यादातर बच्चे (चार में से तीन) इस उम्र तक कर लेते हैं। कोई छूटे तो नज़र रखें और पूछें, घबराएँ नहीं।",
  week_plan:"इस हफ़्ते का खाना", new_plan:"नई योजना बनाएँ", grocery:"सामान की सूची", food_rules:"खाने की बुनियादी बातें", choking:"गले में अटकने से बचाव", tiffin:"टिफ़िन के लिए",
  b:"नाश्ता", l:"दोपहर", k:"बीच का नाश्ता", d:"रात", iron:"आयरन भरपूर", swap:"बदलें",
  sleep_24:"पिछले 24 घंटे की नींद", sleep_need:"ज़रूरत", hrs:"घंटे", last7:"पिछले 7 दिन",
  screen_today:"आज का स्क्रीन समय", screen_rule:"विशेषज्ञ क्या कहते हैं", need20:"कॉल के लिए 20 मिनट चाहिए?",
  checkin_q1:"इस हफ़्ते आपकी नींद कैसी रही?", checkin_q2:"आप कैसा महसूस कर रही हैं?", checkin_q3:"एक बात जो ठीक रही",
  checkin_low:"लगता है पिछले कुछ हफ़्ते भारी रहे हैं। आपको ये अकेले नहीं उठाना है। किसी भरोसेमंद से बात करें, या टेली-मानस 14416 पर कॉल करें (मुफ़्त, 24 घंटे, कई भाषाओं में)।",
  add_moment:"पल जोड़ें", moment_ph:"पहला शब्द, पहला क़दम, कोई मज़ेदार बात...",
  task_ph:"जैसे डे-केयर की फ़ीस भरनी है", assign:"कौन", due:"कब तक", repeat_monthly:"हर महीने",
  invite:"देखभाल करने वाले को जोड़ें", invite_sub:"उनके फ़ोन पर बड़े बटन वाली आसान स्क्रीन खुलेगी और वो WhatsApp पर आपको अपडेट भेज सकेंगे।",
  member_name:"नाम", role:"रिश्ता", add_member:"व्यक्ति जोड़ें", send_invite:"WhatsApp पर न्योता भेजें", this_phone:"ये फ़ोन किसका है",
  care_mode:"केयरगिवर मोड", care_mode_sub:"इसी फ़ोन पर नानी, दादी या नैनी के लिए बड़े बटन।", care_on:"चालू करें", pin:"बाहर निकलने का PIN (4 अंक, ज़रूरी नहीं)",
  care_hello:"नमस्ते", care_instr:"ज़रूरी बातें", care_send:"अपडेट भेजें:", exit:"बाहर",
  wrong_pin:"गलत PIN", enter_pin:"बाहर निकलने के लिए PIN डालें",
  join_title:"आपको बुलाया गया है", join_sub:"{mom} चाहती हैं कि आप {kid} के दिन की बातें उनसे बाँटें। शुरू करने के लिए नीचे दबाएँ। आपके अपडेट WhatsApp पर उन्हें जाएँगे।",
  export:"बैकअप डाउनलोड करें", importf:"बैकअप से वापस लाएँ", restored:"वापस आ गया", reset_all:"सारा डेटा हटाएँ", reset_q:"इस फ़ोन से सब कुछ हटा दें? ये वापस नहीं होगा।",
  add_child:"बच्चा जोड़ें", saved:"सहेज लिया", copied:"कॉपी हो गया", shared:"भेज दिया",
  emerg_title:"इमरजेंसी", medcard:"मेडिकल कार्ड", share_card:"कार्ड भेजें", blood:"ब्लड ग्रुप", allergy:"एलर्जी", doctor:"डॉक्टर", doc_phone:"डॉक्टर का फ़ोन", weight:"वज़न",
  your_phone:"आपका फ़ोन",
  credit:"राही द्वारा बनाया गया", privacy:"सब कुछ इसी फ़ोन में रहता है। किसी सर्वर पर कुछ नहीं जाता। लिंक सिर्फ़ उसी को जाते हैं जिसे आप भेजें।",
  disclaimer:"आँचल सामान्य जानकारी देता है, बीमारी की जाँच नहीं। हमेशा बच्चे के डॉक्टर की बात मानें।",
  goodenough:"आपके लिए एक बात", sources:"स्रोत",
  more_kids:"बच्चा बदलें", none:"कोई नहीं",
  helped:"मदद की", hindi:"हिंदी", english:"English",
  instr_add:"देखभाल करने वालों के लिए निर्देश जोड़ें", instr_ph:"जैसे बिस्किट नहीं। 1 बजे तक सुला दें।",
  call:"कॉल"
}};

/* ---------- state ---------- */
const KEY = "aanchal-v1";
const ls = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ toast("Storage full"); return false; } },
  del(k){ try { localStorage.removeItem(k); } catch(e){} }
};
const EKEY = "aanchal-lock";
const LOCK = { key:null, salt:null };
let S = ls.get(KEY);
const UI = { tab:"today", sub:{health:"vax", grow:"ages", me:"home"}, day:null, energy:2, playSkip:0 };
if (ls.get(EKEY)) { S = null; UI.locked = true; }
function save(){ if (LOCK.key) encSave(); else ls.set(KEY, S); }

/* ---------- helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const lang = () => (S && S.lang) || UI.lang || "en";
function t(k){ const L = T[lang()]; return (L && L[k] != null) ? L[k] : (T.en[k] != null ? T.en[k] : k); }
function kidSex(){ const k = kid(); return k ? k.sex : ""; }
// resolve Hindi word pairs like करता/करती using the child's sex
function g(s){
  if (lang() !== "hi") return s;
  const sex = kidSex();
  return String(s).replace(/([\u0900-\u097F]+)\/([\u0900-\u097F]+)/g, (m,a,b) => sex === "boy" ? a : sex === "girl" ? b : m);
}
function L(o){ if (o == null) return ""; if (typeof o === "string") return o; return g(o[lang()] || o.en || ""); }
function fmt(s, o){ return String(s).replace(/\{(\w+)\}/g, (m,k) => o[k] ?? m); }
const pad = n => String(n).padStart(2,"0");
function iso(d){ d = new Date(d); return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
const todayISO = () => iso(new Date());
function parseISO(s){ const [y,m,d] = s.split("-").map(Number); return new Date(y, m-1, d); }
function addDays(s, n){ const d = parseISO(s); d.setDate(d.getDate()+n); return iso(d); }
function daysBetween(a, b){ return Math.round((parseISO(b) - parseISO(a)) / 864e5); }
function hm(ts){ const d = new Date(ts); return pad(d.getHours())+":"+pad(d.getMinutes()); }
function niceDate(s){
  if (s === todayISO()) return t("today");
  if (s === addDays(todayISO(), -1)) return t("yesterday");
  return parseISO(s).toLocaleDateString(lang() === "hi" ? "hi-IN" : "en-IN", {day:"numeric", month:"short", year:"numeric"});
}
function dur(ms){
  const m = Math.max(0, Math.round(ms/60000)); const h = Math.floor(m/60), r = m % 60;
  if (lang() === "hi") return (h ? h+" घंटे " : "") + r + " मिनट";
  return (h ? h+"h " : "") + r + "m";
}
function ageMonths(dob, on){
  const a = parseISO(dob), b = on ? parseISO(on) : new Date();
  let m = (b.getFullYear()-a.getFullYear())*12 + (b.getMonth()-a.getMonth());
  if (b.getDate() < a.getDate()) m--;
  return Math.max(0, m);
}
function ageText(dob){
  const m = ageMonths(dob); const y = Math.floor(m/12), r = m % 12;
  if (lang() === "hi") return (y ? y+" साल " : "") + (r || !y ? r+" महीने" : "");
  return (y ? y+" "+(y>1?t("yrs"):t("yr"))+" " : "") + (r || !y ? r+" "+t("mo") : "");
}
function kid(){ if (!S || !S.kids) return null; return S.kids.find(k => k.id === S.kid) || S.kids[0]; }
function member(id){ return (S.members || []).find(m => m.id === id); }
function memberName(id){ const m = member(id); return m ? m.name : "?"; }
function toast(msg){
  const el = $("#toast"); if (!el) return;
  el.textContent = msg; el.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("on"), 2200);
}
function kidLog(dayISO){
  const k = kid(); if (!k) return [];
  return S.log.filter(e => e.kid === k.id && (!dayISO || iso(e.ts) === dayISO)).sort((a,b) => a.ts - b.ts);
}
function addLog(e){
  e.id = e.id || uid(); e.kid = e.kid || kid().id; e.ts = e.ts || Date.now(); e.by = e.by || S.me;
  S.log.push(e); save(); return e;
}
function pick(arr, seed){ return arr[Math.abs(seed) % arr.length]; }
function daySeed(){ const d = new Date(); return d.getFullYear()*400 + d.getMonth()*31 + d.getDate(); }

// unicode-safe base64 for share links
function enc(obj){
  const s = unescape(encodeURIComponent(JSON.stringify(obj)));
  return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function dec(str){
  str = str.replace(/-/g,"+").replace(/_/g,"/"); while (str.length % 4) str += "=";
  return JSON.parse(decodeURIComponent(escape(atob(str))));
}
function baseURL(){ return location.origin + location.pathname.replace(/index\.html$/,""); }
async function shareText(text){
  if (navigator.share) { try { await navigator.share({text}); return; } catch(e){ if (e && e.name === "AbortError") return; } }
  location.href = "https://wa.me/?text=" + encodeURIComponent(text);
}
async function copyText(text){
  try { await navigator.clipboard.writeText(text); toast(t("copied")); } catch(e){ prompt("", text); }
}
function download(name, text, type){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], {type: type || "application/octet-stream"}));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
const KIND_ICON = {food:"🍲", sleep:"😴", potty:"🧷", med:"💊", mood:"😊", note:"📝", temp:"🌡️", screen:"📺", visit:"🩺"};
const MOOD_ICON = {1:"😊", 2:"🙂", 3:"😣", 4:"😢"};

/* ---------- speech to text ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function micBtn(target){ return SR ? `<button type="button" class="mic" data-act="mic" data-t="${target}" aria-label="${t("speak")}">🎙️</button>` : ""; }
function startMic(btn){
  const el = document.getElementById(btn.dataset.t); if (!el || !SR) return;
  const r = new SR(); r.lang = lang() === "hi" ? "hi-IN" : "en-IN"; r.interimResults = false;
  btn.classList.add("rec");
  r.onresult = ev => { el.value = (el.value ? el.value + " " : "") + ev.results[0][0].transcript; };
  r.onend = () => btn.classList.remove("rec");
  r.onerror = () => btn.classList.remove("rec");
  try { r.start(); } catch(e){ btn.classList.remove("rec"); }
}

/* ---------- sheet (bottom drawer) ---------- */
function sheet(html, cls){
  const s = $("#sheet"); $("#sheetBody").innerHTML = html;
  s.className = "sheet on " + (cls || ""); document.body.classList.add("noscroll");
  const f = $("#sheetBody input, #sheetBody textarea, #sheetBody button"); if (f && !f.matches("[data-act=close]")) setTimeout(() => {}, 0);
}
function closeSheet(){ $("#sheet").className = "sheet"; document.body.classList.remove("noscroll"); }

/* ---------- header ---------- */
function headerHTML(){
  const k = kid();
  const kids = S.kids.length > 1;
  return `<div class="hd">
    <div class="brandrow"><span class="logo" aria-hidden="true">${LOGO}</span>
      <div><h1 class="brand">${t("app")}</h1>
      ${k ? `<button class="kidpill" data-act="${kids ? "switchKid" : "go"}" data-tab="me" data-sub="kids">${k.sex === "girl" ? "👧" : k.sex === "boy" ? "👦" : "🧒"} ${esc(k.name)} · ${ageText(k.dob)}${kids ? " ▾" : ""}</button>` : ""}
      </div></div>
    <div class="hdbtns">${LOCK.key ? `<button class="lockbtn" data-act="lockNowBtn" aria-label="Lock">🔒</button>` : ""}<button class="sos" data-act="sos" aria-label="${t("emerg_title")}">${t("sos")}</button></div>
  </div>`;
}
const LOGO = `<svg viewBox="0 0 64 64" width="40" height="40"><circle cx="32" cy="32" r="31" fill="#fde3ea"/><path d="M14 52c2-14 9-22 18-22s16 8 18 22" fill="#e46a8a"/><circle cx="30" cy="20" r="9" fill="#e46a8a"/><path d="M22 44c4-6 10-8 16-6 4 1.5 6 4 6 7-6 3-15 3-22-1z" fill="#ffd9c7"/><circle cx="40" cy="36" r="5.5" fill="#ffd9c7"/><path d="M36 33.5c2-2 6-2 8 0" stroke="#8a5a44" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`;

/* ---------- onboarding ---------- */
function onboardHTML(){
  const l = UI.lang || "en";
  const helps = [["daycare","🏫"],["nanny","👩"],["grandparent","👵"],["partner","👨"],["wfh","💻"]];
  return `<div class="onb">
    <div class="langsw"><button class="chip ${l==="en"?"on":""}" data-act="obLang" data-l="en">English</button><button class="chip ${l==="hi"?"on":""}" data-act="obLang" data-l="hi">हिंदी</button></div>
    <div class="onbhero">${LOGO.replace('width="40" height="40"','width="96" height="96"')}
      <h1>${t("welcome")}</h1><p>${t("welcome_sub")}</p></div>
    <form id="obForm" class="card form" onsubmit="return false">
      <label>${t("your_name")}<input id="ob_mom" autocomplete="given-name" placeholder="Priya"></label>
      <label>${t("child_name")}<input id="ob_kid" placeholder="Aarav"></label>
      <label>${t("dob")}<input id="ob_dob" type="date" max="${todayISO()}"></label>
      <div class="chips" role="radiogroup">
        <button type="button" class="chip" data-act="obPick" data-g="sex" data-v="boy">👦 ${t("boy")}</button>
        <button type="button" class="chip" data-act="obPick" data-g="sex" data-v="girl">👧 ${t("girl")}</button>
        <button type="button" class="chip on" data-act="obPick" data-g="sex" data-v="">${t("skip_sex")}</button>
      </div>
      <p class="lbl">${t("who_helps")}</p>
      <div class="chips">${helps.map(([k,i]) => `<button type="button" class="chip" data-act="obToggle" data-v="${k}">${i} ${t(k)}</button>`).join("")}</div>
      <p class="lbl">${t("vax_plan")}</p>
      <div class="chips">
        <button type="button" class="chip on" data-act="obPick" data-g="plan" data-v="iap">${t("private_iap")}</button>
        <button type="button" class="chip" data-act="obPick" data-g="plan" data-v="uip">${t("govt_uip")}</button>
      </div>
      <p class="lbl">${t("diet_q")}</p>
      <div class="chips">
        ${["v","e","n","j"].map((d,i) => `<button type="button" class="chip ${i===0?"on":""}" data-act="obPick" data-g="diet" data-v="${d}">${t(["veg","egg","nonveg","jain"][i])}</button>`).join("")}
      </div>
      <label class="check"><input type="checkbox" id="ob_upto" checked> ${t("uptodate")}</label>
      <button class="btn big" data-act="obDone">${t("lets_go")} 💗</button>
      <p class="small mut">${t("privacy")}</p>
    </form>
    <p class="credit">${t("credit")}</p>
  </div>`;
}
const OB = { sex:"", plan:"iap", diet:"v", helps:new Set() };
function obDone(){
  const mom = $("#ob_mom").value.trim(), name = $("#ob_kid").value.trim(), dob = $("#ob_dob").value;
  if (!name || !dob) { toast(t("need_name_dob")); return; }
  const meId = uid();
  const members = [{id:meId, name: mom || (UI.lang === "hi" ? "मम्मी" : "Mummy"), role:"mother"}];
  const roleName = {daycare:t("daycare"), nanny:t("nanny"), grandparent:t("grandparent"), partner:t("partner")};
  OB.helps.forEach(h => { if (h !== "wfh") members.push({id:uid(), name: roleName[h], role:h}); });
  const k = {id:uid(), name, dob, sex:OB.sex, plan:OB.plan, vax:{}, due:{}, ms:{}, growth:[], moments:[], meds:[], instr:[]};
  if ($("#ob_upto").checked) {
    VAX[k.plan].forEach(v => { if (addDays(dob, v.d) < todayISO()) k.vax[v.k] = {g:"yes"}; });
  }
  S = { v:1, lang: UI.lang || "en", theme:"auto", mom:{name:mom}, kids:[k], kid:k.id, members, me:meId,
        log:[], tasks:[], checkins:[], done20:{}, morning: MORNING_DEFAULT.map(x => ({id:uid(), text:L(x)})), mDone:{},
        bed: BEDTIME_DEFAULT.map(x => ({id:uid(), text:L(x)})), bDone:{}, checks:{}, diet:OB.diet, meal:null, care:{on:false, pin:""}, screenLog:{} };
  save(); render();
}

/* ---------- TODAY ---------- */
function partOfDay(){ const h = new Date().getHours(); return h < 5 ? "n" : h < 12 ? "m" : h < 17 ? "a" : h < 22 ? "e" : "n"; }
function quickRow(){
  const ks = ["food","sleep","potty","med","mood","note"];
  return `<div class="quick">${ks.map(k => `<button class="qb q-${k}" data-act="log" data-k="${k}"><span>${KIND_ICON[k]}</span>${t(k)}</button>`).join("")}</div>`;
}
function openSleep(){ const k = kid(); return S.log.filter(e => e.kid === k.id && e.k === "sleep" && !e.end).sort((a,b)=>b.ts-a.ts)[0]; }
function sleepIn(e, from, to){ const s = Math.max(e.ts, from), en = Math.min(e.end || Date.now(), to); return Math.max(0, en - s); }
function daySummary(day){
  const items = kidLog(day);
  const start = parseISO(day).getTime(), end = start + 864e5;
  const meals = items.filter(e => e.k === "food").length;
  const sl = S.log.filter(e => e.kid === kid().id && e.k === "sleep").reduce((a,e) => a + sleepIn(e, start, end), 0);
  const pot = items.filter(e => e.k === "potty").pop();
  const mood = items.filter(e => e.k === "mood").pop();
  return {items, meals, sl, pot, mood};
}
function summaryText(day){
  const k = kid(), s = daySummary(day), lines = [];
  lines.push(`${k.name} · ${niceDate(day)}`);
  s.items.forEach(e => lines.push(`${hm(e.ts)} ${KIND_ICON[e.k]} ${t(e.k)}: ${entryText(e)}${e.by ? " ("+memberName(e.by)+")" : ""}`));
  return lines.join("\n");
}
function alertsHTML(){
  const k = kid(), out = [];
  const st = vaxStatus(k);
  const od = st.filter(v => v.s === "over"), soon = st.filter(v => v.s === "soon");
  if (od.length) out.push(`<button class="alert red" data-act="go" data-tab="health" data-sub="vax">💉 ${od.length} ${t("vax_overdue")}: ${esc(od.slice(0,2).map(v=>v.n).join(", "))}${od.length>2?"…":""}</button>`);
  if (soon.length) out.push(`<button class="alert amber" data-act="go" data-tab="health" data-sub="vax">💉 ${t("vax_soon")}: ${esc(soon[0].n)} · ${niceDate(soon[0].due)}</button>`);
  const due = S.tasks.filter(x => !x.done && x.due && x.due <= todayISO());
  due.forEach(x => out.push(`<button class="alert" data-act="go" data-tab="me" data-sub="tasks">📌 ${esc(x.text)}${x.who ? " · "+esc(memberName(x.who)) : ""}</button>`));
  const lastCk = S.checkins.length ? S.checkins[S.checkins.length-1].d : null;
  if (!lastCk || daysBetween(lastCk, todayISO()) >= 7) out.push(`<button class="alert soft" data-act="checkin">💗 ${t("checkin")}</button>`);
  return out.length ? `<section class="stack">${out.join("")}</section>` : "";
}
function checklistCard(title, listKey, doneKey){
  const day = todayISO(); S[doneKey][day] = S[doneKey][day] || {};
  const done = S[doneKey][day];
  const n = S[listKey].filter(x => done[x.id]).length;
  return `<section class="card">
    <div class="ch"><h2>${title}</h2><span class="pill">${n}/${S[listKey].length}</span></div>
    <ul class="ticks">${S[listKey].map(x => `<li><label class="${done[x.id]?"done":""}"><input type="checkbox" data-act="tick" data-l="${doneKey}" data-id="${x.id}" ${done[x.id]?"checked":""}> ${esc(x.text)}</label></li>`).join("")}</ul>
    <button class="link" data-act="editList" data-l="${listKey}">${t("edit")}</button>
  </section>`;
}
function playFor(energy){
  const m = ageMonths(kid().dob);
  let list = PLAY.filter(p => m >= p.a[0] && m <= p.a[1] && p.e <= energy);
  if (!list.length) list = PLAY.filter(p => p.e <= energy);
  return list;
}
function playCard(p, compact){
  const doneToday = (S.done20[todayISO()] || []).includes(p.id);
  return `<article class="play ${compact?"compact":""}">
    <div class="pi">${p.i}</div>
    <div><h3>${L(p.t)} <span class="mut small">· ${p.m} ${t("minutes")}</span></h3>
    <p>${L(p.s)}</p>${p.tip ? `<p class="tip">💬 ${L(p.tip)}</p>` : ""}
    <div class="row"><button class="btn ${doneToday?"ghost":""}" data-act="did20" data-id="${p.id}">${doneToday ? "✓ "+t("did_today") : t("done_it")}</button>
    ${compact ? `<button class="btn ghost" data-act="another">${t("another")}</button>` : ""}</div></div>
  </article>`;
}
function eveningCard(){
  const list = playFor(UI.energy);
  const p = list[(daySeed() + UI.playSkip) % list.length];
  return `<section class="card warm">
    <div class="ch"><h2>🌇 ${t("evening20")}</h2></div>
    <p class="mut">${t("energy_q")}</p>
    <div class="chips">${[1,2,3].map(e => `<button class="chip ${UI.energy===e?"on":""}" data-act="energy" data-e="${e}">${["😴","🙂","⚡"][e-1]} ${t("e"+e)}</button>`).join("")}</div>
    ${playCard(p, true)}
  </section>`;
}
function todayHTML(){
  const k = kid(), pod = partOfDay();
  const greet = {m:t("gm"), a:t("ga"), e:t("ge"), n:t("gn")}[pod];
  const s = daySummary(todayISO());
  const os = openSleep();
  const ge = pick(GOODENOUGH, daySeed());
  return `
  <section class="hello"><h2>${greet}${S.mom.name ? ", "+esc(S.mom.name) : ""} 🌸</h2>
    <p>${esc(k.name)} ${lang()==="hi" ? "की उम्र" : t("is")} ${ageText(k.dob)}${lang()==="hi" ? " है" : ""}</p></section>
  ${alertsHTML()}
  ${os ? `<button class="alert sleep" data-act="wake">😴 ${t("sleeping_since")} ${hm(os.ts)} · ${t("woke_up")}</button>` : ""}
  <section class="card"><h2>${t("quick")}</h2>${quickRow()}</section>
  ${pod === "m" ? checklistCard("🎒 "+t("morning_list"), "morning", "mDone") : ""}
  <section class="card">
    <div class="ch"><h2>${t("today_so_far")}</h2><button class="link" data-act="go" data-tab="diary">${t("diary")} →</button></div>
    ${s.items.length ? `<div class="stats">
      <div><b>${s.meals}</b><span>${t("meals")}</span></div>
      <div><b>${dur(s.sl)}</b><span>${t("slept")}</span></div>
      <div><b>${s.pot ? hm(s.pot.ts) : "–"}</b><span>${t("last_potty")}</span></div>
      <div><b>${s.mood ? MOOD_ICON[s.mood.m] : "–"}</b><span>${t("mood")}</span></div></div>
      <ul class="tl mini">${s.items.slice(-4).reverse().map(entryLi).join("")}</ul>
      <button class="btn ghost wide" data-act="shareDay" data-d="${todayISO()}">📤 ${t("share_update")}</button>`
    : `<p class="mut">${t("none_yet")}</p>`}
  </section>
  ${(pod === "e" || pod === "a" || pod === "n") ? eveningCard() : ""}
  ${(pod === "e" || pod === "n") ? checklistCard("🌙 "+t("bedtime"), "bed", "bDone") : ""}
  ${pod === "m" ? eveningCard() : ""}
  <section class="card soft"><h2>💛 ${t("goodenough")}</h2><p class="quote">${L(ge)}</p></section>
  <p class="disc">${t("disclaimer")}</p>`;
}

/* ---------- logging sheets ---------- */
function entryText(e){
  switch(e.k){
    case "food": return t({all:"all",half:"half",little:"little",none:"nothing"}[e.amt] || "all") + (e.what ? " · "+e.what : "");
    case "sleep": return e.end ? `${hm(e.ts)}–${hm(e.end)} (${dur(e.end - e.ts)})` : `${t("sleeping_since")} ${hm(e.ts)}`;
    case "potty": return t(e.type || "wee");
    case "med": return `${e.name || ""} ${e.dose || ""}`.trim();
    case "mood": return MOOD_ICON[e.m] + " " + t("m"+e.m);
    case "temp": return `${e.c}°C` + (e.c >= 38 ? " · "+t("fever") : "");
    case "screen": return `${e.min} ${t("minutes")}`;
    default: return e.text || "";
  }
}
function entryLi(e){
  return `<li><span class="ti">${KIND_ICON[e.k] || "•"}</span><span class="tt">${hm(e.ts)}</span>
    <span class="tx"><b>${t(e.k)}</b> ${esc(entryText(e))}${e.text && e.k !== "note" && e.k !== "visit" ? `<br><span class="mut small">${esc(e.text)}</span>` : ""}<br><span class="mut small">${t("by")} ${esc(memberName(e.by))}</span></span>
    ${S.care.on ? "" : `<button class="x" data-act="delEntry" data-id="${e.id}" aria-label="${t("del")}">✕</button>`}</li>`;
}
function timeField(id){ const d = new Date(); return `<label>${t("time")}<input id="${id}" type="time" value="${pad(d.getHours())}:${pad(d.getMinutes())}"></label>`; }
function tsFrom(id, day){
  const v = ($("#"+id) || {}).value; const d = day ? parseISO(day) : new Date();
  if (v) { const [h,m] = v.split(":").map(Number); d.setHours(h, m, 0, 0); }
  return d.getTime();
}
function logSheet(k){
  let body = "";
  const kn = esc(kid().name);
  if (k === "food") body = `<p class="lbl">${t("ate")}</p>
    <div class="bigchips">${["all","half","little","nothing"].map((a,i) => `<button class="bc" data-act="saveFood" data-amt="${["all","half","little","none"][i]}">${["🍽️","🥣","🥄","🚫"][i]}<span>${t(a)}</span></button>`).join("")}</div>
    <label>${t("what_eaten")}<div class="inrow"><input id="f_what" placeholder="${lang()==="hi"?"दाल-चावल":"Dal chawal"}">${micBtn("f_what")}</div></label>${timeField("f_time")}`;
  if (k === "sleep") {
    const os = openSleep();
    body = `<div class="bigchips two">${os ? `<button class="bc" data-act="wake">🌞<span>${t("woke_up")}</span></button>` : `<button class="bc" data-act="asleep">😴<span>${t("fell_asleep")}</span></button>`}</div>
      <p class="lbl">${t("add_past_sleep")}</p><div class="grid2"><label>${t("from")}<input id="s_from" type="time"></label><label>${t("to")}<input id="s_to" type="time"></label></div>
      <button class="btn" data-act="savePastSleep">${t("save")}</button>`;
  }
  if (k === "potty") body = `<div class="bigchips">${["wee","poo","both","dry"].map((p,i) => `<button class="bc" data-act="savePotty" data-v="${p}">${["💧","💩","💧💩","✅"][i]}<span>${t(p)}</span></button>`).join("")}</div>${timeField("p_time")}`;
  if (k === "mood") body = `<div class="bigchips">${[1,2,3,4].map(m => `<button class="bc" data-act="saveMood" data-v="${m}">${MOOD_ICON[m]}<span>${t("m"+m)}</span></button>`).join("")}</div>`;
  if (k === "note" || k === "visit") body = `<div class="inrow"><textarea id="n_text" rows="4" placeholder="${t("write_note")}"></textarea>${micBtn("n_text")}</div>${timeField("n_time")}<button class="btn" data-act="saveNote" data-k="${k}">${t("save")}</button>`;
  if (k === "med") body = medGiveList();
  if (k === "temp") body = `<div class="grid2"><label>°C<input id="tp_c" type="number" step="0.1" inputmode="decimal" placeholder="37.5"></label><label>°F<input id="tp_f" type="number" step="0.1" inputmode="decimal" placeholder="99.5"></label></div>${timeField("tp_time")}<button class="btn" data-act="saveTemp">${t("save")}</button>`;
  if (k === "screen") body = `<div class="bigchips">${[10,15,30,60].map(m => `<button class="bc" data-act="saveScreen" data-v="${m}">📺<span>${m} ${t("minutes")}</span></button>`).join("")}</div>`;
  sheet(`<h2>${KIND_ICON[k]} ${t(k)} · ${kn}</h2>${body}<button class="btn ghost wide" data-act="close">${t("close")}</button>`);
}
function chooseKindSheet(){
  const ks = ["food","sleep","potty","med","mood","note","temp","screen","visit"];
  sheet(`<h2>${t("add_entry")}</h2><div class="bigchips three">${ks.map(k => `<button class="bc" data-act="log" data-k="${k}">${KIND_ICON[k]}<span>${t(k)}</span></button>`).join("")}</div><button class="btn ghost wide" data-act="close">${t("close")}</button>`);
}

/* ---------- DIARY ---------- */
function diaryHTML(){
  const day = UI.day || todayISO();
  const items = kidLog(day);
  return `<section class="card">
    <div class="daynav"><button class="btn ghost" data-act="dayMove" data-n="-1">‹</button><h2>${niceDate(day)}</h2><button class="btn ghost" data-act="dayMove" data-n="1" ${day >= todayISO() ? "disabled" : ""}>›</button></div>
    ${items.length ? `<ul class="tl">${items.slice().reverse().map(entryLi).join("")}</ul>` : `<p class="mut center">${t("none_yet")}</p>`}
    <div class="row"><button class="btn" data-act="chooseKind">＋ ${t("add_entry")}</button>${items.length ? `<button class="btn ghost" data-act="shareDay" data-d="${day}">📤 ${t("share_day")}</button>` : ""}</div>
  </section>
  <section class="card">
    <h2>🔗 ${t("import_link")}</h2>
    <div class="inrow"><input id="imp_link" placeholder="${t("import_ph")}"><button class="btn" data-act="importLink">${t("import_btn")}</button></div>
  </section>`;
}
