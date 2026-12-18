/* Aanchal content, part 1: vaccines, milestones, red flags.
   Clinical content must be checked by a paediatrician before release.
   Vaccine timings: IAP-ACVIP 2023 (private) and the National/Universal Immunization Programme (government). */

// d = days after birth when the dose is due
const VAX = {
  iap: [
    {k:"bcg", d:0, n:"BCG"},
    {k:"opv0", d:0, n:"OPV 0"},
    {k:"hepb1", d:0, n:"Hepatitis B 1"},
    {k:"dtp1", d:42, n:"DTP 1 (DTwP/DTaP)"},
    {k:"ipv1", d:42, n:"IPV 1"},
    {k:"hib1", d:42, n:"Hib 1"},
    {k:"hepb2", d:42, n:"Hepatitis B 2"},
    {k:"rv1", d:42, n:"Rotavirus 1"},
    {k:"pcv1", d:42, n:"PCV 1"},
    {k:"dtp2", d:70, n:"DTP 2"},
    {k:"ipv2", d:70, n:"IPV 2"},
    {k:"hib2", d:70, n:"Hib 2"},
    {k:"hepb3", d:70, n:"Hepatitis B 3"},
    {k:"rv2", d:70, n:"Rotavirus 2"},
    {k:"pcv2", d:70, n:"PCV 2"},
    {k:"dtp3", d:98, n:"DTP 3"},
    {k:"ipv3", d:98, n:"IPV 3"},
    {k:"hib3", d:98, n:"Hib 3"},
    {k:"hepb4", d:98, n:"Hepatitis B 4"},
    {k:"rv3", d:98, n:"Rotavirus 3 (if 3-dose brand)"},
    {k:"pcv3", d:98, n:"PCV 3"},
    {k:"flu1", d:182, n:"Influenza 1"},
    {k:"tcv", d:182, n:"Typhoid conjugate (6 to 9 months)"},
    {k:"flu2", d:213, n:"Influenza 2"},
    {k:"mmr1", d:274, n:"MMR 1"},
    {k:"hepa1", d:365, n:"Hepatitis A 1"},
    {k:"pcvb", d:365, n:"PCV booster (12 to 15 months)"},
    {k:"mmr2", d:456, n:"MMR 2"},
    {k:"var1", d:456, n:"Varicella (chickenpox) 1"},
    {k:"dtpb1", d:487, n:"DTP booster 1 (16 to 18 months)"},
    {k:"ipvb1", d:487, n:"IPV booster 1"},
    {k:"hibb1", d:487, n:"Hib booster 1"},
    {k:"hepa2", d:547, n:"Hepatitis A 2 (if inactivated vaccine)"},
    {k:"var2", d:547, n:"Varicella 2 (3 to 6 months after dose 1)"},
    {k:"flu_2y", d:730, n:"Influenza (yearly)"},
    {k:"flu_3y", d:1095, n:"Influenza (yearly)"},
    {k:"flu_4y", d:1461, n:"Influenza (yearly)"},
    {k:"dtpb2", d:1461, n:"DTP booster 2 (4 to 6 years)"},
    {k:"ipvb2", d:1461, n:"IPV booster 2 (4 to 6 years, as advised)"},
    {k:"mmr3", d:1461, n:"MMR 3 (4 to 6 years, as advised)"},
    {k:"flu_5y", d:1826, n:"Influenza (yearly)"}
  ],
  uip: [
    {k:"bcg", d:0, n:"BCG"},
    {k:"opv0", d:0, n:"OPV 0"},
    {k:"hepb0", d:0, n:"Hepatitis B birth dose"},
    {k:"opv1", d:42, n:"OPV 1"},
    {k:"penta1", d:42, n:"Pentavalent 1"},
    {k:"rvv1", d:42, n:"Rotavirus 1"},
    {k:"fipv1", d:42, n:"fIPV 1"},
    {k:"pcv1", d:42, n:"PCV 1"},
    {k:"opv2", d:70, n:"OPV 2"},
    {k:"penta2", d:70, n:"Pentavalent 2"},
    {k:"rvv2", d:70, n:"Rotavirus 2"},
    {k:"opv3", d:98, n:"OPV 3"},
    {k:"penta3", d:98, n:"Pentavalent 3"},
    {k:"rvv3", d:98, n:"Rotavirus 3"},
    {k:"fipv2", d:98, n:"fIPV 2"},
    {k:"pcv2", d:98, n:"PCV 2"},
    {k:"mr1", d:274, n:"MR 1 (9 to 12 months)"},
    {k:"je1", d:274, n:"JE 1 (in JE districts)"},
    {k:"pcvb", d:274, n:"PCV booster"},
    {k:"fipv3", d:274, n:"fIPV 3"},
    {k:"vita1", d:274, n:"Vitamin A 1"},
    {k:"mr2", d:487, n:"MR 2 (16 to 24 months)"},
    {k:"je2", d:487, n:"JE 2 (in JE districts)"},
    {k:"dptb1", d:487, n:"DPT booster 1 (16 to 24 months)"},
    {k:"opvb", d:487, n:"OPV booster (16 to 24 months)"},
    {k:"vita2", d:487, n:"Vitamin A 2"},
    {k:"vita3", d:669, n:"Vitamin A 3"},
    {k:"vita4", d:852, n:"Vitamin A 4"},
    {k:"vita5", d:1035, n:"Vitamin A 5"},
    {k:"vita6", d:1217, n:"Vitamin A 6"},
    {k:"vita7", d:1400, n:"Vitamin A 7"},
    {k:"vita8", d:1582, n:"Vitamin A 8"},
    {k:"vita9", d:1765, n:"Vitamin A 9"},
    {k:"dptb2", d:1826, n:"DPT booster 2 (5 to 6 years)"}
  ]
};

