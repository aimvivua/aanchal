/* Aanchal content, part 5: nutrition, ages & stages, situations, medicine reference, infant milestones.
   Nutrient values are approximate (per 100 g raw edible portion, Indian food composition and USDA values).
   Daily needs: ICMR-NIN 2020 RDA. Medicine references: WHO, IAP practice, hospital paediatric formularies.
   Clinical content must be reviewed by a paediatrician. */

// [kcal, protein g, fat g, carbs g, fibre g, calcium mg, iron mg, zinc mg, vitamin A µg, vitamin C mg] per 100 g
const NUT = {
  rice:[356,7.9,0.5,78,1,7,0.7,1.2,0,0], atta:[321,10.6,1.5,64,11.4,30,4,2.8,0,0], moong:[348,24,1.2,59,9,47,3.9,2.7,3,0],
  toor:[343,21.7,1.5,55,9,73,3.9,2.8,0,0], chanadal:[360,21,5.3,57,15,46,5.3,3.3,2,0], besan:[387,22,6.7,58,11,45,4.9,2.8,2,0],
  ragi:[320,7.2,1.9,66,11,364,4.6,2.5,0,0], bajra:[348,11,5.4,62,11.5,27,6.4,2.8,0,0], daliya:[340,11,1.5,70,12,35,3.9,2.6,0,0],
  oats:[380,13,6.5,67,10,54,4.3,3.6,0,0], poha:[350,6.6,1.2,77,2,20,4.5,1,0,0], suji:[350,10.5,0.8,72,4,17,1.2,1.1,0,0],
  bread:[265,9,3.2,49,2.7,100,2.5,0.8,0,0], idli:[135,4,0.4,28,1,20,0.6,0.5,0,0], rajma:[340,20,1.2,58,16,100,5.5,2.5,0,2],
  chole:[360,18,5.5,58,16,90,5,3,3,2], sprouts:[30,3,0.2,6,1.8,13,0.9,0.4,1,13], soya:[345,52,0.5,33,13,350,10,4.8,0,0],
  milk:[60,3.2,3,4.7,0,120,0.1,0.4,40,1], curd:[60,3.1,3.3,4.5,0,120,0.1,0.5,30,1], paneer:[265,18,20,1.2,0,480,0.3,2.7,150,0],
  ghee:[900,0,100,0,0,0,0,0,600,0], oil:[884,0,100,0,0,0,0,0,0,0], egg:[143,12.6,9.5,0.7,0,56,1.8,1.3,160,0],
  chicken:[120,21,4,0,0,12,0.9,1.5,10,0], fish:[97,17,1.4,0,0,40,1,0.7,20,0], keema:[190,18.5,13,0,0,15,2.5,4,0,0],
  banana:[89,1.1,0.3,23,2.6,5,0.3,0.15,3,9], fruit:[55,0.7,0.3,14,2,15,0.3,0.1,45,40], apple:[52,0.3,0.2,14,2.4,6,0.1,0,3,5],
  spinach:[23,2.9,0.4,3.6,2.2,99,2.7,0.5,469,28], methi:[49,4.4,0.9,6,4.9,395,4,0.5,300,52], lauki:[15,0.6,0.1,3.4,0.5,20,0.2,0.7,1,10],
  carrot:[41,0.9,0.2,10,2.8,33,0.3,0.2,835,6], peas:[81,5.4,0.4,14,5.7,25,1.5,1.2,38,40], tomato:[18,0.9,0.2,3.9,1.2,10,0.3,0.2,42,14],
  onion:[40,1.1,0.1,9.3,1.7,23,0.2,0.2,0,7], potato:[77,2,0.1,17,2.2,12,0.8,0.3,0,20], sweetpotato:[86,1.6,0.1,20,3,30,0.6,0.3,709,2.4],
  mixveg:[40,2,0.3,8,3,30,0.8,0.4,200,20], lemon:[22,0.4,0.2,7,0.3,6,0.1,0.05,1,39]
};
ING.oil = {en:"Cooking oil", hi:"तेल"};
const NUTKEYS = [
  {k:0, en:"Energy", hi:"ऊर्जा", u:"kcal"}, {k:1, en:"Protein", hi:"प्रोटीन", u:"g"}, {k:2, en:"Fat", hi:"वसा", u:"g"},
  {k:3, en:"Carbs", hi:"कार्बोहाइड्रेट", u:"g"}, {k:4, en:"Fibre", hi:"रेशा", u:"g"}, {k:5, en:"Calcium", hi:"कैल्शियम", u:"mg"},
  {k:6, en:"Iron", hi:"आयरन", u:"mg"}, {k:7, en:"Zinc", hi:"ज़िंक", u:"mg"}, {k:8, en:"Vitamin A", hi:"विटामिन A", u:"µg"},
  {k:9, en:"Vitamin C", hi:"विटामिन C", u:"mg"}
];
// ICMR-NIN 2020 RDA (energy, protein, calcium, zinc from the 2020 report; iron as commonly cited from the same report)
const RDA = {
  "1-3": {0:1070, 1:12.5, 5:500, 6:8, 7:3.0},
  "4-6": {0:1360, 1:15.9, 5:550, 6:11, 7:4.5}
};
// grams of raw ingredient in one toddler portion
const RECIPE = {
  b1:{poha:25,peas:10,carrot:10,onion:5,oil:3}, b2:{suji:25,carrot:10,peas:10,onion:5,ghee:3}, b3:{besan:25,spinach:15,tomato:10,oil:3},
  b4:{moong:25,paneer:15,oil:3}, b5:{ragi:15,milk:120,banana:40}, b6:{idli:100,toor:10,mixveg:20}, b7:{daliya:25,mixveg:20,ghee:3},
  b8:{egg:50,tomato:10,onion:5,atta:25,oil:3}, b9:{egg:50,bread:25}, b10:{atta:30,paneer:20,ghee:3}, b11:{oats:15,banana:40,egg:25,milk:30,ghee:2},
  b12:{idli:80,tomato:10,carrot:10,onion:5,oil:3}, b13:{atta:30,methi:10,curd:50,oil:3},
  m1:{rice:20,moong:15,ghee:4,lauki:20}, m2:{toor:15,rice:25,ghee:3,lauki:20}, m3:{moong:15,spinach:25,rice:25,lemon:3,ghee:3},
  m4:{rajma:15,rice:25,tomato:15,oil:3}, m5:{chole:15,tomato:15,atta:25,oil:3}, m6:{rice:25,curd:80}, m7:{rice:30,lemon:5,peas:10,oil:3},
  m8:{paneer:30,tomato:15,atta:25,oil:3}, m9:{potato:40,peas:15,tomato:10,atta:25,oil:3}, m10:{rice:30,mixveg:30,curd:50,oil:3},
  m11:{chicken:30,rice:20,moong:10,ghee:3}, m12:{fish:35,rice:30,tomato:10,oil:3}, m13:{egg:50,tomato:15,rice:30,oil:3},
  m14:{keema:30,tomato:10,atta:25,oil:2}, m15:{chanadal:15,lauki:30,rice:25,ghee:3}, m16:{toor:15,mixveg:30,rice:25,ghee:3},
  m17:{atta:30,spinach:20,curd:50,ghee:3}, m18:{soya:10,rice:30,mixveg:20,oil:3}, m19:{besan:8,curd:60,rice:30,oil:3}, m20:{bajra:20,moong:15,ghee:4},
  k1:{fruit:80}, k2:{besan:20,curd:15,oil:2}, k3:{sweetpotato:70}, k4:{sprouts:40,tomato:10,lemon:3}, k5:{curd:80,fruit:40},
  k6:{apple:70}, k7:{egg:50}, k8:{tomato:40,lauki:40,carrot:20}, k9:{idli:60,ghee:3},
  milk100:{milk:100}, milk150:{milk:150}, milk200:{milk:200}
};
const DRINKS = [{id:"milk100", n:{en:"Milk 100 ml",hi:"दूध 100 ml"}},{id:"milk150", n:{en:"Milk 150 ml",hi:"दूध 150 ml"}},{id:"milk200", n:{en:"Milk 200 ml",hi:"दूध 200 ml"}}];

