import type { Lesson } from '../types'

export const lessonsB: Lesson[] = [
  // ─── Lesson 6: Shopping Vocabulary ───────────────────────────────────────
  {
    level: 2, lessonNumber: 6,
    title: { so: 'Iibsashada Vocabulary', en: 'Shopping Vocabulary' },
    goal: {
      so: 'Waxaad baranaysaa erayada iibsashada iyo sida wadahadal suuq ah loo sameeyo.',
      en: 'Learn shopping vocabulary and how to have a full market conversation.',
    },
    introduction: {
      so: 'Faadumo waxay ku noshahay Minneapolis. Axad walba waxay suuqa Soomaalida tagaa — Karmel Square — si ay u iibsato khudaarta, ubaxda, iyo cuntooyinka kale. Wadahadlada suuqa Ingiriisiga waxaa muhiim ah in aad bartid.',
      en: 'Faadumo lives in Minneapolis. Every Sunday she goes to the Somali market — Karmel Square — to buy vegetables, spices, and other foods. Shopping conversations in English are important to learn.',
    },
    explanation: {
      so: 'Iibsashada wadahadal wuxuu leeyahay qaab cad: weydiin qiimaha, iibsanshaha, bixinta, iyo cashuuraha. Erayada muhiimsan: How much? (meeqa?), I\'d like (waxaan jeclaan lahaa), Do you have...? (Ma leedahay...?), That\'s too expensive (aad bay u qaali tahay), I\'ll take it (waan qaadanayaa).',
      en: 'A shopping conversation has a clear structure: asking the price, buying, paying, and receiving change. Key phrases: How much? I\'d like, Do you have...?, That\'s too expensive, I\'ll take it.',
    },
    vocabulary: [
      { en: 'I\'d like', so: 'Waxaan jeclaan lahaa', phonetic: 'IYD LYK', pos: 'phrase' },
      { en: 'How much is...?', so: 'Meeqa baa laga iibinayaa...?', phonetic: 'HOW MUCH IZ', pos: 'question' },
      { en: 'How much are...?', so: 'Meeqa baa laga iibinayaa...? (badan)', phonetic: 'HOW MUCH AR', pos: 'question' },
      { en: 'That\'s too expensive', so: 'Aad baa u qaali', phonetic: 'THATS TOO eks-PEN-siv', pos: 'phrase' },
      { en: 'Can you lower the price?', so: 'Qiimaha yareeyn kartaa?', phonetic: 'KAN YOO LOH-er the PRYS', pos: 'phrase' },
      { en: 'I\'ll take it', so: 'Waan qaadanayaa', phonetic: 'IYL TAYK IT', pos: 'phrase' },
      { en: 'Do you have...?', so: 'Ma leedahay...?', phonetic: 'DOO YOO HAV', pos: 'question' },
      { en: 'Out of stock', so: 'Ma jiraan / dhammaatay', phonetic: 'OWT OF STOK', pos: 'phrase' },
      { en: 'receipt', so: 'rasiid', phonetic: 'reh-SEET', pos: 'noun' },
      { en: 'change', so: 'lacag ku-celinta', phonetic: 'CHAYNJ', pos: 'noun' },
      { en: 'bag', so: 'bac', phonetic: 'BAG', pos: 'noun' },
      { en: 'kilo', so: 'kiiloo', phonetic: 'KEE-loh', pos: 'noun' },
    ],
    sentences: [
      { en: 'I\'d like two kilos of rice, please.', so: 'Waxaan jeclaan lahaa laba kiiloo oo bariis ah, fadlan.' },
      { en: 'How much is this goat meat per kilo?', so: 'Hiibka ri\'da kiiloohana meeqa baa laga iibinayaa?' },
      { en: 'Do you have halal chicken?', so: 'Digaag xalaali ah ma leedahay?' },
      { en: 'That\'s too expensive — can you do it for ten?', so: 'Aad bay u qaali tahay — toban ma noqon kartaa?' },
      { en: 'OK, I\'ll take it. Here is twenty dollars.', so: 'Haa, waan qaadanayaa. Tan waa labaatan doolar.' },
      { en: 'Can I have a receipt, please?', so: 'Rasiid ma heli karaa, fadlan?' },
      { en: 'Sorry, we are out of stock of mangoes today.', so: 'Raali ahow, maanta cambaha dhammaatay.' },
      { en: 'Do you have a bag I can use?', so: 'Bac ma leedahay aan isticmaali karo?' },
    ],
    grammarNotes: [
      {
        title: { so: '"I\'d like" vs "I want"', en: '"I\'d like" vs "I want"' },
        content: {
          so: '"I\'d like" (I would like) waa qaab xushmad leh — isticmaal suuqyada iyo maqaayadaha. "I want" waxaa la isticmaalaa asxaabta iyo qoyskaaga — aad uma roon meelaha rasmiga ah.',
          en: '"I\'d like" (I would like) is polite — use it in shops and restaurants. "I want" is used with friends and family — not ideal in formal settings.',
        },
        examples: ['I\'d like some rice, please. (shop — polite)', 'I want rice. (home — informal)', 'I\'d like to pay by card.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the phrase to its Somali meaning' },
        pairs: [
          { en: 'I\'d like', so: 'waxaan jeclaan lahaa' },
          { en: 'out of stock', so: 'dhammaatay' },
          { en: 'receipt', so: 'rasiid' },
          { en: 'change', so: 'lacag ku-celinta' },
          { en: 'kilo', so: 'kiiloo' },
          { en: 'Can you lower the price?', so: 'Qiimaha yareeyn kartaa?' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga saxda ah', en: 'Fill in the correct word or phrase' },
        items: [
          { sentence: 'How ___ is the goat meat per kilo?', answer: 'much', options: ['much', 'many', 'big', 'often'] },
          { sentence: 'I\'d ___ two kilos of rice, please.', answer: 'like', options: ['like', 'want', 'buy', 'take'] },
          { sentence: 'Sorry, mangoes are ___ today.', answer: 'out of stock', options: ['out of stock', 'expensive', 'cheap', 'available'] },
          { sentence: 'Can I have a ___ please?', answer: 'receipt', options: ['receipt', 'change', 'bag', 'price'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct response' },
        items: [
          {
            sentence: 'You are at the Somali market. You want 3 kilos of rice. What do you say?',
            options: ['I\'d like three kilos of rice, please.', 'Give me rice three kilos.', 'I want rice three kilos please.', 'Three kilos rice how much?'],
            correct: 0,
            explanation: '"I\'d like three kilos of rice, please." is the correct polite form.',
          },
          {
            sentence: 'The shopkeeper says the goat meat is £15 per kilo. You think it\'s expensive. What do you say?',
            options: ['That\'s too expensive — can you lower the price?', 'I don\'t want meat.', 'Goodbye.', 'Do you have chicken instead?'],
            correct: 0,
            explanation: '"That\'s too expensive — can you lower the price?" is a polite way to negotiate.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan suuqa', en: 'Translate this market conversation' },
        items: [
          { source: 'Waxaan rabaa laba kiiloo oo hilib ah, fadlan.', lang: 'so', answer: 'I\'d like two kilos of meat, please.' },
          { source: 'Kiiloohana meeqa baa laga iibinayaa?', lang: 'so', answer: 'How much is it per kilo?' },
          { source: 'Aad buu u qaali yahay. Yareeyn kartaa?', lang: 'so', answer: 'That\'s too expensive. Can you lower the price?' },
          { source: 'Haa, siddeetan boqolkiib oo kaliya.', lang: 'so', answer: 'OK, eighty percent only.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor wadahadal suuq', en: 'Write a market conversation' },
        prompts: [
          { prompt: 'Write a 4-line conversation buying food at a Somali market.', hint: 'You: I\'d like... Seller: It costs... You: That\'s... Seller: OK...' },
          { prompt: 'Write what you usually buy at the market and how much it costs.', hint: 'I usually buy... It costs about...' },
          { prompt: 'Write a polite sentence asking if they have halal meat.', hint: 'Do you have halal...?' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay erayada iibsashada. Xasuuso: "I\'d like" (xushmad leh) halkii "I want". Su\'aalaha: "How much is/are...?", "Do you have...?" Wadahadal: qiime weydii → iibso → bixi → rasiid.',
      en: 'Today you learned shopping vocabulary. Remember: "I\'d like" (polite) instead of "I want". Questions: "How much is/are...?", "Do you have...?" Conversation flow: ask price → buy → pay → receipt.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Tilmaamaha Jidka — sida loo tilmaamo jidka marka la waydiisto.',
      en: 'Next lesson: Giving Directions — how to explain the way when someone asks.',
    },
  },

  // ─── Lesson 7: Giving Directions ──────────────────────────────────────────
  {
    level: 2, lessonNumber: 7,
    title: { so: 'Tilmaamaha Jidka', en: 'Giving Directions' },
    goal: {
      so: 'Waxaad baranaysaa sida loo weydiiyo jidka iyo sida loo tilmaamo meesha lagu tago.',
      en: 'Learn how to ask for and give directions in English.',
    },
    introduction: {
      so: 'Axmed, oo ah arday cusub oo London ku nool, wuxuu doonayaa inuu isbitaalka aado. Ma garanayo jidka. Wuxuu kula kulmaa xaalad iyo xaalad ah maalin kasta oo uu jidka waydiisto. Casharkani wuxuu ku barays erayada iyo qaababka tilmaamaha jidka.',
      en: 'Axmed, a new student living in London, wants to go to the hospital but does not know the way. He needs to ask for directions every day. This lesson teaches you direction vocabulary and phrases.',
    },
    explanation: {
      so: 'Tilmaamaha jidka waxaa ku jira: noocyada jidka (turn left, turn right, go straight), meelaha (next to, opposite, at the end of), iyo gaadiidka (take the bus, walk for five minutes). Marka aad weydisayso: "Excuse me, could you tell me how to get to...?" Marka aad tilmaamayso: "Go straight. Turn left. It\'s on the right."',
      en: 'Giving directions involves: direction types (turn left, turn right, go straight), location words (next to, opposite, at the end of), and transport (take the bus, walk for five minutes). Asking: "Excuse me, could you tell me how to get to...?" Giving: "Go straight. Turn left. It\'s on the right."',
    },
    vocabulary: [
      { en: 'turn left', so: 'bidix u leex', phonetic: 'TURN LEFT', pos: 'phrase' },
      { en: 'turn right', so: 'midig u leex', phonetic: 'TURN RYTE', pos: 'phrase' },
      { en: 'go straight', so: 'toos u socd', phonetic: 'GOH STRAYT', pos: 'phrase' },
      { en: 'at the traffic lights', so: 'diyaaraddaha waddada', phonetic: 'AT the TRAF-ik LYTS', pos: 'phrase' },
      { en: 'at the crossroads', so: 'goobtii waddooyinka la kulmaan', phonetic: 'AT the KROS-rohdz', pos: 'phrase' },
      { en: 'at the end of', so: 'dhamaadkiisa', phonetic: 'AT the END OF', pos: 'phrase' },
      { en: 'on the left', so: 'bidixda', phonetic: 'ON the LEFT', pos: 'phrase' },
      { en: 'on the right', so: 'midigta', phonetic: 'ON the RYTE', pos: 'phrase' },
      { en: 'opposite', so: 'la soo horjeeda', phonetic: 'OP-eh-zit', pos: 'preposition' },
      { en: 'past', so: 'ka gudub', phonetic: 'PAHST', pos: 'preposition' },
      { en: 'How far is it?', so: 'Meeqa fog?', phonetic: 'HOW FAR IZ IT', pos: 'question' },
      { en: 'about ... minutes on foot', so: 'ku dhawaad ... daqiiqo lugaha', phonetic: 'eh-BOWT ... MIN-its ON FUT', pos: 'phrase' },
    ],
    sentences: [
      { en: 'Excuse me, could you tell me how to get to the hospital?', so: 'Raali ahow, isbitaalka sida loogu tago ma ii sheegi kartaa?' },
      { en: 'Go straight past the mosque and turn left.', so: 'Masjidka ka gudub oo toos u socd, ka dib bidix u leex.' },
      { en: 'Turn right at the traffic lights.', so: 'Diyaaraddaha waddada ku midig u leex.' },
      { en: 'The community centre is on the left, opposite the park.', so: 'Xarunta bulshadu waxay ku taallaa bidixda, beerka la soo horjeeda.' },
      { en: 'It\'s about ten minutes on foot from the Somali restaurant.', so: 'Maqaayadda Soomaalida ku dhawaad toban daqiiqo lugaha ayay ka jirtaa.' },
      { en: 'Take the number 25 bus and get off at the city centre.', so: 'Raac baska 25aad oo deeg xarunta magaalada.' },
      { en: 'How far is the halal butcher from here?', so: 'Masaafadda xoolo-gowrackaha xalaalka ee halkan? Meeqa fog?' },
      { en: 'Walk past the Somali shop and it\'s at the end of the road.', so: 'Suuqa Soomaalida ka gudub, wuuna ku joogi dhamaadka waddada.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Amarka ku jira Tilmaamaha (Imperative)', en: 'Imperatives in Directions' },
        content: {
          so: 'Tilmaamaha jidka waxaa lagu isticmaalaa amarka (imperative): "Turn left." "Go straight." "Take the bus." Ficilka waxaa lagu bilaabaa xarfaha yaryar. Isticmaal "please" si aad u korantiso amarka: "Please turn left at the lights."',
          en: 'Directions use the imperative form: "Turn left." "Go straight." "Take the bus." Start the verb with a small letter. Add "please" to soften commands: "Please turn left at the lights."',
        },
        examples: ['Turn left.', 'Go straight for two minutes.', 'Take the first right.', 'Walk past the mosque.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar tilmaamaha macnahooda Soomaaliga', en: 'Match the direction phrase to its Somali meaning' },
        pairs: [
          { en: 'turn left', so: 'bidix u leex' },
          { en: 'go straight', so: 'toos u socd' },
          { en: 'on the right', so: 'midigta' },
          { en: 'at the end of', so: 'dhamaadkiisa' },
          { en: 'opposite', so: 'la soo horjeeda' },
          { en: 'past', so: 'ka gudub' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga tilmaamaha saxda ah', en: 'Fill in the correct direction word' },
        items: [
          { sentence: 'Go ___ past the mosque and then turn right.', answer: 'straight', options: ['straight', 'left', 'right', 'past'] },
          { sentence: 'Turn ___ at the traffic lights.', answer: 'right', options: ['right', 'straight', 'opposite', 'end'] },
          { sentence: 'The hospital is ___ the community centre.', answer: 'opposite', options: ['opposite', 'next to', 'past', 'behind'] },
          { sentence: 'It is ___ five minutes on foot.', answer: 'about', options: ['about', 'at', 'in', 'on'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro tilmaamaha saxda ah', en: 'Choose the correct direction' },
        items: [
          {
            sentence: 'The mosque is on your left side. What do you say?',
            options: ['The mosque is on the left.', 'The mosque is on the right.', 'Go straight for the mosque.', 'Turn right for the mosque.'],
            correct: 0,
            explanation: '"On the left" describes something to your left side.',
          },
          {
            sentence: 'You want someone to continue walking without turning. What do you say?',
            options: ['Go straight.', 'Turn left.', 'Turn right.', 'Stop here.'],
            correct: 0,
            explanation: '"Go straight" = continue in the same direction without turning.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum tilmaamahaan', en: 'Translate these directions' },
        items: [
          { source: 'Toos u socd, ka dib masjidka ku leex midig.', lang: 'so', answer: 'Go straight, then turn right at the mosque.' },
          { source: 'Isbitaalku wuxuu ku taallaa dhamaadka waddada.', lang: 'so', answer: 'The hospital is at the end of the road.' },
          { source: 'Beerka la soo horjeeda waa xarunta bulshada.', lang: 'so', answer: 'Opposite the park is the community centre.' },
          { source: 'Ku dhawaad toban daqiiqo lugaha ayay jirtaa.', lang: 'so', answer: 'It is about ten minutes on foot.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor tilmaamaha jidka', en: 'Write directions' },
        prompts: [
          { prompt: 'Give directions from your home to the nearest mosque. Use at least 4 direction phrases.', hint: 'Go straight... Turn left... Walk past... It is on the...' },
          { prompt: 'Write how to get from the Somali restaurant to the community centre.', hint: 'Go straight. Turn right. Walk for...' },
          { prompt: 'Write a polite question asking for directions to a bus stop.', hint: 'Excuse me, could you tell me how to get to...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida loo tilmaamo jidka. Xasuuso: turn left/right, go straight, at the end of, on the left/right, opposite. Weydiin礼節: "Excuse me, could you tell me how to get to...?"',
      en: 'Today you learned how to give directions. Remember: turn left/right, go straight, at the end of, on the left/right, opposite. Polite asking: "Excuse me, could you tell me how to get to...?"',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Safarka iyo Gaadiidka — sida loo safro magaalada iyo waddanka kale.',
      en: 'Next lesson: Transportation and Travel — how to travel around the city and abroad.',
    },
  },

  // ─── Lesson 8: Transportation and Travel ──────────────────────────────────
  {
    level: 2, lessonNumber: 8,
    title: { so: 'Safarka iyo Gaadiidka', en: 'Transportation and Travel' },
    goal: {
      so: 'Waxaad baranaysaa sida loo hadlo safarka — gaadiidka, biletaha, iyo wadahadlada safarka.',
      en: 'Learn how to talk about travel — transport, tickets, and travel conversations.',
    },
    introduction: {
      so: 'Nafisa waxay Dubai ka la guuraysaa Toronto si ay xaaskiis ugu biirto. Waxay u baahan tahay inay diyaaradda ku qabsato, bilet iibsato, iyo xafiiska diyaaradda ku hadeshid Ingiriisiga. Casharkani wuxuu ku barays ereyada iyo wadahadlada muhiimsan ee safarka.',
      en: 'Nafisa is moving from Dubai to Toronto to join her husband. She needs to book a flight, buy a ticket, and speak English at the airport. This lesson teaches important travel vocabulary and conversations.',
    },
    explanation: {
      so: 'Safarka Ingiriisiga waxaa ku jira: biletaha (single, return), waqtiyada (depart, arrive, on time, delayed), goobaha (airport, check-in, departure gate), iyo himilooyinka (book, cancel, confirm). Ficilada gaadiidka: take, drive, ride, fly, catch.',
      en: 'Travel in English involves: ticket types (single, return), timing (depart, arrive, on time, delayed), locations (airport, check-in, departure gate), and actions (book, cancel, confirm). Transport verbs: take, drive, ride, fly, catch.',
    },
    vocabulary: [
      { en: 'flight', so: 'duulimaad', phonetic: 'FLYT', pos: 'noun' },
      { en: 'ticket', so: 'bilet', phonetic: 'TIK-it', pos: 'noun' },
      { en: 'single', so: 'bilet hal dhinac ah', phonetic: 'SIN-gel', pos: 'adjective' },
      { en: 'return', so: 'bilet laba-dhinac ah', phonetic: 'reh-TURN', pos: 'adjective' },
      { en: 'depart', so: 'ka bax', phonetic: 'deh-PART', pos: 'verb' },
      { en: 'arrive', so: 'soo gaar', phonetic: 'ah-RYV', pos: 'verb' },
      { en: 'delayed', so: 'dib u dhacay', phonetic: 'deh-LAYD', pos: 'adjective' },
      { en: 'check-in', so: 'check-in', phonetic: 'CHEK-in', pos: 'noun/verb' },
      { en: 'boarding pass', so: 'kaarka gelitaanka diyaaradda', phonetic: 'BOR-ding PAS', pos: 'noun' },
      { en: 'passport', so: 'baasaboor', phonetic: 'PAS-port', pos: 'noun' },
      { en: 'book', so: 'qabso', phonetic: 'BUK', pos: 'verb' },
      { en: 'catch', so: 'qabso gaadiidka', phonetic: 'KACH', pos: 'verb' },
    ],
    sentences: [
      { en: 'I\'d like a return ticket to Mogadishu, please.', so: 'Waxaan jeclaan lahaa bilet laba-dhinac ah oo Muqdisho ah, fadlan.' },
      { en: 'The flight from Dubai to Toronto departs at 23:00.', so: 'Duulimaadka Dubai ilaa Toronto wuxuu kaa baxaa 23:00.' },
      { en: 'My flight is delayed by two hours.', so: 'Duulimaadkaygu wuxuu dib ugu dhacay laba saacadood.' },
      { en: 'Can I check in my luggage here?', so: 'Alaabadayda halkan check-in miyaan ku samayn karaa?' },
      { en: 'Where is the departure gate for the Nairobi flight?', so: 'Albaabka bixitaanka duulimaadka Nairobi xagee?' },
      { en: 'You need to show your passport and boarding pass.', so: 'Waxaad u baahan tahay inaad muujiso baasaboorkaaga iyo boarding pass-kaaga.' },
      { en: 'I always take the Jubba Airways flight to Hargeisa.', so: 'Waxaan had iyo jeer raacaa duulimaadka Jubba Airways ee Hargeysa.' },
      { en: 'I missed my bus — I need to catch the next one.', so: 'Baaskii baan waayay — waxaan u baahan yahay inaan qaabsado kii xiga.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Ficilada Gaadiidka: take, drive, ride, fly, catch', en: 'Transport Verbs: take, drive, ride, fly, catch' },
        content: {
          so: 'Take: take the bus, take a taxi, take the train. Drive: drive a car, drive to work. Ride: ride a bicycle, ride a horse. Fly: fly to London, fly from Dubai. Catch: catch a bus, catch a flight (marka ay ku dhow tahay bixitaanka).',
          en: 'Take: take the bus, take a taxi, take the train. Drive: drive a car, drive to work. Ride: ride a bicycle. Fly: fly to London, fly from Dubai. Catch: catch a bus, catch a flight (when it is almost leaving).',
        },
        examples: ['I take the bus to work.', 'She drives to the market.', 'He rides his bicycle on weekends.', 'We fly to Hargeisa for Eid.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the travel word to its Somali meaning' },
        pairs: [
          { en: 'flight', so: 'duulimaad' },
          { en: 'delayed', so: 'dib u dhacay' },
          { en: 'passport', so: 'baasaboor' },
          { en: 'return ticket', so: 'bilet laba-dhinac ah' },
          { en: 'depart', so: 'ka bax' },
          { en: 'arrive', so: 'soo gaar' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ficilka gaadiidka saxda ah', en: 'Fill in the correct transport verb' },
        items: [
          { sentence: 'I always ___ the bus to the Somali market.', answer: 'take', options: ['take', 'drive', 'fly', 'ride'] },
          { sentence: 'We ___ to Mogadishu every Eid.', answer: 'fly', options: ['fly', 'take', 'drive', 'ride'] },
          { sentence: 'Cabdi ___ his car to work every morning.', answer: 'drives', options: ['drives', 'takes', 'rides', 'flies'] },
          { sentence: 'I need to ___ the last bus or I will be late!', answer: 'catch', options: ['catch', 'miss', 'take', 'drive'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You want a ticket to go to Hargeisa AND come back. What do you ask for?',
            options: ['A return ticket', 'A single ticket', 'A boarding pass', 'A check-in'],
            correct: 0,
            explanation: 'A return ticket = bilet laba-dhinac ah — to go and come back.',
          },
          {
            sentence: 'Your flight was supposed to leave at 10am but it will leave at 1pm. The flight is:',
            options: ['delayed', 'on time', 'cancelled', 'early'],
            correct: 0,
            explanation: 'Delayed = dib u dhacay — later than planned.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan safarka', en: 'Translate these travel sentences' },
        items: [
          { source: 'Waxaan jeclaan lahaa bilet hal dhinac ah oo Muqdisho ah.', lang: 'so', answer: 'I\'d like a single ticket to Mogadishu.' },
          { source: 'Duulimaadkaygu wuxuu dib ugu dhacay hal saacad.', lang: 'so', answer: 'My flight is delayed by one hour.' },
          { source: 'Baasaboorkaaga iyo boarding pass-kaaga muuji.', lang: 'so', answer: 'Show your passport and boarding pass.' },
          { source: 'Goorma ayuu tareenku ka baxaa London?', lang: 'so', answer: 'What time does the train depart from London?' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor safarkii aad ugu dambeeyay', en: 'Write about your last journey' },
        prompts: [
          { prompt: 'Write about a journey you have made (real or imagined). Where did you go? How did you travel?', hint: 'I travelled to... I took the... The journey was...' },
          { prompt: 'Write two sentences about flying to Somalia for Eid.', hint: 'I fly to... every Eid. The flight takes...' },
          { prompt: 'Write a sentence about something that was delayed.', hint: 'My bus / flight was delayed by...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay ereyada safarka. Xasuuso: take/fly/drive/ride/catch — ficilada gaadiidka kala duwan. Single (hal dhinac), return (laba dhinac). Delayed = dib u dhacay. Depart = bax. Arrive = soo gaar.',
      en: 'Today you learned travel vocabulary. Remember: take/fly/drive/ride/catch — different transport verbs. Single (one way), return (round trip). Delayed = dib u dhacay. Depart = bax. Arrive = soo gaar.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Caafimaadka iyo Jirka — sida loo sharaxo xanuunka iyo sida loola hadlo dhakhtarka.',
      en: 'Next lesson: Health and the Body — how to describe illness and talk to a doctor.',
    },
  },

  // ─── Lesson 9: Health and the Body ───────────────────────────────────────
  {
    level: 2, lessonNumber: 9,
    title: { so: 'Caafimaadka iyo Jirka', en: 'Health and the Body' },
    goal: {
      so: 'Waxaad baranaysaa ereyada caafimaadka, xubnaha jirka, iyo sida loo sharaxo xanuunka dhakhtarka.',
      en: 'Learn health vocabulary, body parts, and how to describe illness to a doctor.',
    },
    introduction: {
      so: 'Hodan waxay xanuunsatay London. Waxay u baahan tahay inay isbitaalka tagto oo Ingiriisiga ku sharaxto waxa xanuunsanaya. "I have a headache. My throat is sore. I have a fever." Casharkani wuxuu ku barays sida xanuunka loo sheego.',
      en: 'Hodan is sick in London. She needs to go to the hospital and explain in English what is wrong. "I have a headache. My throat is sore. I have a fever." This lesson teaches how to describe illness.',
    },
    explanation: {
      so: 'Xanuunka sharaxista waxaa la isticmaalaa: "I have a + xanuun" (I have a headache, I have a cold), "My + xubin + hurts/is sore" (My back hurts, my throat is sore), "I feel + sifada" (I feel tired, I feel dizzy). Ficilada caafimaadka: take medicine, see a doctor, rest, recover.',
      en: 'Describing illness uses: "I have a + illness" (I have a headache, I have a cold), "My + body part + hurts/is sore" (My back hurts, my throat is sore), "I feel + adjective" (I feel tired, I feel dizzy). Health verbs: take medicine, see a doctor, rest, recover.',
    },
    vocabulary: [
      { en: 'headache', so: 'madax xanuun', phonetic: 'HED-ayk', pos: 'noun' },
      { en: 'fever', so: 'qandho', phonetic: 'FEE-ver', pos: 'noun' },
      { en: 'cough', so: 'qufac', phonetic: 'KOF', pos: 'noun' },
      { en: 'sore throat', so: 'doon xanuun', phonetic: 'SOR THROHT', pos: 'phrase' },
      { en: 'stomachache', so: 'calool xanuun', phonetic: 'STUM-ek-ayk', pos: 'noun' },
      { en: 'dizzy', so: 'wareersanaan', phonetic: 'DIZ-ee', pos: 'adjective' },
      { en: 'tired', so: 'daalan', phonetic: 'TYD', pos: 'adjective' },
      { en: 'prescription', so: 'warqadda dawooyinka', phonetic: 'preh-SKRIP-shun', pos: 'noun' },
      { en: 'appointment', so: 'ballan', phonetic: 'ah-POYNT-ment', pos: 'noun' },
      { en: 'take medicine', so: 'dawada cab', phonetic: 'TAYK MED-i-sin', pos: 'phrase' },
      { en: 'rest', so: 'nasoo', phonetic: 'REST', pos: 'verb' },
      { en: 'recover', so: 'bogsoo', phonetic: 'reh-KUV-er', pos: 'verb' },
    ],
    sentences: [
      { en: 'I have a headache and a fever.', so: 'Waxaan qabaa madax xanuun iyo qandho.' },
      { en: 'My throat is very sore.', so: 'Doonkaygu aad buu u xanuunayaa.' },
      { en: 'I feel dizzy and very tired.', so: 'Waxaan dareemayaa wareersanaan iyo daalnaan aad u badan.' },
      { en: 'I\'d like to make an appointment with the doctor.', so: 'Waxaan jeclaan lahaa inaan ballan dhakhtarka la sameeyo.' },
      { en: 'The doctor gave me a prescription for antibiotics.', so: 'Dhakhtarka wuxuu ii qoray warqad dawada antibiotics ah.' },
      { en: 'You need to rest and take this medicine twice a day.', so: 'Waxaad u baahan tahay inaad nasato oo maalinba laba jeer dawadan cabto.' },
      { en: 'I have been coughing for three days.', so: 'Saddex maalmood ayaan qufacayay.' },
      { en: 'She went to the Somali-speaking doctor at the community clinic.', so: 'Waxay tageysaa dhakhtarka Soomaaliga ku hadla ee dareerka bulshada.' },
    ],
    grammarNotes: [
      {
        title: { so: '"I have a..." vs "I feel..."', en: '"I have a..." vs "I feel..."' },
        content: {
          so: '"I have a + xanuun" = xanuun gaar ah: "I have a headache / cold / fever." "I feel + sifada" = dareen guud: "I feel tired / dizzy / better / worse." "My ___ hurts" = xubin gaar ah: "My head hurts. My back hurts."',
          en: '"I have a + noun illness" = specific illness: "I have a headache / cold / fever." "I feel + adjective" = general feeling: "I feel tired / dizzy / better / worse." "My ___ hurts" = a specific body part: "My head hurts."',
        },
        examples: ['I have a cold.', 'I have a fever.', 'I feel very tired.', 'My back hurts. My throat is sore.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar xanuunka macnehiisa Soomaaliga', en: 'Match the health word to its Somali meaning' },
        pairs: [
          { en: 'headache', so: 'madax xanuun' },
          { en: 'fever', so: 'qandho' },
          { en: 'dizzy', so: 'wareersanaan' },
          { en: 'appointment', so: 'ballan' },
          { en: 'prescription', so: 'warqadda dawooyinka' },
          { en: 'recover', so: 'bogsoo' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga saxda ah', en: 'Fill in the correct word' },
        items: [
          { sentence: 'I have a ___ — my head is very painful.', answer: 'headache', options: ['headache', 'fever', 'cough', 'stomachache'] },
          { sentence: 'She feels very ___. She needs to sleep.', answer: 'tired', options: ['tired', 'dizzy', 'sore', 'recover'] },
          { sentence: 'I need to make an ___ to see the doctor.', answer: 'appointment', options: ['appointment', 'prescription', 'medicine', 'clinic'] },
          { sentence: 'Take ___ twice a day and rest.', answer: 'medicine', options: ['medicine', 'appointment', 'prescription', 'fever'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You want to tell the doctor your stomach is hurting. What do you say?',
            options: ['My stomach hurts.', 'I have a stomach.', 'My stomach feels.', 'The stomach hurts me.'],
            correct: 0,
            explanation: '"My stomach hurts" = the correct way to say a body part is in pain.',
          },
          {
            sentence: 'You feel like the room is spinning. Which word describes this?',
            options: ['dizzy', 'tired', 'sore', 'cold'],
            correct: 0,
            explanation: 'Dizzy = wareersanaan — the feeling that everything is spinning.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan caafimaadka', en: 'Translate this health conversation' },
        items: [
          { source: 'Waxaan qabaa qandho iyo qufac.', lang: 'so', answer: 'I have a fever and a cough.' },
          { source: 'Doonkaygu aad buu u xanuunayaa saddex maalmood.', lang: 'so', answer: 'My throat has been sore for three days.' },
          { source: 'Waxaad u baahan tahay inaad nasato oo biyaha badan cabto.', lang: 'so', answer: 'You need to rest and drink plenty of water.' },
          { source: 'Goorma ayay bilaabatay xanuunkaagu?', lang: 'so', answer: 'When did your illness start?' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor wadahadal dhakhtar', en: 'Write a doctor conversation' },
        prompts: [
          { prompt: 'Write what you would say to a doctor if you had a cold and headache.', hint: 'Doctor: How can I help? You: I have a... and my...' },
          { prompt: 'Write two sentences about how you feel right now using "I feel" and "I have".', hint: 'I feel... I have a...' },
          { prompt: 'Write what a doctor might say to you when you are ill.', hint: 'You need to rest... Take this medicine... Drink plenty of...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay ereyada caafimaadka. Xasuuso: "I have a + xanuun", "I feel + sifada", "My ___ hurts". Ereyada muhiimsan: headache, fever, cough, appointment, prescription, rest, recover.',
      en: 'Today you learned health vocabulary. Remember: "I have a + illness", "I feel + adjective", "My ___ hurts". Key words: headache, fever, cough, appointment, prescription, rest, recover.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Dugsiga iyo Shaqada — erayada aad u baahan tahay halkee aad tagto.',
      en: 'Next lesson: School and Work — vocabulary you need wherever you go.',
    },
  },

  // ─── Lesson 10: School and Work ───────────────────────────────────────────
  {
    level: 2, lessonNumber: 10,
    title: { so: 'Dugsiga iyo Shaqada', en: 'School and Work' },
    goal: {
      so: 'Waxaad baranaysaa erayada dugsiga iyo shaqada, si aad ugu hadashid xaaladahan maalinlaha ah.',
      en: 'Learn school and work vocabulary so you can talk about these everyday situations.',
    },
    introduction: {
      so: 'Axmed wuxuu ku noolaa Minneapolis muddo ah. Wuxuu u baahan yahay Ingiriisi si uu ugu shaqeeyo isbitaalka iyo u galo jaamacadda. Carruurtii oo dhamaatay waxay ku jiraan dugsiyo badan oo gobolka ah. Casharkani wuxuu ku barays ereyada dugsiga iyo shaqada.',
      en: 'Axmed has lived in Minneapolis for a while. He needs English to work at the hospital and attend university. His children are in various local schools. This lesson teaches school and work vocabulary.',
    },
    explanation: {
      so: 'Dugsiga: subject (mawduuc), exam (imtixaan), grade (darajada), essay (maqaal), deadline (waqtiga la dhameeyaa), pass/fail (guul/guul-daro). Shaqada: job (shaqo), salary (mushaar), apply (codsasho), interview (wareysiga), boss (maamule), colleague (shaqo-jir), shift (xilliga shaqada).',
      en: 'School: subject, exam, grade, essay, deadline, pass/fail. Work: job, salary, apply, interview, boss, colleague, shift. Both contexts share words like: hard-working, responsible, experience, qualification.',
    },
    vocabulary: [
      { en: 'subject', so: 'mawduuc', phonetic: 'SUB-jikt', pos: 'noun' },
      { en: 'exam', so: 'imtixaan', phonetic: 'ig-ZAM', pos: 'noun' },
      { en: 'grade', so: 'darajo', phonetic: 'GRAYD', pos: 'noun' },
      { en: 'deadline', so: 'waqtiga dhamaadka', phonetic: 'DED-lyn', pos: 'noun' },
      { en: 'salary', so: 'mushaar', phonetic: 'SAL-er-ee', pos: 'noun' },
      { en: 'apply for a job', so: 'shaqo u codsasho', phonetic: 'ah-PLY for a JOB', pos: 'phrase' },
      { en: 'interview', so: 'wareysiga shaqada', phonetic: 'IN-ter-vyoo', pos: 'noun' },
      { en: 'colleague', so: 'shaqo-jir', phonetic: 'KOL-eeg', pos: 'noun' },
      { en: 'shift', so: 'xilliga shaqada', phonetic: 'SHIFT', pos: 'noun' },
      { en: 'qualification', so: 'xirfad / shahaadad', phonetic: 'kwol-ih-fih-KAY-shun', pos: 'noun' },
      { en: 'hard-working', so: 'hawl-yahan', phonetic: 'HARD-WUR-king', pos: 'adjective' },
      { en: 'experience', so: 'khibrad', phonetic: 'eks-PEER-ee-uns', pos: 'noun' },
    ],
    sentences: [
      { en: 'Axmed is studying for his nursing exam next week.', so: 'Axmed wuxuu u diyaargaroobayaa imtixaankiisa kalkaalinta toddobaadka dambe.' },
      { en: 'The deadline for the essay is this Friday.', so: 'Maqaalka waqtiga dhamaadka waa Jimcahan.' },
      { en: 'She got a good grade in her English course.', so: 'Waxay heshay darajad wanaagsan koorsadeeda Ingiriisiga.' },
      { en: 'I applied for a job at the Somali community centre.', so: 'Waxaan u codsaday shaqo xarunta bulshada Soomaalida.' },
      { en: 'My interview is at ten o\'clock tomorrow morning.', so: 'Wareysigaygu waa berri subax gar ah toban saacadood.' },
      { en: 'My colleague Nafisa is very hard-working.', so: 'Shaqo-jirkayga Nafisa aad bay u hawl-yahan tahay.' },
      { en: 'The night shift starts at eleven pm.', so: 'Shiftiga habeenka wuxuu bilaabmaa kow iyo toban pm.' },
      { en: 'She has five years of experience in healthcare.', so: 'Waxay leedahay shan sano oo khibrad ah caafimaadka.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Hadda Socda (Present Continuous)', en: 'Present Continuous for Current Activities' },
        content: {
          so: '"Am/is/are + verb + -ing" waxaa la isticmaalaa marka la hadlayo wax hadda socda. "Axmed is studying for his exam." "She is applying for a job." Ma ahayn caado — waa xaaladda hadda.',
          en: '"Am/is/are + verb + -ing" is used for things happening right now or around now. "Axmed is studying for his exam." "She is applying for a job." It is not a habit — it is a current situation.',
        },
        examples: ['I am studying English.', 'She is preparing for an interview.', 'They are working the night shift.', 'He is applying for a job.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the word to its Somali meaning' },
        pairs: [
          { en: 'exam', so: 'imtixaan' },
          { en: 'salary', so: 'mushaar' },
          { en: 'interview', so: 'wareysiga shaqada' },
          { en: 'colleague', so: 'shaqo-jir' },
          { en: 'deadline', so: 'waqtiga dhamaadka' },
          { en: 'hard-working', so: 'hawl-yahan' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ereyga saxda ah', en: 'Fill in the correct word' },
        items: [
          { sentence: 'Hodan is ___ for a nursing job at the hospital.', answer: 'applying', options: ['applying', 'applied', 'apply', 'applies'] },
          { sentence: 'My ___ at the community centre is at 9am tomorrow.', answer: 'interview', options: ['interview', 'exam', 'deadline', 'shift'] },
          { sentence: 'She is very ___ — she works from morning to night.', answer: 'hard-working', options: ['hard-working', 'lazy', 'qualified', 'experienced'] },
          { sentence: 'He has ten years of ___ working with Somali families.', answer: 'experience', options: ['experience', 'salary', 'subject', 'grade'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'Axmed is studying RIGHT NOW. Which tense is this?',
            options: ['Present continuous', 'Present simple', 'Past simple', 'Future'],
            correct: 0,
            explanation: '"Is studying" = present continuous — happening right now.',
          },
          {
            sentence: 'She works the night shift. What hours might this be?',
            options: ['11pm to 7am', '9am to 5pm', '8am to 4pm', '6pm to 7pm'],
            correct: 0,
            explanation: 'Night shift = xilliga shaqada habeenka — usually late evening to early morning.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Faadumo waxay u codsanaysaa shaqo isbitaalka London.', lang: 'so', answer: 'Faadumo is applying for a job at the hospital in London.' },
          { source: 'Wareysigaygu waa maanta saac shan.', lang: 'so', answer: 'My interview is today at five o\'clock.' },
          { source: 'Shaqo-jirka Axmed waa hawl-yahan oo khibrad badan leh.', lang: 'so', answer: 'Axmed\'s colleague is hard-working and very experienced.' },
          { source: 'Imtixaanka Ingiriisiga waa berri — waan diyaaranayaa.', lang: 'so', answer: 'The English exam is tomorrow — I am preparing.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor ku saabsan shaqadaada ama barashadaada', en: 'Write about your work or studies' },
        prompts: [
          { prompt: 'Write about your current job or studies using present continuous.', hint: 'I am studying... / I am working at...' },
          { prompt: 'Write what qualifications or experience you have.', hint: 'I have... years of experience. / I have a qualification in...' },
          { prompt: 'Write about a Somali professional you admire (family or community member).', hint: 'She/He works as a... She/He is very...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay ereyada dugsiga iyo shaqada. Xasuuso: present continuous (is/are + verb-ing) = wax hadda socda. Ereyada muhiimsan: exam, deadline, salary, interview, colleague, experience, hard-working.',
      en: 'Today you learned school and work vocabulary. Remember: present continuous (is/are + verb-ing) = something happening now. Key words: exam, deadline, salary, interview, colleague, experience, hard-working.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Muraadyada iyo Wakhtiga Xorra — waxa aad samaysaa marka aadan shaqaynin.',
      en: 'Next lesson: Hobbies and Free Time — what you do when you are not working.',
    },
  },
]