// Milestones (based on CDC "Learn the Signs. Act Early." checklists, 2022), age in months
const MILESTONES = [
  {m:12, items:[
    {en:"Waves bye-bye", hi:"बाय-बाय करता/करती है"},
    {en:"Calls a parent \"mama\", \"dada\" or another special name", hi:"माँ-पापा को \"मामा\", \"पापा\" या किसी ख़ास नाम से बुलाता/बुलाती है"},
    {en:"Understands \"no\" (pauses or stops)", hi:"\"नहीं\" समझता/समझती है (रुक जाता/जाती है)"},
    {en:"Looks for things you hide, like a toy under a cloth", hi:"छिपाई गई चीज़ ढूँढता/ढूँढती है, जैसे कपड़े के नीचे खिलौना"},
    {en:"Pulls up to stand and walks holding furniture", hi:"सहारे से खड़ा/खड़ी होता/होती है, फ़र्नीचर पकड़कर चलता/चलती है"},
    {en:"Picks up small food with thumb and finger", hi:"अंगूठे और उंगली से छोटा खाना उठाता/उठाती है"}
  ]},
  {m:15, items:[
    {en:"Copies other children while playing", hi:"खेलते हुए दूसरे बच्चों की नकल करता/करती है"},
    {en:"Shows you an object they like", hi:"अपनी पसंद की चीज़ आपको दिखाता/दिखाती है"},
    {en:"Tries to say one or two words besides mama or papa", hi:"मामा-पापा के अलावा एक-दो शब्द बोलने की कोशिश करता/करती है"},
    {en:"Points to ask for something or get help", hi:"कुछ माँगने या मदद के लिए उंगली से इशारा करता/करती है"},
    {en:"Takes a few steps alone", hi:"अकेले कुछ क़दम चलता/चलती है"},
    {en:"Feeds self with fingers", hi:"उंगलियों से ख़ुद खाता/खाती है"}
  ]},
  {m:18, items:[
    {en:"Moves away from you but looks back to check you are near", hi:"आपसे दूर जाता/जाती है पर मुड़कर देखता/देखती है कि आप पास हैं"},
    {en:"Points to show you something interesting", hi:"कोई दिलचस्प चीज़ दिखाने के लिए इशारा करता/करती है"},
    {en:"Tries to say three or more words besides mama or papa", hi:"मामा-पापा के अलावा तीन या ज़्यादा शब्द बोलने की कोशिश करता/करती है"},
    {en:"Follows one-step directions without gestures, like \"give me the ball\"", hi:"बिना इशारे के एक-क़दम वाली बात मानता/मानती है, जैसे \"गेंद दो\""},
    {en:"Copies you doing chores, like sweeping", hi:"घर के काम में आपकी नकल करता/करती है, जैसे झाड़ू लगाना"},
    {en:"Walks without holding on to anyone or anything", hi:"बिना किसी सहारे के चलता/चलती है"},
    {en:"Scribbles and tries to use a spoon", hi:"काग़ज़ पर लकीरें खींचता/खींचती है, चम्मच इस्तेमाल करने की कोशिश करता/करती है"}
  ]},
  {m:24, items:[
    {en:"Notices when others are hurt or upset", hi:"दूसरों को चोट या दुःख हो तो ध्यान देता/देती है"},
    {en:"Says at least two words together, like \"more milk\"", hi:"कम से कम दो शब्द जोड़कर बोलता/बोलती है, जैसे \"और दूध\""},
    {en:"Points to at least two body parts when you ask", hi:"पूछने पर शरीर के कम से कम दो अंग दिखाता/दिखाती है"},
    {en:"Uses gestures like blowing a kiss or nodding yes", hi:"इशारे करता/करती है, जैसे फ़्लाइंग किस या हाँ में सिर हिलाना"},
    {en:"Plays with more than one toy at the same time", hi:"एक साथ एक से ज़्यादा खिलौनों से खेलता/खेलती है"},
    {en:"Kicks a ball and runs", hi:"गेंद को लात मारता/मारती है और दौड़ता/दौड़ती है"},
    {en:"Eats with a spoon", hi:"चम्मच से खाता/खाती है"}
  ]},
  {m:30, items:[
    {en:"Plays next to and sometimes with other children", hi:"दूसरे बच्चों के पास और कभी-कभी उनके साथ खेलता/खेलती है"},
    {en:"Says about 50 words", hi:"लगभग 50 शब्द बोलता/बोलती है"},
    {en:"Says two or more words with an action word, like \"doggy run\"", hi:"क्रिया वाले दो-तीन शब्द बोलता/बोलती है, जैसे \"कुत्ता भागा\""},
    {en:"Uses things to pretend, like feeding a block to a doll", hi:"खेल में नाटक करता/करती है, जैसे गुड़िया को ब्लॉक से खाना खिलाना"},
    {en:"Follows two-step instructions, like \"put the toy down and close the door\"", hi:"दो-क़दम वाली बात मानता/मानती है, जैसे \"खिलौना रखो और दरवाज़ा बंद करो\""},
    {en:"Jumps off the ground with both feet", hi:"दोनों पैरों से उछलता/उछलती है"},
    {en:"Takes off some clothes by themselves", hi:"कुछ कपड़े ख़ुद उतार लेता/लेती है"}
  ]},
  {m:36, items:[
    {en:"Calms down within 10 minutes after you leave, like at daycare drop-off", hi:"आपके जाने के 10 मिनट में शांत हो जाता/जाती है, जैसे डे-केयर छोड़ते समय"},
    {en:"Notices other children and joins them to play", hi:"दूसरे बच्चों को देखकर उनके खेल में शामिल होता/होती है"},
    {en:"Talks with you in a back-and-forth conversation", hi:"आपसे बारी-बारी बातचीत करता/करती है"},
    {en:"Asks who, what, where or why questions", hi:"कौन, क्या, कहाँ, क्यों वाले सवाल पूछता/पूछती है"},
    {en:"Says first name when asked", hi:"पूछने पर अपना नाम बताता/बताती है"},
    {en:"Talks well enough for others to understand most of the time", hi:"इतना साफ़ बोलता/बोलती है कि दूसरे ज़्यादातर समझ लें"},
    {en:"Draws a circle when you show how", hi:"दिखाने पर गोला बना लेता/लेती है"}
  ]},
  {m:48, items:[
    {en:"Pretends to be something else, like a teacher or a superhero", hi:"किसी और का किरदार निभाता/निभाती है, जैसे टीचर या सुपरहीरो"},
    {en:"Comforts others who are hurt or sad", hi:"दुःखी या चोटिल को दिलासा देता/देती है"},
    {en:"Says sentences with four or more words", hi:"चार या ज़्यादा शब्दों के वाक्य बोलता/बोलती है"},
    {en:"Talks about at least one thing that happened during the day", hi:"दिन की कम से कम एक बात बताता/बताती है"},
    {en:"Names a few colours", hi:"कुछ रंगों के नाम बताता/बताती है"},
    {en:"Draws a person with three or more body parts", hi:"तीन या ज़्यादा अंगों वाला आदमी बनाता/बनाती है"},
    {en:"Catches a large ball most of the time", hi:"बड़ी गेंद ज़्यादातर पकड़ लेता/लेती है"}
  ]},
  {m:60, items:[
    {en:"Follows rules and takes turns in simple games", hi:"सरल खेलों में नियम मानता/मानती है और बारी का इंतज़ार करता/करती है"},
    {en:"Tells a story with at least two events", hi:"कम से कम दो घटनाओं वाली कहानी सुनाता/सुनाती है"},
    {en:"Keeps a conversation going with three or more turns", hi:"तीन या ज़्यादा बारी तक बातचीत चलाता/चलाती है"},
    {en:"Counts to 10", hi:"10 तक गिनता/गिनती है"},
    {en:"Uses words about time, like yesterday and tomorrow", hi:"समय वाले शब्द बोलता/बोलती है, जैसे कल, परसों"},
    {en:"Writes some letters of their name", hi:"अपने नाम के कुछ अक्षर लिखता/लिखती है"},
    {en:"Hops on one foot", hi:"एक पैर पर फुदकता/फुदकती है"}
  ]}
];