/* ---------- Infant milestones (CDC 2022) added before the toddler ones ---------- */
MILESTONES.unshift(
  {m:2, items:[
    {en:"Calms down when spoken to or picked up", hi:"बात करने या गोद लेने पर शांत हो जाता/जाती है"},
    {en:"Looks at your face", hi:"आपके चेहरे को देखता/देखती है"},
    {en:"Smiles when you talk or smile", hi:"आपके बोलने या मुस्कुराने पर मुस्कुराता/मुस्कुराती है"},
    {en:"Makes sounds other than crying", hi:"रोने के अलावा और आवाज़ें निकालता/निकालती है"},
    {en:"Holds head up when on tummy", hi:"पेट के बल लेटकर सिर उठाता/उठाती है"}
  ]},
  {m:4, items:[
    {en:"Smiles on their own to get your attention", hi:"ध्यान खींचने के लिए ख़ुद मुस्कुराता/मुस्कुराती है"},
    {en:"Chuckles when you try to make them laugh", hi:"हँसाने पर खिलखिलाता/खिलखिलाती है"},
    {en:"Turns head towards your voice", hi:"आपकी आवाज़ की तरफ़ सिर घुमाता/घुमाती है"},
    {en:"Holds head steady without support when held", hi:"गोद में बिना सहारे सिर स्थिर रखता/रखती है"},
    {en:"Brings hands to mouth and holds a toy", hi:"हाथ मुँह तक लाता/लाती है और खिलौना पकड़ता/पकड़ती है"}
  ]},
  {m:6, items:[
    {en:"Knows familiar people", hi:"जाने-पहचाने लोगों को पहचानता/पहचानती है"},
    {en:"Laughs and takes turns making sounds with you", hi:"हँसता/हँसती है और आपके साथ बारी-बारी आवाज़ें निकालता/निकालती है"},
    {en:"Reaches to grab a toy", hi:"खिलौना पकड़ने के लिए हाथ बढ़ाता/बढ़ाती है"},
    {en:"Rolls from tummy to back", hi:"पेट से पीठ के बल पलटता/पलटती है"},
    {en:"Leans on hands to support when sitting", hi:"बैठते समय हाथों का सहारा लेता/लेती है"}
  ]},
  {m:9, items:[
    {en:"Is shy or fearful around strangers", hi:"अजनबियों से शर्माता/शर्माती या डरता/डरती है"},
    {en:"Makes sounds like \"mamama\" and \"bababa\"", hi:"\"मामामा\", \"बाबाबा\" जैसी आवाज़ें निकालता/निकालती है"},
    {en:"Looks when you call their name", hi:"नाम पुकारने पर देखता/देखती है"},
    {en:"Sits without support", hi:"बिना सहारे बैठता/बैठती है"},
    {en:"Moves things from one hand to the other", hi:"चीज़ें एक हाथ से दूसरे हाथ में लेता/लेती है"}
  ]}
);
REDFLAGS.unshift(
  {m:2, en:"Doesn't react to loud sounds or watch things that move", hi:"तेज़ आवाज़ पर प्रतिक्रिया न देना या हिलती चीज़ों को न देखना"},
  {m:4, en:"Can't hold head steady by 4 months", hi:"4 महीने तक सिर स्थिर न रख पाना"},
  {m:6, en:"Doesn't reach for things or laugh by 6 months", hi:"6 महीने तक चीज़ों की तरफ़ हाथ न बढ़ाना या न हँसना"},
  {m:9, en:"Doesn't babble or sit with help by 9 months", hi:"9 महीने तक न बड़बड़ाना या सहारे से न बैठना"}
);
SLEEPNEED.unshift({from:4, to:11, min:12, max:16});

