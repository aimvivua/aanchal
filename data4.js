/* Aanchal content, part 4: guides, mother's corner, checklists. */

const GUIDES = [
  {id:"g_sleep", i:"😴", t:{en:"How much sleep?",hi:"कितनी नींद ज़रूरी?"}, pts:[
    {en:"Ages 1 to 2: 11 to 14 hours in 24 hours, including naps.",hi:"1 से 2 साल: 24 घंटे में 11 से 14 घंटे, झपकी मिलाकर।"},
    {en:"Ages 3 to 5: 10 to 13 hours, including naps.",hi:"3 से 5 साल: 10 से 13 घंटे, झपकी मिलाकर।"},
    {en:"A fixed bedtime routine matters more than the exact clock time.",hi:"सोने की तय दिनचर्या सही घड़ी के समय से ज़्यादा ज़रूरी है।"},
    {en:"Too little sleep shows up as crankiness, tantrums and poor attention.",hi:"कम नींद चिड़चिड़ापन, ज़िद और ध्यान की कमी के रूप में दिखती है।"}],
   src:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4877308/"},
  {id:"g_screen", i:"📱", t:{en:"Screens",hi:"स्क्रीन"}, pts:[
    {en:"Under 2: no screens, apart from video calls with family (IAP).",hi:"2 साल से कम: स्क्रीन नहीं, सिर्फ़ परिवार से वीडियो कॉल (IAP)।"},
    {en:"2 to 5 years: one hour a day at most, less is better, ideally watched together.",hi:"2 से 5 साल: दिन में अधिकतम एक घंटा, जितना कम उतना अच्छा, साथ बैठकर देखें।"},
    {en:"No screens at meals or in the hour before bed.",hi:"खाने के समय और सोने से एक घंटा पहले स्क्रीन नहीं।"},
    {en:"Your own phone use counts too. Children copy what they see.",hi:"आपका अपना फ़ोन इस्तेमाल भी मायने रखता है। बच्चे वही सीखते हैं जो देखते हैं।"}],
   src:"https://imsear.searo.who.int/items/83e152e9-46a9-44a1-b8e7-8d3fe2e8cb22"},
  {id:"g_play", i:"🏃", t:{en:"Moving and playing",hi:"हिलना-डुलना और खेल"}, pts:[
    {en:"Under-fives need plenty of active play spread through the day.",hi:"5 साल से छोटे बच्चों को दिन भर में ख़ूब खेल-कूद चाहिए।"},
    {en:"Don't keep them strapped in a pram, high chair or carrier for more than an hour at a time (WHO).",hi:"प्रैम, ऊँची कुर्सी या कैरियर में एक बार में एक घंटे से ज़्यादा न बाँधें (WHO)।"},
    {en:"When sitting still, reading and storytelling are the best choice.",hi:"बैठे हुए समय में किताब और कहानी सबसे अच्छा विकल्प है।"}],
   src:"https://www.who.int/publications/i/item/9789241550536"},
  {id:"g_iron", i:"🩸", t:{en:"Iron and anaemia",hi:"आयरन और ख़ून की कमी"}, pts:[
    {en:"About two in three Indian children aged 6 months to 5 years are anaemic (NFHS-5).",hi:"6 महीने से 5 साल के लगभग तीन में से दो भारतीय बच्चों में ख़ून की कमी है (NFHS-5)।"},
    {en:"Signs can be subtle: tiredness, pale skin, poor appetite. Ask your doctor about a blood test if worried.",hi:"संकेत हल्के हो सकते हैं: थकान, पीली त्वचा, कम भूख। चिंता हो तो डॉक्टर से ख़ून की जाँच के बारे में पूछें।"},
    {en:"Iron foods: dals, rajma, chana, ragi, bajra, green leaves, eggs, meat, fish. Pair with lemon, tomato or amla.",hi:"आयरन वाले खाने: दालें, राजमा, चना, रागी, बाजरा, हरी पत्तियाँ, अंडा, मीट, मछली। साथ में नींबू, टमाटर या आँवला।"},
    {en:"Don't start iron drops without a doctor's advice.",hi:"डॉक्टर की सलाह के बिना आयरन ड्रॉप शुरू न करें।"}],
   src:"https://rchiips.org/nfhs/factsheet_nfhs-5.shtml"},
  {id:"g_colds", i:"🤧", t:{en:"Daycare colds",hi:"डे-केयर वाली सर्दी-ज़ुकाम"}, pts:[
    {en:"A one-year-old starting nursery may get around 12 to 15 colds in the first year. It's normal and it gets better each year (UCL review, 2026).",hi:"नर्सरी शुरू करने वाले एक साल के बच्चे को पहले साल में लगभग 12 से 15 बार सर्दी हो सकती है। ये सामान्य है और हर साल कम होता है (UCL, 2026)।"},
    {en:"Plan backup care before the first winter.",hi:"पहली सर्दी से पहले बैकअप देखभाल तय कर लें।"},
    {en:"See a doctor if there are four or more ear infections in a year, or an illness that isn't improving.",hi:"साल में चार या ज़्यादा कान के संक्रमण, या ठीक न होती बीमारी हो तो डॉक्टर को दिखाएँ।"},
    {en:"Handwashing at pickup and before meals cuts the spread.",hi:"लाने के समय और खाने से पहले हाथ धोने से फैलाव कम होता है।"}],
   src:"https://www.ucl.ac.uk/news/2026/mar/frequent-infections-nursery-help-toddlers-build-immune-systems"},
  {id:"g_talk", i:"🗣️", t:{en:"Helping them talk",hi:"बोलना सिखाने में मदद"}, pts:[
    {en:"Talk through your day out loud: \"Now I'm cutting the tomato.\"",hi:"अपना काम बोलते हुए करें: \"अब मैं टमाटर काट रही हूँ।\""},
    {en:"When they say one word, add one more: \"Ball\" becomes \"Red ball\".",hi:"जब वो एक शब्द बोलें, आप एक जोड़ें: \"गेंद\" से \"लाल गेंद\"।"},
    {en:"Pause and wait. Silence gives them a turn.",hi:"रुकें और इंतज़ार करें। चुप्पी उन्हें बोलने की बारी देती है।"},
    {en:"Two or more languages at home do not cause delay. Speak the language you're most comfortable in.",hi:"घर में दो या ज़्यादा भाषाएँ देर से बोलने का कारण नहीं हैं। जिस भाषा में आप सहज हैं वही बोलें।"},
    {en:"By 2 years, most children join two words. If not, talk to your doctor. Don't wait because \"boys talk late\".",hi:"2 साल तक ज़्यादातर बच्चे दो शब्द जोड़ते हैं। अगर नहीं, तो डॉक्टर से बात करें। \"लड़के देर से बोलते हैं\" सोचकर इंतज़ार न करें।"}],
   src:"https://www.healthychildren.org/English/ages-stages/toddler/Pages/Language-Delay.aspx"},
  {id:"g_autism", i:"🧩", t:{en:"Autism screening",hi:"ऑटिज़्म की जाँच"}, pts:[
    {en:"The Indian Academy of Pediatrics advises autism screening for every child at 18 months and again at 24 to 30 months.",hi:"इंडियन एकेडमी ऑफ़ पीडियाट्रिक्स हर बच्चे की ऑटिज़्म जाँच 18 महीने पर और फिर 24 से 30 महीने पर करने की सलाह देती है।"},
    {en:"It is a short questionnaire your doctor can do. A positive screen means look closer, not a diagnosis.",hi:"ये डॉक्टर द्वारा पूछे जाने वाले छोटे सवाल हैं। पॉज़िटिव आने का मतलब है और ध्यान से देखना, बीमारी पक्की नहीं।"},
    {en:"Early help works best, so ask for it at those visits.",hi:"जल्दी मदद सबसे ज़्यादा असर करती है, इसलिए उन मुलाक़ातों में ज़रूर पूछें।"}],
   src:"https://indianpediatrics.net/apr2024/323.pdf"},
  {id:"g_teeth", i:"🪥", t:{en:"Teeth",hi:"दाँत"}, pts:[
    {en:"Brush twice a day from the first tooth with a soft brush.",hi:"पहले दाँत से ही नरम ब्रश से दिन में दो बार ब्रश करें।"},
    {en:"Use a smear of fluoride toothpaste the size of a rice grain under 3, and a pea-sized amount from 3 to 6.",hi:"3 साल से कम में चावल के दाने जितना फ़्लोराइड टूथपेस्ट, 3 से 6 साल में मटर के दाने जितना।"},
    {en:"No bottle of milk in bed. It soaks teeth in sugar overnight.",hi:"बिस्तर पर दूध की बोतल नहीं। इससे रात भर दाँतों पर शक्कर रहती है।"}]},
  {id:"g_safety", i:"🏠", t:{en:"A safe home",hi:"सुरक्षित घर"}, pts:[
    {en:"Balconies and windows: grills or locks, no furniture to climb near them.",hi:"बालकनी और खिड़कियाँ: ग्रिल या ताला, पास में चढ़ने लायक़ फ़र्नीचर नहीं।"},
    {en:"Water: empty buckets and tubs after use. A toddler can drown in a few inches of water.",hi:"पानी: इस्तेमाल के बाद बाल्टी-टब ख़ाली करें। बच्चा कुछ इंच पानी में भी डूब सकता है।"},
    {en:"Kitchen: pan handles turned in, pressure cooker out of reach, gas knob guards.",hi:"रसोई: बर्तन के हैंडल अंदर की ओर, प्रेशर कुकर पहुँच से दूर, गैस नॉब पर कवर।"},
    {en:"Medicines, cleaners, kerosene and button batteries locked up high.",hi:"दवाएँ, क्लीनर, केरोसिन और बटन बैटरी ऊँचाई पर ताले में।"},
    {en:"Heavy TVs and almirahs fixed to the wall.",hi:"भारी टीवी और अलमारी दीवार से बँधी हों।"}]},
  {id:"g_sugar", i:"🍬", t:{en:"Sugar and salt",hi:"चीनी और नमक"}, pts:[
    {en:"No added sugar before age 2 (ICMR-NIN 2024).",hi:"2 साल से पहले ऊपर से चीनी नहीं (ICMR-NIN 2024)।"},
    {en:"Packaged \"kids\" cereals and drinks often contain added sugar. Read labels.",hi:"पैकेट वाले \"बच्चों के\" सीरियल और ड्रिंक में अक्सर चीनी होती है। लेबल पढ़ें।"},
    {en:"Keep salt light. Skip namkeen, chips and instant noodles as regular snacks.",hi:"नमक कम रखें। नमकीन, चिप्स और इंस्टेंट नूडल्स रोज़ का नाश्ता न बनाएँ।"}],
   src:"https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI24thJune2024fin.pdf"},
  {id:"g_guilt", i:"💛", t:{en:"Time, guilt and what matters",hi:"समय, अपराध-बोध और असली बात"}, pts:[
    {en:"A large study of children aged 3 to 11 found the total hours mothers spent with them did not predict how they turned out. Engaged time mattered more.",hi:"3 से 11 साल के बच्चों पर एक बड़े अध्ययन में पाया गया कि माँ के कुल घंटे नतीजा तय नहीं करते। साथ जुड़ा हुआ समय ज़्यादा मायने रखता है।"},
    {en:"Back-and-forth moments (serve and return) build the brain. Ten focused minutes count.",hi:"बारी-बारी की बातचीत (सर्व एंड रिटर्न) दिमाग़ बनाती है। दस मिनट का पूरा ध्यान भी गिनती में आता है।"},
    {en:"A rested, less stressed mother helps the child more than an exhausted, always-present one.",hi:"थकी, हर समय मौजूद माँ से ज़्यादा आराम पाई, कम तनाव वाली माँ बच्चे की मदद करती है।"}],
   src:"https://developingchild.harvard.edu/key-concept/serve-and-return/"}
];

const GOODENOUGH = [
  {en:"Ten minutes of real attention counts. Hours of half attention don't count for more.",hi:"दस मिनट का पूरा ध्यान गिनती में आता है। आधे ध्यान वाले घंटे उससे ज़्यादा नहीं।"},
  {en:"A child who is loved by several people is a lucky child.",hi:"जिस बच्चे को कई लोग प्यार करें, वो ख़ुशक़िस्मत है।"},
  {en:"Khichdi for dinner again is still a good dinner.",hi:"आज फिर खिचड़ी? फिर भी अच्छा खाना है।"},
  {en:"You don't have to enjoy every moment. You just have to show up for some of them.",hi:"हर पल का मज़ा लेना ज़रूरी नहीं। बस कुछ पलों में पूरी तरह मौजूद रहना काफ़ी है।"},
  {en:"Your work is part of the story you're giving them, not a theft from it.",hi:"आपका काम उस कहानी का हिस्सा है जो आप उन्हें दे रही हैं, उससे चोरी नहीं।"},
  {en:"Rest is not a reward you earn. It's part of the job.",hi:"आराम कमाने वाला इनाम नहीं। ये काम का हिस्सा है।"},
  {en:"A messy house with a laughing toddler is a good house.",hi:"हँसते बच्चे वाला बिखरा घर अच्छा घर है।"},
  {en:"Asking for help is good parenting.",hi:"मदद माँगना भी अच्छी परवरिश है।"}
];

const RESETS = [
  {i:"🌬️", en:"One minute of slow breathing (tap to start)", hi:"एक मिनट धीमी साँस (शुरू करने के लिए दबाएँ)", breathe:1},
  {i:"💧", en:"Drink a full glass of water", hi:"एक पूरा गिलास पानी पिएँ"},
  {i:"🙆", en:"Roll your shoulders 10 times and stretch your arms up", hi:"कंधे 10 बार घुमाएँ और हाथ ऊपर खींचें"},
  {i:"☀️", en:"Stand by a window or step outside for two minutes", hi:"दो मिनट खिड़की के पास खड़ी हों या बाहर निकलें"},
  {i:"📞", en:"Send a voice note to a friend who makes you laugh", hi:"किसी हँसाने वाली दोस्त को वॉइस नोट भेजें"},
  {i:"✍️", en:"Write one thing that went okay today", hi:"आज की एक ठीक-ठाक बात लिखें"}
];

const RIGHTS = [
  {en:"Paid maternity leave of 26 weeks for the first two children (12 weeks from the third child) under the Maternity Benefit Act, if you've worked at least 80 days in the year before delivery.",hi:"मातृत्व लाभ अधिनियम के तहत पहले दो बच्चों के लिए 26 हफ़्ते का सवेतन मातृत्व अवकाश (तीसरे बच्चे से 12 हफ़्ते), अगर डिलीवरी से पहले के साल में कम से कम 80 दिन काम किया हो।"},
  {en:"Every establishment with 50 or more employees must have a crèche, nearby or shared, and allow you four visits a day, counted within your rest interval.",hi:"50 या ज़्यादा कर्मचारियों वाले हर संस्थान में पास में या साझा क्रेच होना चाहिए, और आपको दिन में चार बार जाने की इजाज़त, आराम के समय में गिनकर।"},
  {en:"Two nursing breaks a day until your child is 15 months old.",hi:"बच्चे के 15 महीने का होने तक दिन में दो बार दूध पिलाने का ब्रेक।"},
  {en:"Work from home after maternity leave can be agreed with your employer if your work allows it.",hi:"मातृत्व अवकाश के बाद, काम की प्रकृति अनुमति दे तो नियोक्ता से वर्क फ़्रॉम होम तय किया जा सकता है।"},
  {en:"If you're covered by ESI, maternity benefit comes through ESIC instead. Ask your branch office.",hi:"अगर आप ESI में आती हैं तो मातृत्व लाभ ESIC से मिलता है। अपने शाखा कार्यालय से पूछें।"},
  {en:"Government crèches under the Palna scheme (Anganwadi-cum-Crèche) serve children from 6 months to 6 years. Ask your local Anganwadi.",hi:"पालना योजना (आंगनवाड़ी-सह-क्रेच) के सरकारी क्रेच 6 महीने से 6 साल के बच्चों के लिए हैं। अपनी नज़दीकी आंगनवाड़ी से पूछें।"}
];

const TEMPLATES = [
  {id:"creche", t:{en:"Ask HR about the crèche",hi:"HR से क्रेच के बारे में पूछें"},
   b:{en:"Dear [HR name],\n\nI am writing to ask about the crèche facility for employees' children under Section 11A of the Maternity Benefit Act. Could you please share where the crèche is, its timings, and how I can enrol my child, who is [age]?\n\nThank you for your help.\n\nRegards,\n[Your name]",
      hi:"आदरणीय [HR का नाम],\n\nमैं मातृत्व लाभ अधिनियम की धारा 11A के तहत कर्मचारियों के बच्चों के लिए क्रेच सुविधा के बारे में जानना चाहती हूँ। कृपया बताएँ कि क्रेच कहाँ है, उसका समय क्या है, और मैं अपने [उम्र] के बच्चे का दाख़िला कैसे करा सकती हूँ।\n\nआपकी मदद के लिए धन्यवाद।\n\nसादर,\n[आपका नाम]"}},
  {id:"flex", t:{en:"Ask for flexible hours",hi:"लचीले समय के लिए अनुरोध"},
   b:{en:"Dear [Manager name],\n\nI'd like to discuss a small change to my schedule. Starting [date], could I work [new hours / two days from home]? I will keep [key deliverables] on track and stay reachable during core hours. Happy to try it for a month and review together.\n\nThanks,\n[Your name]",
      hi:"आदरणीय [मैनेजर का नाम],\n\nमैं अपने काम के समय में छोटे बदलाव पर बात करना चाहती हूँ। क्या [तारीख़] से मैं [नया समय / हफ़्ते में दो दिन घर से] काम कर सकती हूँ? मैं [मुख्य काम] समय पर पूरा करूँगी और मुख्य घंटों में उपलब्ध रहूँगी। एक महीने के लिए आज़माकर साथ में समीक्षा कर सकते हैं।\n\nधन्यवाद,\n[आपका नाम]"}},
  {id:"sickleave", t:{en:"Child is sick: message to manager",hi:"बच्चा बीमार है: मैनेजर को संदेश"},
   b:{en:"Hi [Manager name], my child is unwell today and I need to take [the day off / work from home]. I'll [hand over X / be online for Y]. I'll update you by [time]. Thank you for understanding.",
      hi:"नमस्ते [मैनेजर का नाम], आज मेरा बच्चा बीमार है, इसलिए मुझे [छुट्टी / घर से काम] चाहिए। मैं [X सौंप दूँगी / Y के लिए ऑनलाइन रहूँगी]। [समय] तक आपको बताती हूँ। समझने के लिए धन्यवाद।"}}
];

const CHECKLISTS = {
  daycare:{t:{en:"Choosing a daycare",hi:"डे-केयर चुनना"}, items:[
    {en:"Registered or licensed; ask to see it",hi:"पंजीकृत या लाइसेंस प्राप्त; दिखाने को कहें"},
    {en:"Few children per caregiver (ask the exact number for toddlers)",hi:"हर देखभाल करने वाले पर कम बच्चे (छोटे बच्चों के लिए ठीक संख्या पूछें)"},
    {en:"Staff background checks and police verification",hi:"स्टाफ़ की पृष्ठभूमि जाँच और पुलिस वेरिफ़िकेशन"},
    {en:"At least one staff member trained in first aid",hi:"कम से कम एक स्टाफ़ को प्राथमिक उपचार का प्रशिक्षण"},
    {en:"Clean nappy-change area, separate from food",hi:"साफ़ डायपर बदलने की जगह, खाने से अलग"},
    {en:"Safe nap space, each child with own sheet",hi:"सोने की सुरक्षित जगह, हर बच्चे की अपनी चादर"},
    {en:"Clear sick-child policy and how they'll call you",hi:"बीमार बच्चे का साफ़ नियम और आपको कैसे बुलाएँगे"},
    {en:"Only listed adults can pick up your child",hi:"सिर्फ़ तय लोग ही बच्चे को ले जा सकें"},
    {en:"CCTV or a way to see how your child is doing",hi:"CCTV या बच्चे का हाल जानने का कोई तरीक़ा"},
    {en:"Menu you're comfortable with, or you can send food",hi:"आपको ठीक लगने वाला मेन्यू, या घर से खाना भेजने की छूट"},
    {en:"Outdoor or active play every day",hi:"रोज़ बाहर या भाग-दौड़ वाला खेल"},
    {en:"No screens for under-2s, little for older",hi:"2 साल से छोटों के लिए स्क्रीन नहीं, बड़ों के लिए बहुत कम"},
    {en:"Fire exit, extinguisher, window grills, covered sockets",hi:"आग से बचने का रास्ता, अग्निशामक, खिड़कियों पर ग्रिल, ढके सॉकेट"},
    {en:"Daily report on meals, naps and mood",hi:"खाने, नींद और मूड की रोज़ की रिपोर्ट"},
    {en:"You felt welcome to drop in unannounced",hi:"बिना बताए आने पर भी स्वागत महसूस हुआ"}
  ]},
  nanny:{t:{en:"Hiring a nanny",hi:"नैनी रखना"}, items:[
    {en:"Check ID and complete police verification through your local police station or state portal",hi:"पहचान पत्र जाँचें और स्थानीय थाने या राज्य पोर्टल से पुलिस वेरिफ़िकेशन कराएँ"},
    {en:"Call at least two previous employers",hi:"कम से कम दो पुराने मालिकों से बात करें"},
    {en:"Paid trial week while someone from family is home",hi:"सवेतन ट्रायल हफ़्ता, जब परिवार का कोई घर पर हो"},
    {en:"Agree pay, weekly off, leave and hours in writing",hi:"तनख़्वाह, साप्ताहिक छुट्टी, अवकाश और समय लिखित में तय करें"},
    {en:"Show the emergency card and numbers in this app",hi:"इस ऐप का इमरजेंसी कार्ड और नंबर दिखाएँ"},
    {en:"Explain medicines: only what you've written, logged each time",hi:"दवाएँ समझाएँ: सिर्फ़ जो आपने लिखा है, हर बार दर्ज करके"},
    {en:"Agree phone use and visitors rules",hi:"फ़ोन इस्तेमाल और मेहमानों के नियम तय करें"},
    {en:"Teach handwashing before food and after nappies",hi:"खाने से पहले और डायपर के बाद हाथ धोना सिखाएँ"},
    {en:"Set up caregiver mode on her phone so she can send updates",hi:"उनके फ़ोन पर केयरगिवर मोड सेट करें ताकि वो अपडेट भेज सकें"},
    {en:"Treat her with respect. Good care comes from a good working relationship.",hi:"उनका सम्मान करें। अच्छा काम अच्छे रिश्ते से आता है।"}
  ]},
  home:{t:{en:"Childproof the home",hi:"घर को बच्चे के लिए सुरक्षित बनाएँ"}, items:[
    {en:"Balcony and window grills or locks",hi:"बालकनी और खिड़की पर ग्रिल या ताला"},
    {en:"Buckets and tubs empty after use",hi:"इस्तेमाल के बाद बाल्टी-टब ख़ाली"},
    {en:"Medicines and cleaners locked up high",hi:"दवाएँ और क्लीनर ऊँचाई पर ताले में"},
    {en:"Button batteries and magnets out of reach",hi:"बटन बैटरी और चुंबक पहुँच से दूर"},
    {en:"Socket covers",hi:"सॉकेट पर कवर"},
    {en:"TV and almirah fixed to the wall",hi:"टीवी और अलमारी दीवार से बँधी"},
    {en:"Gas knobs covered, pan handles turned in",hi:"गैस नॉब ढके, बर्तन के हैंडल अंदर की ओर"},
    {en:"No small objects on the floor (coins, beads, pins)",hi:"फ़र्श पर छोटी चीज़ें नहीं (सिक्के, मोती, पिन)"},
    {en:"Sharp furniture corners padded",hi:"फ़र्नीचर के नुकीले कोनों पर कवर"},
    {en:"Car seat or safe seating on every ride",hi:"हर सफ़र में कार सीट या सुरक्षित बैठना"}
  ]}
};

const MORNING_DEFAULT = [
  {en:"Bag: spare clothes",hi:"बैग: अतिरिक्त कपड़े"},
  {en:"Nappies or underwear",hi:"डायपर या अंडरवियर"},
  {en:"Tiffin and water bottle",hi:"टिफ़िन और पानी की बोतल"},
  {en:"Any medicine with written dose",hi:"कोई दवा, ख़ुराक लिखकर"},
  {en:"Note for caregiver or daycare",hi:"देखभाल करने वाले या डे-केयर के लिए नोट"}
];

const BEDTIME_DEFAULT = [
  {en:"Screens off",hi:"स्क्रीन बंद"},
  {en:"Bath or wash",hi:"नहाना या हाथ-मुँह धोना"},
  {en:"Brush teeth",hi:"ब्रश"},
  {en:"Book or story",hi:"किताब या कहानी"},
  {en:"Song and cuddle",hi:"लोरी और गले लगाना"},
  {en:"Lights off",hi:"बत्ती बंद"}
];
