/* Aanchal content, part 3: food, behaviour, sick day, emergency. */

// Ingredients for the grocery list
const ING = {
  poha:{en:"Poha",hi:"पोहा"}, suji:{en:"Suji (rava)",hi:"सूजी"}, besan:{en:"Besan",hi:"बेसन"}, moong:{en:"Moong dal",hi:"मूंग दाल"},
  toor:{en:"Toor dal",hi:"अरहर दाल"}, chanadal:{en:"Chana dal",hi:"चना दाल"}, ragi:{en:"Ragi flour",hi:"रागी आटा"}, bajra:{en:"Bajra",hi:"बाजरा"},
  daliya:{en:"Daliya",hi:"दलिया"}, oats:{en:"Oats",hi:"ओट्स"}, rice:{en:"Rice",hi:"चावल"}, atta:{en:"Wheat atta",hi:"गेहूँ का आटा"},
  bread:{en:"Bread",hi:"ब्रेड"}, idli:{en:"Idli/dosa batter",hi:"इडली/डोसा घोल"}, rajma:{en:"Rajma",hi:"राजमा"}, chole:{en:"Kabuli chana",hi:"काबुली चना"},
  sprouts:{en:"Moong sprouts",hi:"अंकुरित मूंग"}, soya:{en:"Soya chunks",hi:"सोया बड़ी"}, milk:{en:"Milk",hi:"दूध"}, curd:{en:"Curd",hi:"दही"},
  paneer:{en:"Paneer",hi:"पनीर"}, ghee:{en:"Ghee",hi:"घी"}, egg:{en:"Eggs",hi:"अंडे"}, chicken:{en:"Chicken",hi:"चिकन"},
  fish:{en:"Fish (boneless)",hi:"मछली (बिना काँटे)"}, keema:{en:"Mutton keema",hi:"मटन कीमा"}, banana:{en:"Bananas",hi:"केले"}, fruit:{en:"Seasonal fruit",hi:"मौसमी फल"},
  apple:{en:"Apples or pears",hi:"सेब या नाशपाती"}, spinach:{en:"Spinach",hi:"पालक"}, methi:{en:"Methi",hi:"मेथी"}, lauki:{en:"Lauki",hi:"लौकी"},
  carrot:{en:"Carrots",hi:"गाजर"}, peas:{en:"Peas",hi:"मटर"}, tomato:{en:"Tomatoes",hi:"टमाटर"}, onion:{en:"Onions",hi:"प्याज़"},
  potato:{en:"Potatoes",hi:"आलू"}, sweetpotato:{en:"Sweet potato",hi:"शकरकंद"}, mixveg:{en:"Mixed vegetables",hi:"मिली-जुली सब्ज़ियाँ"}, lemon:{en:"Lemons",hi:"नींबू"}
};