/* ---------- Ages & stages, birth to 5 ---------- */
const STAGES = [
 {from:0,to:0,i:"🍼",t:{en:"Newborn (0 to 1 month)",hi:"नवजात (0 से 1 महीना)"},
  now:{en:"Your baby sleeps most of the day and feeds every 2 to 3 hours, night too.",hi:"बच्चा दिन का ज़्यादातर समय सोता है और हर 2-3 घंटे में दूध पीता है, रात में भी।"},
  feed:{en:"Breast milk only. No water, honey, ghutti or janam ghutti. Feed on demand, 8 to 12 times a day.",hi:"सिर्फ़ माँ का दूध। पानी, शहद, घुट्टी या जन्म घुट्टी नहीं। जब माँगे तब, दिन में 8 से 12 बार।"},
  sleep:{en:"Always on the back, on a firm flat surface, no pillow. Room-share but not bed-share if you can.",hi:"हमेशा पीठ के बल, सख़्त समतल जगह पर, तकिया नहीं। हो सके तो एक कमरे में, पर अलग बिस्तर पर।"},
  play:{en:"Skin-to-skin, talking softly, looking at your face. That is all the play they need.",hi:"त्वचा से त्वचा का स्पर्श, धीरे बात करना, आपका चेहरा देखना। बस इतना ही खेल चाहिए।"},
  safe:{en:"Wash hands before holding. Keep away from smoke and sick visitors. Keep the cord stump dry.",hi:"गोद लेने से पहले हाथ धोएँ। धुएँ और बीमार मेहमानों से दूर रखें। नाल का हिस्सा सूखा रखें।"},
  mom:{en:"Rest when the baby sleeps. Your own recovery matters as much as the baby's care.",hi:"बच्चा सोए तो आप भी आराम करें। आपकी अपनी रिकवरी भी उतनी ही ज़रूरी है।"},
  doc:{en:"Poor feeding, yellow skin spreading to legs or palms, fever or cold body, fast breathing, fits, or very sleepy: see a doctor the same day.",hi:"दूध ठीक से न पीना, पीलिया पैरों या हथेलियों तक, बुख़ार या ठंडा शरीर, तेज़ साँस, दौरे, या बहुत सुस्ती: उसी दिन डॉक्टर को दिखाएँ।"}},
 {from:1,to:3,i:"😊",t:{en:"1 to 3 months",hi:"1 से 3 महीने"},
  now:{en:"First social smiles, cooing, and longer awake times.",hi:"पहली सामाजिक मुस्कान, गुनगुनाना, और ज़्यादा देर जागना।"},
  feed:{en:"Still breast milk only. Growth spurts can mean extra feeds for a few days.",hi:"अब भी सिर्फ़ माँ का दूध। तेज़ बढ़त के दिनों में कुछ दिन ज़्यादा भूख लग सकती है।"},
  sleep:{en:"No fixed schedule yet. Keep nights dark and quiet, days bright and chatty.",hi:"अभी तय समय नहीं। रात अँधेरी और शांत, दिन उजाला और बातों भरा रखें।"},
  play:{en:"Tummy time a few times a day while awake and watched. Talk back when they coo.",hi:"जागते समय नज़र में रखकर दिन में कुछ बार पेट के बल लिटाएँ। गुनगुनाएँ तो जवाब दें।"},
  safe:{en:"Never leave them alone on a bed or sofa. They can wriggle off.",hi:"बिस्तर या सोफ़े पर कभी अकेला न छोड़ें। वो सरककर गिर सकते हैं।"},
  mom:{en:"If you'll return to work, start planning milk expression and who will feed the baby.",hi:"अगर काम पर लौटना है तो दूध निकालने और बच्चे को कौन पिलाएगा, इसकी योजना शुरू करें।"},
  doc:{en:"No smiling by 2 months, not watching your face, or not reacting to loud sounds.",hi:"2 महीने तक मुस्कान नहीं, आपका चेहरा न देखना, या तेज़ आवाज़ पर प्रतिक्रिया नहीं।"}},
 {from:4,to:5,i:"🤲",t:{en:"4 to 6 months",hi:"4 से 6 महीने"},
  now:{en:"Rolling, reaching, laughing, putting everything in the mouth.",hi:"पलटना, हाथ बढ़ाना, हँसना, सब कुछ मुँह में डालना।"},
  feed:{en:"Breast milk only until 6 months. Signs of readiness for solids: sits with support, good head control, interest in your food.",hi:"6 महीने तक सिर्फ़ माँ का दूध। ठोस खाने के लिए तैयारी के संकेत: सहारे से बैठना, सिर पर अच्छा नियंत्रण, आपके खाने में रुचि।"},
  sleep:{en:"12 to 16 hours in 24 including naps (AASM, from 4 months). A simple bedtime routine helps.",hi:"24 घंटे में 12 से 16 घंटे, झपकी मिलाकर (AASM, 4 महीने से)। सोने की सरल दिनचर्या मदद करती है।"},
  play:{en:"Rattles, mirrors, peek-a-boo, naming things they look at.",hi:"झुनझुना, आईना, झाँकी, जो देखें उसका नाम लेना।"},
  safe:{en:"Keep small objects, coins and button batteries away. Everything goes in the mouth now.",hi:"छोटी चीज़ें, सिक्के और बटन बैटरी दूर रखें। अब सब कुछ मुँह में जाता है।"},
  mom:{en:"Back at work? Expressed milk keeps 4 hours at room temperature and 4 days in the fridge (CDC).",hi:"काम पर वापसी? निकाला हुआ दूध कमरे के तापमान पर 4 घंटे और फ़्रिज में 4 दिन ठीक रहता है (CDC)।"},
  doc:{en:"Head still floppy, not reaching for things, or not laughing by 6 months.",hi:"6 महीने तक सिर ढीला, चीज़ों की तरफ़ हाथ न बढ़ाना, या न हँसना।"}},
 {from:6,to:8,i:"🥣",t:{en:"6 to 9 months",hi:"6 से 9 महीने"},
  now:{en:"Sitting, starting food, babbling \"ba-ba\", stranger shyness begins.",hi:"बैठना, खाना शुरू करना, \"बा-बा\" बोलना, अजनबियों से झिझक शुरू।"},
  feed:{en:"Start mashed home food at 6 months alongside breast milk: dal water to thick dal, mashed khichdi, ragi, banana, egg yolk if eaten at home. Iron-rich foods daily. No salt, sugar or honey.",hi:"6 महीने पर माँ के दूध के साथ मसला घर का खाना शुरू करें: दाल का पानी से गाढ़ी दाल, मसली खिचड़ी, रागी, केला, घर में खाते हों तो अंडे की ज़र्दी। रोज़ आयरन वाला खाना। नमक, चीनी, शहद नहीं।"},
  sleep:{en:"Two to three naps. Night waking is common, especially during teething.",hi:"दो-तीन झपकियाँ। रात में जागना आम है, ख़ासकर दाँत निकलते समय।"},
  play:{en:"Banging katoris, dropping things to watch them fall, peek-a-boo.",hi:"कटोरियाँ बजाना, चीज़ें गिराकर देखना, झाँकी।"},
  safe:{en:"Gate the stairs, cover sockets, and move hot tea and dal away from table edges.",hi:"सीढ़ियों पर गेट, सॉकेट पर कवर, गर्म चाय-दाल मेज़ के किनारे से दूर।"},
  mom:{en:"Leave a written feeding plan for the caregiver: texture, quantity, what to avoid.",hi:"देखभाल करने वाले के लिए लिखित खाना-योजना छोड़ें: कितना गाढ़ा, कितना, क्या नहीं।"},
  doc:{en:"Not sitting with help, no babbling, or not responding to name by 9 months.",hi:"9 महीने तक सहारे से न बैठना, न बड़बड़ाना, या नाम पर प्रतिक्रिया न देना।"}},
 {from:9,to:11,i:"🧸",t:{en:"9 to 12 months",hi:"9 से 12 महीने"},
  now:{en:"Crawling, pulling to stand, waving, first words may come.",hi:"घुटनों चलना, सहारे से खड़ा होना, हाथ हिलाना, पहले शब्द आ सकते हैं।"},
  feed:{en:"Three meals and one or two snacks, mashed or soft finger food, plus breast milk. Let them try self-feeding.",hi:"तीन बार खाना और एक-दो बार नाश्ता, मसला या नरम उंगलियों से पकड़ने लायक़ खाना, साथ में माँ का दूध। ख़ुद खाने दें।"},
  sleep:{en:"Separation anxiety can disturb sleep. A short, steady goodnight routine helps.",hi:"माँ से अलग होने की घबराहट नींद बिगाड़ सकती है। छोटी, एक जैसी शुभरात्रि दिनचर्या मदद करती है।"},
  play:{en:"Stacking, putting things in and out of boxes, books with big pictures.",hi:"ढेर लगाना, डिब्बे में डालना-निकालना, बड़े चित्रों वाली किताबें।"},
  safe:{en:"Water buckets emptied, balcony doors locked, medicines locked high.",hi:"पानी की बाल्टी ख़ाली, बालकनी का दरवाज़ा बंद, दवाएँ ऊँचाई पर ताले में।"},
  mom:{en:"Daycare starts? Expect more colds in the first year. Line up backup care now.",hi:"डे-केयर शुरू? पहले साल ज़्यादा सर्दी-ज़ुकाम होगा। अभी से बैकअप देखभाल तय करें।"},
  doc:{en:"Not crawling or standing with support, no gestures like waving, or losing skills.",hi:"घुटनों न चलना या सहारे से खड़ा न होना, हाथ हिलाने जैसे इशारे नहीं, या सीखी बातें भूलना।"}},
 {from:12,to:17,i:"🚶",t:{en:"12 to 18 months",hi:"12 से 18 महीने"},
  now:{en:"First steps, first words, big feelings and the first tantrums.",hi:"पहले क़दम, पहले शब्द, बड़ी भावनाएँ और पहली ज़िद।"},
  feed:{en:"Family food, soft and less spicy. Breast milk can continue. Too much milk can push out iron-rich food.",hi:"घर का खाना, नरम और कम मसालेदार। माँ का दूध जारी रख सकते हैं। ज़्यादा दूध आयरन वाले खाने की जगह ले सकता है।"},
  sleep:{en:"11 to 14 hours in 24 (AASM). Many move to one nap around 15 to 18 months.",hi:"24 घंटे में 11 से 14 घंटे (AASM)। कई बच्चे 15-18 महीने के आसपास एक झपकी पर आ जाते हैं।"},
  play:{en:"Push toys, scribbling, naming body parts, rhymes with actions.",hi:"धकेलने वाले खिलौने, लकीरें खींचना, शरीर के अंगों के नाम, इशारों वाली कविताएँ।"},
  safe:{en:"No screens under 2 (IAP). Watch for falls, stairs, and hot kitchens.",hi:"2 साल से पहले स्क्रीन नहीं (IAP)। गिरने, सीढ़ियों और गर्म रसोई का ध्यान रखें।"},
  mom:{en:"Use the Evening 20 cards. Ten minutes of full attention counts.",hi:"शाम के 20 मिनट वाले कार्ड इस्तेमाल करें। दस मिनट का पूरा ध्यान भी गिनती में है।"},
  doc:{en:"Not walking by 18 months, fewer than six words, or no pointing.",hi:"18 महीने तक न चलना, छह से कम शब्द, या इशारा न करना।"}},
 {from:18,to:23,i:"🗣️",t:{en:"18 to 24 months",hi:"18 से 24 महीने"},
  now:{en:"Word burst, \"no!\", copying chores, wanting to do it alone.",hi:"शब्दों की बौछार, \"नहीं!\", घर के कामों की नकल, सब ख़ुद करना चाहना।"},
  feed:{en:"Picky eating peaks. Offer, don't force. Same family meal, small portions.",hi:"खाने में नख़रे सबसे ज़्यादा। परोसें, ज़बरदस्ती न करें। वही घर का खाना, छोटी मात्रा।"},
  sleep:{en:"Bedtime battles are common. Keep the routine the same every night.",hi:"सोने पर झगड़ा आम है। हर रात एक जैसी दिनचर्या रखें।"},
  play:{en:"Pretend play, simple puzzles, books, running and climbing.",hi:"नाटक वाला खेल, आसान पज़ल, किताबें, दौड़ना और चढ़ना।"},
  safe:{en:"Climbing begins. Fix heavy furniture to the wall.",hi:"चढ़ना शुरू। भारी फ़र्नीचर दीवार से बाँधें।"},
  mom:{en:"Ask your doctor about autism screening at 18 and 24 months (IAP).",hi:"18 और 24 महीने पर डॉक्टर से ऑटिज़्म जाँच के बारे में पूछें (IAP)।"},
  doc:{en:"No two-word phrases by 24 months, doesn't follow simple instructions, or loses skills.",hi:"24 महीने तक दो शब्द न जोड़ना, सरल बात न मानना, या सीखी बातें भूलना।"}},
 {from:24,to:35,i:"🧩",t:{en:"2 to 3 years",hi:"2 से 3 साल"},
  now:{en:"Sentences, pretend play, playing next to other children, strong opinions.",hi:"वाक्य, नाटक वाला खेल, दूसरे बच्चों के पास खेलना, पक्की पसंद-नापसंद।"},
  feed:{en:"Three meals, two snacks. No added sugar before 2, keep it low after.",hi:"तीन बार खाना, दो बार नाश्ता। 2 साल से पहले चीनी नहीं, बाद में भी कम।"},
  sleep:{en:"10 to 13 hours from age 3 (AASM). One nap usually stays until 3.",hi:"3 साल से 10 से 13 घंटे (AASM)। एक झपकी आमतौर पर 3 साल तक रहती है।"},
  play:{en:"Colours, counting, drawing, helping in the kitchen, simple games here in Aanchal (with you, time-limited).",hi:"रंग, गिनती, चित्र बनाना, रसोई में मदद, आँचल के आसान खेल (आपके साथ, सीमित समय)।"},
  safe:{en:"Screens at most an hour a day (IAP). Potty training usually happens in this year.",hi:"स्क्रीन दिन में अधिकतम एक घंटा (IAP)। पॉटी ट्रेनिंग आमतौर पर इसी साल होती है।"},
  mom:{en:"Give choices (red or blue cup?) to cut power struggles before work.",hi:"काम से पहले की खींचतान कम करने के लिए विकल्प दें (लाल कप या नीला?)।"},
  doc:{en:"Speech mostly unclear by 3, no pretend play, or falls a lot.",hi:"3 साल तक बोली ज़्यादातर अस्पष्ट, नाटक वाला खेल नहीं, या बहुत गिरना।"}},
 {from:36,to:47,i:"🎨",t:{en:"3 to 4 years",hi:"3 से 4 साल"},
  now:{en:"Endless \"why?\", friendships, imagination, preschool.",hi:"अनगिनत \"क्यों?\", दोस्ती, कल्पना, प्री-स्कूल।"},
  feed:{en:"Let them serve themselves a little. Talk about colours and names of foods.",hi:"उन्हें थोड़ा ख़ुद परोसने दें। खाने के रंगों और नामों की बात करें।"},
  sleep:{en:"10 to 13 hours. Some drop the daytime nap.",hi:"10 से 13 घंटे। कुछ बच्चे दिन की झपकी छोड़ देते हैं।"},
  play:{en:"Stories, drawing people, counting, rules games like Raja bolta hai.",hi:"कहानियाँ, आदमी का चित्र, गिनती, नियम वाले खेल जैसे राजा बोलता है।"},
  safe:{en:"Teach their full name and a parent's phone number. Road safety: always hold hands.",hi:"पूरा नाम और माँ-पापा का फ़ोन नंबर सिखाएँ। सड़क पर हमेशा हाथ पकड़ें।"},
  mom:{en:"Ask about their day with specific questions: \"Who did you sit with at lunch?\"",hi:"दिन के बारे में ख़ास सवाल पूछें: \"खाने में किसके साथ बैठे?\""},
  doc:{en:"Can't speak in sentences, doesn't play with others, or very upset by small changes.",hi:"वाक्यों में न बोल पाना, दूसरों के साथ न खेलना, या छोटे बदलाव पर बहुत परेशान होना।"}},
 {from:48,to:60,i:"🎒",t:{en:"4 to 5 years",hi:"4 से 5 साल"},
  now:{en:"Getting ready for school: longer attention, rules, early letters and numbers.",hi:"स्कूल की तैयारी: ज़्यादा ध्यान, नियम, अक्षर और अंक।"},
  feed:{en:"Packed tiffins they can open themselves. Water bottle they can manage.",hi:"ऐसा टिफ़िन जो ख़ुद खोल सकें। ऐसी पानी की बोतल जो संभाल सकें।"},
  sleep:{en:"10 to 13 hours. A fixed bedtime helps morning school runs.",hi:"10 से 13 घंटे। तय सोने का समय सुबह स्कूल की भागदौड़ आसान करता है।"},
  play:{en:"Board games, letter and number games, cycling, helping with chores.",hi:"बोर्ड गेम, अक्षर-अंक के खेल, साइकिल, घर के कामों में मदद।"},
  safe:{en:"Teach body safety: private parts are private, and they can always tell you.",hi:"शरीर की सुरक्षा सिखाएँ: निजी अंग निजी हैं, और वो हमेशा आपको बता सकते हैं।"},
  mom:{en:"Check vision and hearing before school starts.",hi:"स्कूल शुरू होने से पहले आँख और कान की जाँच करवाएँ।"},
  doc:{en:"Trouble with attention, speech, or toilet control that worries you or the teacher.",hi:"ध्यान, बोली या टॉयलेट नियंत्रण में ऐसी दिक़्क़त जो आपको या टीचर को चिंतित करे।"}}
];