// Signs to discuss with a doctor soon (by the age shown)
const REDFLAGS = [
  {m:0, en:"Loses skills they once had, at any age", hi:"किसी भी उम्र में पहले सीखी चीज़ें भूल जाना"},
  {m:12, en:"Does not respond to their name by 12 months", hi:"12 महीने तक नाम पुकारने पर जवाब न देना"},
  {m:15, en:"Does not point to show or ask for things by 15 months", hi:"15 महीने तक चीज़ें दिखाने या माँगने के लिए इशारा न करना"},
  {m:18, en:"Not walking by 18 months", hi:"18 महीने तक न चलना"},
  {m:18, en:"Says fewer than six words by 18 months", hi:"18 महीने तक छह से कम शब्द बोलना"},
  {m:18, en:"No pretend play by 18 months (feeding a doll, talking on a toy phone)", hi:"18 महीने तक कोई नाटक वाला खेल नहीं (गुड़िया को खिलाना, खिलौना फ़ोन पर बात)"},
  {m:24, en:"No two-word phrases by 24 months", hi:"24 महीने तक दो शब्द जोड़कर न बोलना"},
  {m:24, en:"Does not follow simple instructions or copy actions by 24 months", hi:"24 महीने तक सरल बात न मानना या नकल न करना"},
  {m:36, en:"Speech mostly unclear to family by 3 years", hi:"3 साल तक बोली घरवालों को भी ज़्यादातर समझ न आना"},
  {m:36, en:"Falls a lot or has trouble with stairs by 3 years", hi:"3 साल तक बहुत गिरना या सीढ़ियों में दिक़्क़त"},
  {m:0, en:"Avoids eye contact, does not share smiles, or is very upset by small changes", hi:"आँख न मिलाना, मुस्कान न बाँटना, या छोटे बदलाव पर बहुत परेशान होना"},
  {m:0, en:"Repeats movements a lot (flapping, spinning) or lines up toys over and over", hi:"एक ही हरकत बार-बार करना (हाथ फड़फड़ाना, घूमना) या खिलौने बार-बार लाइन में लगाना"},
  {m:0, en:"Does not seem to hear well, or you are worried about their eyes", hi:"ठीक से सुनाई न देना लगे, या आँखों को लेकर चिंता हो"}
];

// Sleep need per 24 hours (AASM 2016)
const SLEEPNEED = [{from:12,to:35,min:11,max:14},{from:36,to:71,min:10,max:13}];