// d: diet tags it suits. v=veg, e=egg, n=non-veg, j=Jain. f=iron-rich, t=good for tiffin. s=slot: b breakfast, m main meal, k snack
const MEALS = [
  {id:"b1",s:"b",d:"ven",t:1,i:["poha","peas","carrot","onion"],n:{en:"Vegetable poha",hi:"सब्ज़ी वाला पोहा"},x:{en:"Skip whole peanuts under 4 years.",hi:"4 साल से छोटे बच्चे के लिए साबुत मूंगफली न डालें।"}},
  {id:"b2",s:"b",d:"ven",t:1,i:["suji","carrot","peas","onion"],n:{en:"Vegetable upma",hi:"सब्ज़ी वाला उपमा"}},
  {id:"b3",s:"b",d:"venj",t:1,f:1,i:["besan","spinach","tomato"],n:{en:"Palak besan chilla",hi:"पालक-बेसन चीला"}},
  {id:"b4",s:"b",d:"venj",t:1,f:1,i:["moong","paneer"],n:{en:"Moong dal chilla with paneer",hi:"पनीर वाला मूंग दाल चीला"}},
  {id:"b5",s:"b",d:"venj",f:1,i:["ragi","milk","banana"],n:{en:"Ragi porridge with mashed banana",hi:"केले वाली रागी खीर (बिना चीनी)"},x:{en:"Banana gives sweetness. No added sugar under 2.",hi:"मिठास केले से। 2 साल से पहले ऊपर से चीनी नहीं।"}},
  {id:"b6",s:"b",d:"ven",t:1,i:["idli","toor","mixveg"],n:{en:"Idli with sambar",hi:"इडली-सांभर"}},
  {id:"b7",s:"b",d:"ven",i:["daliya","mixveg","ghee"],n:{en:"Vegetable daliya",hi:"सब्ज़ी वाला दलिया"}},
  {id:"b8",s:"b",d:"en",t:1,f:1,i:["egg","tomato","onion","atta"],n:{en:"Egg bhurji with soft roti",hi:"अंडा भुर्जी और नरम रोटी"}},
  {id:"b9",s:"b",d:"en",f:1,i:["egg","bread"],n:{en:"Mashed boiled egg on toast",hi:"टोस्ट पर मसला उबला अंडा"}},
  {id:"b10",s:"b",d:"venj",t:1,i:["paneer","atta"],n:{en:"Small paneer paratha",hi:"छोटा पनीर पराठा"}},
  {id:"b11",s:"b",d:"en",i:["oats","banana","egg","milk"],n:{en:"Banana oats pancake (no sugar)",hi:"केला-ओट्स पैनकेक (बिना चीनी)"}},
  {id:"b12",s:"b",d:"ven",t:1,i:["idli","tomato","carrot","onion"],n:{en:"Vegetable uttapam",hi:"सब्ज़ी उत्तपम"}},
  {id:"b13",s:"b",d:"venj",t:1,f:1,i:["atta","methi","curd"],n:{en:"Methi thepla with curd",hi:"मेथी थेपला और दही"}},
  {id:"m1",s:"m",d:"venj",i:["rice","moong","ghee","lauki"],n:{en:"Moong dal khichdi with ghee",hi:"घी वाली मूंग दाल खिचड़ी"}},
  {id:"m2",s:"m",d:"ven",i:["toor","rice","ghee","lauki"],n:{en:"Dal chawal with lauki",hi:"लौकी वाली दाल-चावल"}},
  {id:"m3",s:"m",d:"venj",f:1,i:["moong","spinach","rice","lemon"],n:{en:"Palak dal with rice",hi:"पालक दाल-चावल"},x:{en:"A squeeze of lemon helps iron absorb.",hi:"नींबू निचोड़ने से आयरन बेहतर सोखता है।"}},
  {id:"m4",s:"m",d:"ven",f:1,i:["rajma","rice","tomato"],n:{en:"Rajma chawal (rajma mashed)",hi:"राजमा-चावल (राजमा मसलकर)"},x:{en:"Mash beans well under 3 years.",hi:"3 साल से छोटे बच्चे के लिए राजमा अच्छे से मसलें।"}},
  {id:"m5",s:"m",d:"ven",f:1,i:["chole","tomato","atta"],n:{en:"Mashed chole with soft roti",hi:"मसले छोले और नरम रोटी"}},
  {id:"m6",s:"m",d:"venj",t:1,i:["rice","curd"],n:{en:"Curd rice",hi:"दही-चावल"}},
  {id:"m7",s:"m",d:"ven",t:1,i:["rice","lemon","peas"],n:{en:"Soft lemon rice (no peanuts)",hi:"नरम नींबू चावल (बिना मूंगफली)"}},
  {id:"m8",s:"m",d:"venj",t:1,i:["paneer","tomato","atta"],n:{en:"Paneer bhurji with roti",hi:"पनीर भुर्जी और रोटी"}},
  {id:"m9",s:"m",d:"ven",i:["potato","peas","tomato","atta"],n:{en:"Aloo matar with soft roti",hi:"आलू-मटर और नरम रोटी"}},
  {id:"m10",s:"m",d:"ven",t:1,i:["rice","mixveg","curd"],n:{en:"Vegetable pulao with raita",hi:"सब्ज़ी पुलाव और रायता"}},
  {id:"m11",s:"m",d:"n",f:1,i:["chicken","rice","moong"],n:{en:"Chicken khichdi",hi:"चिकन खिचड़ी"},x:{en:"Shred chicken finely, no bones.",hi:"चिकन बारीक़ करें, हड्डी बिल्कुल नहीं।"}},
  {id:"m12",s:"m",d:"n",f:1,i:["fish","rice","tomato"],n:{en:"Mild fish curry with rice",hi:"हल्की मछली करी और चावल"},x:{en:"Check every bite for bones.",hi:"हर कौर में काँटा जाँचें।"}},
  {id:"m13",s:"m",d:"en",f:1,i:["egg","tomato","rice"],n:{en:"Egg curry with rice",hi:"अंडा करी और चावल"}},
  {id:"m14",s:"m",d:"n",f:1,i:["keema","tomato","atta"],n:{en:"Soft keema with roti",hi:"नरम कीमा और रोटी"}},
  {id:"m15",s:"m",d:"venj",i:["chanadal","lauki","rice"],n:{en:"Lauki chana dal with rice",hi:"लौकी-चना दाल और चावल"}},
  {id:"m16",s:"m",d:"ven",i:["toor","mixveg","rice"],n:{en:"Sambar rice",hi:"सांभर-चावल"}},
  {id:"m17",s:"m",d:"venj",t:1,f:1,i:["atta","spinach","curd"],n:{en:"Palak paratha with curd",hi:"पालक पराठा और दही"}},
  {id:"m18",s:"m",d:"ven",f:1,i:["soya","rice","mixveg"],n:{en:"Soya pulao (chunks cut small)",hi:"सोया पुलाव (बड़ी छोटी काटकर)"}},
  {id:"m19",s:"m",d:"venj",i:["besan","curd","rice"],n:{en:"Kadhi chawal",hi:"कढ़ी-चावल"}},
  {id:"m20",s:"m",d:"venj",f:1,i:["bajra","moong","ghee"],n:{en:"Bajra moong khichdi",hi:"बाजरा-मूंग खिचड़ी"}},
  {id:"k1",s:"k",d:"venj",t:1,i:["fruit"],n:{en:"Soft fruit pieces (banana, papaya, mango)",hi:"नरम फल के टुकड़े (केला, पपीता, आम)"}},
  {id:"k2",s:"k",d:"venj",t:1,i:["besan","curd"],n:{en:"Dhokla",hi:"ढोकला"}},
  {id:"k3",s:"k",d:"ven",i:["sweetpotato"],n:{en:"Roasted shakarkandi",hi:"भुनी शकरकंद"}},
  {id:"k4",s:"k",d:"ven",f:1,i:["sprouts","tomato","lemon"],n:{en:"Cooked sprouts, mashed",hi:"पके अंकुरित मूंग, मसलकर"}},
  {id:"k5",s:"k",d:"venj",i:["curd","fruit"],n:{en:"Curd with fruit",hi:"फल वाला दही"}},
  {id:"k6",s:"k",d:"venj",t:1,i:["apple"],n:{en:"Steamed apple or pear slices",hi:"भाप में पके सेब या नाशपाती के टुकड़े"},x:{en:"Raw hard apple is a choking risk under 4.",hi:"4 साल से छोटे बच्चे के लिए कच्चा सख़्त सेब ख़तरनाक है।"}},
  {id:"k7",s:"k",d:"en",t:1,f:1,i:["egg"],n:{en:"Boiled egg, chopped",hi:"उबला अंडा, कटा हुआ"}},
  {id:"k8",s:"k",d:"venj",i:["tomato","lauki","carrot"],n:{en:"Vegetable soup",hi:"सब्ज़ियों का सूप"}},
  {id:"k9",s:"k",d:"ven",t:1,i:["idli","ghee"],n:{en:"Mini idli with ghee",hi:"घी वाली छोटी इडली"}}
];