/* ---------- Common situations ---------- */
const SITUATIONS = [
 {id:"teeth",i:"🦷",t:{en:"Teething",hi:"दाँत निकलना"},
  do:{en:"Let them chew a clean cold teether or a cold wet cloth. Gently rub the gums with a clean finger. Wipe drool to avoid rashes.",hi:"साफ़ ठंडा टीदर या ठंडा गीला कपड़ा चबाने दें। साफ़ उंगली से मसूड़ों की हल्की मालिश करें। लार पोंछते रहें ताकि दाने न हों।"},
  avoid:{en:"Teething gels with benzocaine, amber necklaces, or anything tied around the neck.",hi:"बेंज़ोकेन वाले जेल, गले में बाँधे जाने वाले हार या धागे।"},
  doc:{en:"High fever or diarrhoea is not caused by teething. Check for illness.",hi:"तेज़ बुख़ार या दस्त दाँतों से नहीं होते। बीमारी की जाँच करवाएँ।"}},
 {id:"colic",i:"😭",t:{en:"Crying a lot (young baby)",hi:"बहुत रोना (छोटा बच्चा)"},
  do:{en:"Check hunger, nappy, heat or cold. Hold close, rock slowly, soft shushing. Take turns with another adult if you are exhausted.",hi:"भूख, डायपर, गर्मी-सर्दी देखें। सीने से लगाएँ, धीरे झुलाएँ, धीमी आवाज़ में शू-शू करें। बहुत थकी हों तो किसी और से बारी लें।"},
  avoid:{en:"Never shake a baby. If you feel overwhelmed, put the baby safely in the cot and step away for a few minutes.",hi:"बच्चे को कभी झकझोरें नहीं। बहुत परेशान लगे तो बच्चे को सुरक्षित पालने में रखकर कुछ मिनट दूर हो जाएँ।"},
  doc:{en:"Crying with fever, vomiting, poor feeding, or a cry that sounds unusual.",hi:"बुख़ार, उल्टी, दूध न पीने के साथ रोना, या असामान्य रोना।"}},
 {id:"constip",i:"🚽",t:{en:"Constipation",hi:"कब्ज़"},
  do:{en:"More water, fruits like papaya and pear, dals and whole grains. Regular toilet sitting after meals for older toddlers.",hi:"ज़्यादा पानी, पपीता और नाशपाती जैसे फल, दालें और साबुत अनाज। बड़े बच्चों को खाने के बाद नियमित टॉयलेट पर बिठाएँ।"},
  avoid:{en:"Laxatives or enemas without a doctor's advice. Too much milk can make it worse.",hi:"डॉक्टर की सलाह के बिना जुलाब या एनिमा। ज़्यादा दूध कब्ज़ बढ़ा सकता है।"},
  doc:{en:"Blood in stool, swollen tummy, vomiting, or constipation lasting more than two weeks.",hi:"मल में ख़ून, फूला पेट, उल्टी, या दो हफ़्ते से ज़्यादा कब्ज़।"}},
 {id:"rash",i:"🧷",t:{en:"Nappy rash",hi:"डायपर के दाने"},
  do:{en:"Change often, rinse with water, pat dry, nappy-free time daily, a thick barrier cream.",hi:"बार-बार बदलें, पानी से धोएँ, थपथपाकर सुखाएँ, रोज़ कुछ देर बिना डायपर, मोटी बैरियर क्रीम।"},
  avoid:{en:"Scented wipes and powders on broken skin.",hi:"कटी-फटी त्वचा पर ख़ुशबू वाले वाइप्स और पाउडर।"},
  doc:{en:"Blisters, pus, bright red patches with spots around them, or fever.",hi:"छाले, मवाद, किनारों पर दानों वाले चमकीले लाल धब्बे, या बुख़ार।"}},
 {id:"cold",i:"🤧",t:{en:"Cold and cough",hi:"सर्दी-खाँसी"},
  do:{en:"Fluids, rest, saline nose drops before feeds and sleep, steam from a warm bath. Most colds settle in 7 to 10 days.",hi:"तरल, आराम, दूध और नींद से पहले नमक-पानी वाली नाक की बूँदें, गुनगुने स्नान की भाप। ज़्यादातर सर्दी 7-10 दिन में ठीक हो जाती है।"},
  avoid:{en:"Cough-and-cold syrups for under-4s and antibiotics unless a doctor prescribes them. Honey only after age 1.",hi:"4 साल से छोटों को खाँसी-ज़ुकाम के सिरप और एंटीबायोटिक, जब तक डॉक्टर न लिखें। शहद सिर्फ़ 1 साल के बाद।"},
  doc:{en:"Fast or noisy breathing, chest pulling in, fever more than 2 days, ear pain, or not drinking. See the Sick day screen.",hi:"तेज़ या आवाज़ वाली साँस, छाती धँसना, 2 दिन से ज़्यादा बुख़ार, कान में दर्द, या कुछ न पीना। बीमारी का दिन वाली स्क्रीन देखें।"}},
 {id:"diarrhoea",i:"💧",t:{en:"Loose motions",hi:"दस्त"},
  do:{en:"ORS after each loose stool (WHO: 50 to 100 ml under 2 years, 100 to 200 ml from 2 years). Keep feeding, including breast milk. Zinc for 10 to 14 days as your doctor advises.",hi:"हर दस्त के बाद ORS (WHO: 2 साल से कम 50-100 ml, 2 साल से 100-200 ml)। खाना और माँ का दूध जारी रखें। डॉक्टर की सलाह से 10-14 दिन ज़िंक।"},
  avoid:{en:"Glucose water, juices or cold drinks instead of ORS. Anti-diarrhoea medicines for children.",hi:"ORS की जगह ग्लूकोज़ पानी, जूस या कोल्ड ड्रिंक। बच्चों को दस्त रोकने वाली दवाएँ।"},
  doc:{en:"Blood in stool, not drinking, very sleepy, no urine for 8 hours, or sunken eyes. Go now.",hi:"मल में ख़ून, कुछ न पीना, बहुत सुस्ती, 8 घंटे पेशाब नहीं, या धँसी आँखें। अभी जाएँ।"}},
 {id:"solids",i:"🥄",t:{en:"Starting solids at 6 months",hi:"6 महीने पर खाना शुरू करना"},
  do:{en:"Start with a few spoons of mashed dal-rice, ragi or banana once a day, then increase. Add iron-rich foods. Keep breastfeeding.",hi:"दिन में एक बार मसले दाल-चावल, रागी या केले के कुछ चम्मच से शुरू करें, फिर बढ़ाएँ। आयरन वाला खाना जोड़ें। माँ का दूध जारी रखें।"},
  avoid:{en:"Salt, sugar, honey, packaged baby snacks, and bottle-feeding of foods.",hi:"नमक, चीनी, शहद, पैकेट वाले बेबी स्नैक्स, और बोतल से खाना।"},
  doc:{en:"Swelling of lips or face, hives, or vomiting after a new food. Log new foods in the Nutrition screen.",hi:"नए खाने के बाद होंठ या चेहरे पर सूजन, पित्ती, या उल्टी। नए खाने पोषण स्क्रीन में दर्ज करें।"}},
 {id:"workfeed",i:"🍼",t:{en:"Breastfeeding after going back to work",hi:"काम पर लौटने के बाद स्तनपान"},
  do:{en:"Start expressing and storing milk two weeks before you rejoin. Freshly expressed milk keeps up to 4 hours at room temperature, 4 days in the fridge, and about 6 months in the freezer (up to 12 is acceptable) (CDC). Label with date. Caregivers can feed with a cup or paladai.",hi:"काम पर लौटने से दो हफ़्ते पहले दूध निकालना और रखना शुरू करें। ताज़ा निकाला दूध कमरे के तापमान पर 4 घंटे, फ़्रिज में 4 दिन, और फ़्रीज़र में लगभग 6 महीने (12 तक ठीक) रहता है (CDC)। तारीख़ लिखें। देखभाल करने वाले कप या पलड़ी से पिला सकते हैं।"},
  avoid:{en:"Microwaving milk, or refreezing thawed milk. Use thawed milk within 24 hours in the fridge, or 2 hours once warmed.",hi:"माइक्रोवेव में गरम करना, या पिघला दूध दोबारा जमाना। पिघला दूध फ़्रिज में 24 घंटे में, गरम करने के बाद 2 घंटे में इस्तेमाल करें।"},
  doc:{en:"Breast pain with fever or a red, hot patch on the breast. Your rights: two nursing breaks a day until 15 months.",hi:"स्तन में दर्द के साथ बुख़ार या लाल, गर्म धब्बा। आपका अधिकार: 15 महीने तक दिन में दो बार दूध पिलाने का ब्रेक।"}},
 {id:"vaccine",i:"💉",t:{en:"After a vaccine",hi:"टीके के बाद"},
  do:{en:"Extra cuddles and feeds. Mild fever and a sore, red spot are common for a day or two.",hi:"ज़्यादा गोद और दूध। एक-दो दिन हल्का बुख़ार और टीके की जगह पर लाल, दर्द वाला निशान आम है।"},
  avoid:{en:"Hot compress, rubbing oil on the injection spot.",hi:"गर्म सिकाई, टीके की जगह पर तेल मलना।"},
  doc:{en:"Fever over 2 days, a fit, continuous crying for 3 hours or more, swelling spreading, or a lump that gets bigger.",hi:"2 दिन से ज़्यादा बुख़ार, दौरा, 3 घंटे या ज़्यादा लगातार रोना, सूजन फैलना, या बढ़ती गाँठ।"}},
 {id:"travel",i:"🚆",t:{en:"Travelling with a toddler",hi:"बच्चे के साथ सफ़र"},
  do:{en:"Pack ORS, a thermometer, prescribed medicines, snacks, water, spare clothes and a favourite toy. Keep routines close to home times.",hi:"ORS, थर्मामीटर, लिखी हुई दवाएँ, नाश्ता, पानी, अतिरिक्त कपड़े और पसंदीदा खिलौना रखें। दिनचर्या घर जैसी रखें।"},
  avoid:{en:"Street-side cut fruit and ice. Holding a child on your lap in a moving car.",hi:"सड़क किनारे कटे फल और बर्फ़। चलती गाड़ी में बच्चे को गोद में बिठाना।"},
  doc:{en:"Diarrhoea with dehydration, high fever, or any red-flag sign.",hi:"पानी की कमी वाले दस्त, तेज़ बुख़ार, या कोई ख़तरे का संकेत।"}},
 {id:"premature",i:"🌱",t:{en:"Born early (premature)",hi:"समय से पहले जन्म"},
  do:{en:"Use corrected age for milestones until about 2 years: subtract the weeks born early. Keep all follow-up visits, including eyes and hearing.",hi:"लगभग 2 साल तक पड़ावों के लिए सुधरी उम्र देखें: जितने हफ़्ते पहले जन्म हुआ, उतने घटाएँ। आँख और कान समेत सभी फ़ॉलो-अप मुलाक़ातें करें।"},
  avoid:{en:"Comparing with full-term babies of the same birthday.",hi:"उसी दिन जन्मे पूरे समय वाले बच्चों से तुलना।"},
  doc:{en:"Vaccines go by actual age, not corrected age, unless your doctor says otherwise.",hi:"टीके असली उम्र के हिसाब से लगते हैं, सुधरी उम्र से नहीं, जब तक डॉक्टर अलग न कहें।"}}
];