const FOODRULES = [
  {en:"No added sugar before age 2: skip biscuits, cakes, packaged juices and cold drinks (ICMR-NIN 2024).", hi:"2 साल से पहले ऊपर से चीनी नहीं: बिस्किट, केक, पैकेट जूस और कोल्ड ड्रिंक न दें (ICMR-NIN 2024)।"},
  {en:"Cook one pot for the family. Take the toddler's share out before chilli and extra salt go in.", hi:"पूरे परिवार का खाना एक साथ बनाएँ। मिर्च और ज़्यादा नमक डालने से पहले बच्चे का हिस्सा निकाल लें।"},
  {en:"Iron at most meals: dals, rajma, chana, ragi, bajra, green leaves, eggs, meat or fish. Add lemon, tomato or amla to help it absorb.", hi:"ज़्यादातर खानों में आयरन: दालें, राजमा, चना, रागी, बाजरा, हरी पत्तियाँ, अंडा, मीट या मछली। नींबू, टमाटर या आँवला मिलाने से आयरन बेहतर सोखता है।"},
  {en:"Milk is a food, not a meal replacement. Lots of milk can fill a toddler up and push out iron-rich food. Ask your doctor how much is right.", hi:"दूध खाना है, खाने की जगह नहीं। बहुत ज़्यादा दूध से पेट भर जाता है और आयरन वाला खाना छूट जाता है। सही मात्रा डॉक्टर से पूछें।"},
  {en:"Offer, don't force. Put a small amount of a new food next to a familiar one, again and again. Many tries are normal.", hi:"परोसें, ज़बरदस्ती न करें। नई चीज़ थोड़ी सी, जानी-पहचानी चीज़ के साथ, बार-बार दें। कई बार कोशिश लगना आम है।"},
  {en:"Eat together when you can, without screens at the table.", hi:"जब हो सके साथ खाएँ, खाने पर स्क्रीन नहीं।"}
];

const CHOKING = [
  {en:"Under 4 years, avoid: popcorn, whole nuts and seeds, hard or sticky sweets, chewing gum, raw hard carrot or apple, whole grapes, cherry tomatoes and whole corn kernels.", hi:"4 साल से कम उम्र में न दें: पॉपकॉर्न, साबुत मेवे और बीज, सख़्त या चिपचिपी टॉफ़ी, च्युइंग गम, कच्ची सख़्त गाजर या सेब, साबुत अंगूर, चेरी टमाटर और साबुत भुट्टे के दाने।"},
  {en:"Cut grapes and cherry tomatoes lengthwise into quarters. Cut sausages into thin strips, never coins.", hi:"अंगूर और चेरी टमाटर लंबाई में चार हिस्सों में काटें। सॉसेज पतली पट्टियों में काटें, गोल टुकड़ों में कभी नहीं।"},
  {en:"Remove every bone from fish and chicken. Mash whole beans and chana for younger toddlers.", hi:"मछली और चिकन से हर हड्डी-काँटा निकालें। छोटे बच्चों के लिए राजमा-चना मसलें।"},
  {en:"Spread nut butters thinly. Never give a spoonful.", hi:"मूंगफली का मक्खन पतला लगाएँ। चम्मच भरकर कभी नहीं।"},
  {en:"Always sit to eat. No eating while running, lying down or in a moving vehicle.", hi:"हमेशा बैठकर खिलाएँ। दौड़ते, लेटे हुए या चलती गाड़ी में नहीं।"}
];