/* ---------- Medicine reference ----------
   Weight-based figures are for checking a dose the doctor has advised. They are not a prescription. */
const MEDREF = [
 {id:"pcm", i:"🌡️", n:{en:"Paracetamol",hi:"पैरासिटामोल"}, calc:true,
  mgkg:15, gapH:4, maxDoses:4, maxMgKgDay:60, minMonths:3,
  forms:[{mgml:100, n:"Drops 100 mg/ml"},{mgml:24, n:"Syrup 120 mg/5 ml"},{mgml:25, n:"Syrup 125 mg/5 ml"},{mgml:50, n:"Syrup 250 mg/5 ml"}],
  use:{en:"Fever with discomfort, or pain.",hi:"तकलीफ़ वाला बुख़ार, या दर्द।"},
  note:{en:"Usual reference: 15 mg per kg per dose, every 4 to 6 hours, no more than 4 doses or 60 mg per kg in 24 hours. Under 3 months, any fever needs a doctor first.",hi:"सामान्य संदर्भ: हर ख़ुराक 15 mg प्रति किलो, हर 4 से 6 घंटे, 24 घंटे में 4 ख़ुराक या 60 mg प्रति किलो से ज़्यादा नहीं। 3 महीने से छोटे बच्चे को कोई भी बुख़ार हो तो पहले डॉक्टर।"},
  src:"https://www.pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/MedicationMonographs/Paracetamol.pdf"},
 {id:"ibu", i:"💊", n:{en:"Ibuprofen",hi:"आइबुप्रोफ़ेन"}, calc:true,
  mgkg:10, gapH:6, maxDoses:4, maxMgKgDay:40, minMonths:6,
  forms:[{mgml:20, n:"Suspension 100 mg/5 ml"},{mgml:40, n:"Drops 50 mg/1.25 ml"}],
  use:{en:"Fever or pain, when the doctor prefers it.",hi:"बुख़ार या दर्द, जब डॉक्टर इसे बेहतर समझें।"},
  note:{en:"Usual reference: 10 mg per kg per dose, every 6 to 8 hours, no more than 40 mg per kg in 24 hours. Not under 6 months without a doctor. Avoid if the child is dehydrated, vomiting, or not drinking.",hi:"सामान्य संदर्भ: हर ख़ुराक 10 mg प्रति किलो, हर 6 से 8 घंटे, 24 घंटे में 40 mg प्रति किलो से ज़्यादा नहीं। 6 महीने से छोटे को डॉक्टर के बिना नहीं। बच्चे में पानी की कमी, उल्टी या कुछ न पीने पर न दें।"},
  src:"https://www.healthlinkbc.ca/healthwise/ibuprofen-use-young-children"},
 {id:"ors", i:"🥤", n:{en:"ORS",hi:"ORS"},
  use:{en:"Loose motions, to prevent dehydration.",hi:"दस्त में, पानी की कमी रोकने के लिए।"},
  note:{en:"After each loose stool: up to 2 years, 50 to 100 ml; 2 years and older, 100 to 200 ml. Small sips from a cup. If they vomit, wait 10 minutes and continue slowly (WHO).",hi:"हर दस्त के बाद: 2 साल तक 50 से 100 ml; 2 साल और ऊपर 100 से 200 ml। कप से छोटे घूँट। उल्टी हो तो 10 मिनट रुककर धीरे-धीरे दें (WHO)।"},
  src:"https://www.ncbi.nlm.nih.gov/books/NBK143745/"},
 {id:"zinc", i:"⚪", n:{en:"Zinc (with diarrhoea)",hi:"ज़िंक (दस्त में)"},
  use:{en:"Alongside ORS in diarrhoea.",hi:"दस्त में ORS के साथ।"},
  note:{en:"Under 6 months: 10 mg a day. 6 months and older: 20 mg a day. For 10 to 14 days (WHO).",hi:"6 महीने से कम: रोज़ 10 mg। 6 महीने और ऊपर: रोज़ 20 mg। 10 से 14 दिन (WHO)।"},
  src:"https://www.who.int/tools/elena/interventions/zinc-diarrhoea"},
 {id:"alb", i:"🪱", n:{en:"Albendazole (deworming)",hi:"एल्बेंडाज़ोल (पेट के कीड़े)"},
  use:{en:"Routine deworming from 1 year, as in National Deworming Day.",hi:"1 साल से नियमित कृमि-नाशन, राष्ट्रीय कृमि मुक्ति दिवस की तरह।"},
  note:{en:"1 to 2 years: half a 400 mg tablet (200 mg). 2 years and older: one 400 mg tablet. Crush and mix with water for young children.",hi:"1 से 2 साल: 400 mg की आधी गोली (200 mg)। 2 साल और ऊपर: 400 mg की एक गोली। छोटे बच्चों के लिए पीसकर पानी में मिलाएँ।"},
  src:"https://en.vikaspedia.in/viewcontent/health/sanitation-and-hygiene/deworming-in-children"},
 {id:"saline", i:"👃", n:{en:"Saline nose drops",hi:"नमक-पानी की नाक की बूँदें"},
  use:{en:"Blocked nose, especially before feeds and sleep.",hi:"बंद नाक, ख़ासकर दूध और नींद से पहले।"},
  note:{en:"A few drops in each nostril. Safe at any age.",hi:"हर नथुने में कुछ बूँदें। किसी भी उम्र में सुरक्षित।"}}
];
const NEVER_GIVE = [
  {en:"Aspirin to children", hi:"बच्चों को एस्पिरिन"},
  {en:"Cough-and-cold syrups to children under 4, unless the doctor prescribes them", hi:"4 साल से छोटे बच्चों को खाँसी-ज़ुकाम के सिरप, जब तक डॉक्टर न लिखें"},
  {en:"Leftover antibiotics, or antibiotics without a prescription", hi:"बची हुई एंटीबायोटिक, या बिना पर्चे के एंटीबायोटिक"},
  {en:"Adult tablets cut into pieces", hi:"बड़ों की गोलियाँ तोड़कर"},
  {en:"Honey under 1 year", hi:"1 साल से पहले शहद"},
  {en:"Two medicines that contain paracetamol at the same time (check combination syrups)", hi:"एक साथ दो ऐसी दवाएँ जिनमें पैरासिटामोल हो (मिली-जुली दवाओं का लेबल देखें)"}
];