// Behaviour SOS
const BEHAVE = [
  {id:"tantrum", i:"🌪️", t:{en:"Tantrum",hi:"ज़िद और रोना-धोना"},
   now:{en:"Stay close and calm. Keep them safe. Say little: \"You're very angry. I'm here.\" Wait it out. Don't bargain mid-storm.",hi:"पास रहें और शांत रहें। बच्चे को सुरक्षित रखें। कम बोलें: \"तुम्हें बहुत ग़ुस्सा आ रहा है। मैं यहीं हूँ।\" तूफ़ान गुज़रने दें। बीच में सौदेबाज़ी न करें।"},
   later:{en:"Once calm, hug and name it: \"You wanted the phone and it was hard to stop.\" Notice triggers: hunger, tiredness, transitions. Give a 5-minute warning before changes.",hi:"शांत होने पर गले लगाएँ और नाम दें: \"तुम्हें फ़ोन चाहिए था और रुकना मुश्किल था।\" कारण पहचानें: भूख, थकान, बदलाव। बदलाव से 5 मिनट पहले बता दें।"},
   avoid:{en:"Hitting, shouting back, or giving in to end it. Each teaches that tantrums work.",hi:"मारना, पलटकर चिल्लाना या चुप कराने के लिए बात मान लेना। इससे बच्चा सीखता है कि ज़िद काम करती है।"}},
  {id:"biting", i:"🦷", t:{en:"Biting",hi:"काटना"},
   now:{en:"Calmly say \"No biting. Biting hurts.\" Move them away. Give your attention to the child who was bitten first.",hi:"शांति से कहें \"काटना नहीं। काटने से दर्द होता है।\" बच्चे को हटा लें। पहले उस बच्चे पर ध्यान दें जिसे काटा गया।"},
   later:{en:"Toddlers bite when they lack words, are teething or are overwhelmed. Teach a phrase like \"Stop!\" or \"Mine!\". Offer a teether if teeth are coming.",hi:"बच्चे काटते हैं जब शब्द नहीं मिलते, दाँत आ रहे हों या घबराहट हो। \"रुको!\" या \"मेरा!\" जैसे शब्द सिखाएँ। दाँत आ रहे हों तो टीदर दें।"},
   avoid:{en:"Biting back \"to show how it feels\". It teaches the opposite.",hi:"\"दर्द समझाने\" के लिए वापस काटना। इससे उल्टी सीख मिलती है।"}},
  {id:"hitting", i:"✋", t:{en:"Hitting",hi:"मारना"},
   now:{en:"Gently hold their hand. \"I won't let you hit. You can stamp your feet or squeeze this pillow.\"",hi:"धीरे से हाथ पकड़ें। \"मैं मारने नहीं दूँगी। तुम पैर पटक सकते हो या ये तकिया दबा सकते हो।\""},
   later:{en:"Practise other ways to show anger when calm: stamping, a cross face, saying \"I'm angry\". Praise them when they use words.",hi:"शांत समय में ग़ुस्सा दिखाने के दूसरे तरीक़े सिखाएँ: पैर पटकना, नाराज़ चेहरा, \"मुझे ग़ुस्सा है\" कहना। शब्द इस्तेमाल करें तो तारीफ़ करें।"},
   avoid:{en:"Smacking. It models hitting and WHO guidance links harsh punishment to more behaviour problems.",hi:"थप्पड़। इससे मारना ही सिखता है, और WHO के अनुसार सख़्त सज़ा से व्यवहार की दिक़्क़तें बढ़ती हैं।"}},
  {id:"sleep", i:"🌙", t:{en:"Bedtime battles",hi:"सोने से पहले झगड़ा"},
   now:{en:"Lights low, voice low. Offer two choices: \"This book or that one?\" Sit nearby quietly rather than arguing.",hi:"बत्ती धीमी, आवाज़ धीमी। दो विकल्प दें: \"ये किताब या वो?\" बहस की जगह चुपचाप पास बैठें।"},
   later:{en:"Same routine every night: bath, clothes, brush, book, song, lights off. Screens off an hour before bed. Evening outdoor light helps.",hi:"हर रात एक जैसी दिनचर्या: नहाना, कपड़े, ब्रश, किताब, लोरी, बत्ती बंद। सोने से एक घंटा पहले स्क्रीन बंद। शाम की बाहर की रोशनी मदद करती है।"},
   avoid:{en:"Phone videos to fall asleep, and changing the plan every night.",hi:"सुलाने के लिए फ़ोन पर वीडियो, और हर रात नया तरीक़ा।"}},
  {id:"eating", i:"🥣", t:{en:"Won't eat",hi:"खाना नहीं खाता/खाती"},
   now:{en:"Take the plate away calmly after 20 to 30 minutes. No chasing with the bowl, no phone to distract.",hi:"20-30 मिनट बाद शांति से थाली हटा दें। कटोरी लेकर पीछे न भागें, फ़ोन दिखाकर न खिलाएँ।"},
   later:{en:"You decide what and when. They decide how much. Fixed meal and snack times, small portions, one familiar food on every plate.",hi:"क्या और कब, ये आप तय करें। कितना, ये बच्चा तय करे। खाने और नाश्ते का तय समय, छोटी मात्रा, हर थाली में एक जानी-पहचानी चीज़।"},
   avoid:{en:"Bribing with sweets, or milk and biscuits instead of meals. Talk to your doctor if weight drops or energy is low.",hi:"मिठाई का लालच, या खाने की जगह दूध-बिस्किट। वज़न घटे या बच्चा सुस्त रहे तो डॉक्टर से बात करें।"}},
  {id:"dropoff", i:"🎒", t:{en:"Daycare drop-off tears",hi:"डे-केयर छोड़ते समय रोना"},
   now:{en:"Short, warm, confident goodbye: a hug, \"I'll come after your nap\", then leave. Hand over to one familiar teacher.",hi:"छोटा, प्यार भरा, भरोसेमंद अलविदा: गले लगाएँ, \"सोने के बाद आऊँगी\", फिर चली जाएँ। किसी एक जानी-पहचानी टीचर को सौंपें।"},
   later:{en:"Same goodbye ritual daily. Ask the daycare how long the crying lasts. Most children settle within minutes once the parent leaves.",hi:"रोज़ एक जैसा अलविदा। डे-केयर से पूछें कि रोना कितनी देर चला। ज़्यादातर बच्चे माँ-पापा के जाने के कुछ मिनट में शांत हो जाते हैं।"},
   avoid:{en:"Sneaking away, or coming back in after you've said bye. Both make the next day harder.",hi:"चुपके से निकल जाना, या अलविदा के बाद फिर अंदर आना। दोनों से अगला दिन और मुश्किल होता है।"}},
  {id:"potty", i:"🚽", t:{en:"Potty training",hi:"पॉटी ट्रेनिंग"},
   now:{en:"An accident? Say \"Oops, wee goes in the potty\" and clean up without fuss.",hi:"गलती हो गई? कहें \"अरे, सू-सू पॉटी में करते हैं\" और बिना हंगामे साफ़ करें।"},
   later:{en:"Start when they show signs: dry for two hours, tell you about a wet nappy, interested in the toilet. Most children manage between 2 and 3 years. Offer the potty after meals and waking. Tell every caregiver the same words and plan.",hi:"तब शुरू करें जब संकेत दिखें: दो घंटे सूखा रहना, गीले डायपर के बारे में बताना, टॉयलेट में रुचि। ज़्यादातर बच्चे 2 से 3 साल के बीच सीखते हैं। खाने और उठने के बाद पॉटी पर बिठाएँ। सभी देखभाल करने वालों को एक जैसे शब्द और तरीक़ा बताएँ।"},
   avoid:{en:"Scolding, punishing accidents, or starting during big changes (new sibling, new daycare).",hi:"डाँटना, गलती पर सज़ा, या बड़े बदलाव (नया भाई-बहन, नया डे-केयर) के समय शुरू करना।"}},
  {id:"sibling", i:"👶", t:{en:"New baby at home",hi:"घर में नया बच्चा"},
   now:{en:"When they act out, give 10 minutes of only-them time. \"You're my big one. This is our special time.\"",hi:"जब बच्चा परेशान करे, 10 मिनट सिर्फ़ उसके लिए दें। \"तुम मेरे बड़े बच्चे हो। ये हमारा ख़ास समय है।\""},
   later:{en:"Let them help in small ways: fetch a nappy, sing to the baby. Expect some baby-talk or regression. It passes.",hi:"छोटी मदद लें: डायपर लाना, बच्चे को गाना सुनाना। थोड़ा तुतलाना या पीछे जाना हो सकता है। ये गुज़र जाता है।"},
   avoid:{en:"\"You're big now, stop crying.\" They need more comfort, not less, right now.",hi:"\"अब तुम बड़े हो, रोना बंद करो।\" इस समय उन्हें ज़्यादा प्यार चाहिए, कम नहीं।"}},
  {id:"screenoff", i:"📵", t:{en:"Meltdown when screen goes off",hi:"स्क्रीन बंद करने पर हंगामा"},
   now:{en:"Name it, hold the limit: \"You're sad it ended. Now it's time for bath.\" Move to the next thing together.",hi:"भावना का नाम लें, सीमा पर टिके रहें: \"तुम दुःखी हो कि ख़त्म हो गया। अब नहाने का समय है।\" साथ में अगले काम पर चलें।"},
   later:{en:"Agree the end before you start: \"Two episodes, then bath.\" Use a timer the child can see. Keep screens out of meals and bedtime.",hi:"शुरू करने से पहले अंत तय करें: \"दो एपिसोड, फिर नहाना।\" ऐसा टाइमर लगाएँ जो बच्चा देख सके। खाने और सोने के समय स्क्रीन नहीं।"},
   avoid:{en:"Using the screen to calm every upset. IAP advises no screens under 2 and at most an hour a day from 2 to 5.",hi:"हर परेशानी में स्क्रीन से शांत करना। IAP के अनुसार 2 साल से पहले स्क्रीन नहीं, 2 से 5 साल तक दिन में अधिकतम एक घंटा।"}},
  {id:"no", i:"🙅", t:{en:"\"No!\" to everything",hi:"हर बात पर \"नहीं!\""},
   now:{en:"Offer two choices you're happy with: \"Red shirt or blue shirt?\" instead of \"Wear your shirt.\"",hi:"दो ऐसे विकल्प दें जो आपको मंज़ूर हों: \"कमीज़ पहनो\" की जगह \"लाल कमीज़ या नीली?\""},
   later:{en:"Saying no is how toddlers learn they are separate people. Pick your battles: safety and health are firm, the rest can bend.",hi:"\"नहीं\" कहकर बच्चे सीखते हैं कि वो अलग इंसान हैं। लड़ाइयाँ चुनें: सुरक्षा और सेहत पर पक्का रहें, बाक़ी में ढील दें।"},
   avoid:{en:"Turning every request into a power fight.",hi:"हर बात को ज़िद की लड़ाई बनाना।"}}
];

// Sick-day co-pilot. Draft rules: to be reviewed by a paediatrician.
const TRIAGE = {
  red:{t:{en:"Go to emergency now (call 112 or 108)",hi:"अभी इमरजेंसी जाएँ (112 या 108 पर कॉल करें)"}, items:[
    {en:"Struggling to breathe, very fast breathing, or the chest pulls in with each breath",hi:"साँस लेने में बहुत तकलीफ़, बहुत तेज़ साँस, या हर साँस पर छाती अंदर धँसना"},
    {en:"Lips or face look blue or grey",hi:"होंठ या चेहरा नीला या धूसर दिखना"},
    {en:"A fit (convulsion), or very hard to wake, floppy or unresponsive",hi:"दौरा पड़ना, या जगाना बहुत मुश्किल, ढीला पड़ना या जवाब न देना"},
    {en:"Cannot drink at all, or vomits everything",hi:"कुछ भी पी न पाना, या सब कुछ उल्टी कर देना"},
    {en:"Signs of severe dehydration: no urine for 8 hours or more, no tears, sunken eyes, very sleepy",hi:"गंभीर पानी की कमी: 8 घंटे या ज़्यादा पेशाब नहीं, आँसू नहीं, धँसी आँखें, बहुत सुस्ती"},
    {en:"Fever with a stiff neck, or a rash that does not fade when you press a glass on it",hi:"बुख़ार के साथ गर्दन अकड़ना, या ऐसे दाने जो गिलास दबाने पर फीके न हों"},
    {en:"Swallowed a button battery, magnet, medicine or chemical",hi:"बटन बैटरी, चुंबक, दवा या केमिकल निगल लिया"},
    {en:"Head injury followed by vomiting, unusual sleepiness or confusion",hi:"सिर पर चोट के बाद उल्टी, असामान्य नींद या उलझन"},
    {en:"Bleeding that won't stop with pressure, or a serious burn",hi:"दबाने पर भी न रुकने वाला ख़ून, या गंभीर जलना"}
  ]},
  amber:{t:{en:"See a doctor today",hi:"आज ही डॉक्टर को दिखाएँ"}, items:[
    {en:"Fever lasting more than 2 days, or fever that keeps coming back",hi:"2 दिन से ज़्यादा बुख़ार, या बार-बार लौटता बुख़ार"},
    {en:"Breathing faster than usual, or a cough with noisy breathing",hi:"सामान्य से तेज़ साँस, या आवाज़ वाली साँस के साथ खाँसी"},
    {en:"Ear pain or fluid from the ear",hi:"कान में दर्द या कान से पानी"},
    {en:"Diarrhoea with blood, or many watery stools in a day",hi:"ख़ून वाले दस्त, या दिन में कई बार पानी जैसे दस्त"},
    {en:"Drinking or eating much less than normal, or fewer wet nappies",hi:"सामान्य से बहुत कम खाना-पीना, या कम गीले डायपर"},
    {en:"Pain or crying while passing urine",hi:"पेशाब करते समय दर्द या रोना"},
    {en:"A cough lasting more than 2 weeks",hi:"2 हफ़्ते से ज़्यादा खाँसी"},
    {en:"Your gut says something is wrong. Trust it.",hi:"आपका मन कहे कि कुछ ठीक नहीं है। उस पर भरोसा करें।"}
  ]},
  green:{t:{en:"Care at home and watch",hi:"घर पर देखभाल करें और नज़र रखें"}, items:[
    {en:"Plenty of fluids, small and often. For diarrhoea, give ORS and ask your doctor about zinc.",hi:"थोड़ा-थोड़ा, बार-बार तरल दें। दस्त में ORS दें और ज़िंक के बारे में डॉक्टर से पूछें।"},
    {en:"Light clothes and rest. Fever itself helps fight infection.",hi:"हल्के कपड़े और आराम। बुख़ार ख़ुद संक्रमण से लड़ने में मदद करता है।"},
    {en:"Give fever medicine only at the dose your doctor has advised for this child. Log each dose here so no one repeats it.",hi:"बुख़ार की दवा सिर्फ़ उतनी दें जितनी डॉक्टर ने इस बच्चे के लिए बताई है। हर ख़ुराक यहाँ दर्ज करें ताकि कोई दोबारा न दे।"},
    {en:"Check the red and amber lists every few hours. If anything on them appears, act.",hi:"हर कुछ घंटे लाल और पीली सूची देखें। उनमें से कुछ दिखे तो तुरंत क़दम उठाएँ।"}
  ]},
  daycare:{en:"Most daycares ask for 24 hours without fever (without fever medicine) and 48 hours after the last vomit or loose stool. Check your daycare's own rule.",hi:"ज़्यादातर डे-केयर कहते हैं: बिना बुख़ार की दवा के 24 घंटे बुख़ार न हो, और आख़िरी उल्टी या दस्त के 48 घंटे बाद ही भेजें। अपने डे-केयर का नियम देखें।"},
  note:{en:"Fever means 38°C (100.4°F) or higher. This is general guidance, not a diagnosis. When unsure, see a doctor.",hi:"बुख़ार यानी 38°C (100.4°F) या ज़्यादा। ये सामान्य जानकारी है, जाँच नहीं। शक हो तो डॉक्टर को दिखाएँ।"}
};