/* Play for babies under 1 year */
PLAY.push(
  {id:"i1", a:[0,6], e:1, m:5, i:"👀", t:{en:"Face to face", hi:"आमने-सामने"},
   s:{en:"Hold your baby about a foot from your face. Smile, stick out your tongue, make soft sounds, then wait. Babies try to copy and answer.", hi:"बच्चे को अपने चेहरे से लगभग एक फ़ुट दूर रखें। मुस्कुराएँ, जीभ दिखाएँ, धीमी आवाज़ें निकालें, फिर रुकें। बच्चे नकल करने और जवाब देने की कोशिश करते हैं।"},
   tip:{en:"When they coo, coo back. That's a conversation.", hi:"वो गुनगुनाएँ तो आप भी गुनगुनाएँ। यही बातचीत है।"}},
  {id:"i2", a:[1,6], e:1, m:5, i:"🤸", t:{en:"Tummy time", hi:"पेट के बल समय"},
   s:{en:"While awake and watched, lay your baby on their tummy on a firm mat. Lie down facing them and talk. Start with a few minutes, a few times a day.", hi:"जागते हुए और नज़र में रखकर बच्चे को सख़्त चटाई पर पेट के बल लिटाएँ। आप सामने लेटकर बातें करें। दिन में कुछ बार, कुछ मिनट से शुरू करें।"},
   tip:{en:"Always on the back for sleep.", hi:"सोते समय हमेशा पीठ के बल।"}},
  {id:"i3", a:[3,11], e:1, m:5, i:"🪇", t:{en:"Rattle and reach", hi:"झुनझुना पकड़ो"},
   s:{en:"Shake a rattle or a closed steel dabba with a few dal grains inside (lid taped shut) to one side, then the other. Let them reach and grab.", hi:"झुनझुना या अंदर कुछ दाने डालकर टेप से बंद स्टील का डिब्बा एक तरफ़, फिर दूसरी तरफ़ हिलाएँ। बच्चे को हाथ बढ़ाकर पकड़ने दें।"},
   tip:{en:"Name it: \"Jhunjhuna! Shake shake!\"", hi:"नाम लें: \"झुनझुना! छन-छन!\""}},
  {id:"i4", a:[6,11], e:1, m:5, i:"🙈", t:{en:"Where did it go?", hi:"कहाँ गया?"},
   s:{en:"Cover a toy with a cloth while they watch, then ask \"Kahan gaya?\" Help them pull the cloth away. Celebrate the find.", hi:"बच्चे के सामने खिलौने को कपड़े से ढकें, पूछें \"कहाँ गया?\" कपड़ा हटाने में मदद करें। मिलने पर ख़ुशी मनाएँ।"},
   tip:{en:"This teaches that things exist even when hidden, which also eases separation worries later.", hi:"इससे सीखते हैं कि छिपी चीज़ भी मौजूद रहती है, जिससे बाद में अलग होने की घबराहट भी कम होती है।"}}
);