// Emergency first aid (age 1 and above)
const EMERG = [
  {id:"choke", i:"🫁", t:{en:"Choking",hi:"गले में कुछ अटकना"}, steps:[
    {en:"If they can cough or cry, let them cough. Stay with them.",hi:"अगर खाँस या रो पा रहा है तो खाँसने दें। साथ रहें।"},
    {en:"If they cannot cough, cry or breathe: lean them forward and give up to 5 firm back blows between the shoulder blades with the heel of your hand.",hi:"अगर खाँस, रो या साँस नहीं ले पा रहा: आगे झुकाएँ और हथेली के निचले हिस्से से कंधों के बीच 5 तक ज़ोरदार थपकियाँ दें।"},
    {en:"Still stuck: stand behind, put a fist just above the navel, and give up to 5 quick inward and upward thrusts.",hi:"फिर भी अटका है: पीछे खड़े होकर मुट्ठी नाभि के ठीक ऊपर रखें और 5 तक तेज़ अंदर-ऊपर की ओर झटके दें।"},
    {en:"Keep alternating 5 back blows and 5 thrusts. Ask someone to call 112.",hi:"5 थपकियाँ और 5 झटके बारी-बारी देते रहें। किसी से 112 पर कॉल करवाएँ।"},
    {en:"If they go limp and stop responding, call 112 and start CPR.",hi:"अगर ढीला पड़ जाए और जवाब न दे, 112 पर कॉल करें और CPR शुरू करें।"}
  ]},
  {id:"cpr", i:"❤️", t:{en:"Not breathing (CPR)",hi:"साँस नहीं ले रहा (CPR)"}, steps:[
    {en:"Shout for help and call 112. Put them on their back on a firm surface.",hi:"मदद के लिए आवाज़ दें और 112 पर कॉल करें। सख़्त सतह पर पीठ के बल लिटाएँ।"},
    {en:"Push hard and fast in the centre of the chest, about one third of its depth, 100 to 120 times a minute. Use one or two hands.",hi:"छाती के बीच में ज़ोर से और तेज़ दबाएँ, छाती की गहराई का लगभग एक-तिहाई, एक मिनट में 100 से 120 बार। एक या दोनों हाथ।"},
    {en:"If trained, give 2 breaths after every 30 pushes. If not, keep pushing.",hi:"अगर सीखा है तो हर 30 दबाव के बाद 2 साँसें दें। नहीं सीखा तो दबाते रहें।"},
    {en:"Don't stop until help arrives or the child starts breathing.",hi:"मदद आने या बच्चे के साँस लेने तक न रुकें।"}
  ]},
  {id:"burn", i:"🔥", t:{en:"Burns",hi:"जलना"}, steps:[
    {en:"Cool the burn under cool running tap water for 20 minutes.",hi:"जले हिस्से को 20 मिनट तक बहते ठंडे नल के पानी में रखें।"},
    {en:"Remove clothes and jewellery near the burn unless stuck to the skin.",hi:"जले हिस्से के पास के कपड़े-गहने हटाएँ, जब तक त्वचा से चिपके न हों।"},
    {en:"Cover loosely with cling film or a clean cloth.",hi:"क्लिंग फ़िल्म या साफ़ कपड़े से ढीला ढकें।"},
    {en:"No ice, toothpaste, butter or haldi. See a doctor for any burn bigger than a coin, or on the face, hands or private parts.",hi:"बर्फ़, टूथपेस्ट, मक्खन या हल्दी नहीं। सिक्के से बड़ा जलना, या चेहरे, हाथ या गुप्तांगों पर जलना हो तो डॉक्टर को दिखाएँ।"}
  ]},
  {id:"poison", i:"☠️", t:{en:"Swallowed something harmful",hi:"कुछ हानिकारक निगल लिया"}, steps:[
    {en:"Button battery or magnet: go to hospital now, even if they seem fine.",hi:"बटन बैटरी या चुंबक: अभी अस्पताल जाएँ, चाहे बच्चा ठीक दिखे।"},
    {en:"Medicine, cleaner, kerosene or other chemical: do not make them vomit. Take the bottle with you to hospital.",hi:"दवा, क्लीनर, केरोसिन या कोई केमिकल: उल्टी न करवाएँ। बोतल साथ लेकर अस्पताल जाएँ।"},
    {en:"Wipe out the mouth. Note the time and how much may have gone.",hi:"मुँह पोंछ दें। समय और कितना गया होगा, नोट करें।"}
  ]},
  {id:"fall", i:"🤕", t:{en:"Fall or head bump",hi:"गिरना या सिर पर चोट"}, steps:[
    {en:"Comfort them. A cold pack wrapped in cloth helps a bump.",hi:"दिलासा दें। कपड़े में लिपटी ठंडी पट्टी से सूजन कम होती है।"},
    {en:"Go to hospital if they lose consciousness, vomit more than once, are unusually sleepy, confused, or have fluid from the nose or ears.",hi:"अस्पताल जाएँ अगर बेहोश हो, एक से ज़्यादा उल्टी करे, असामान्य नींद हो, उलझन हो, या नाक-कान से पानी निकले।"},
    {en:"Watch closely for the next 24 hours.",hi:"अगले 24 घंटे ध्यान से नज़र रखें।"}
  ]}
];
