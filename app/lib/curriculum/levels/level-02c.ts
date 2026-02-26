import type { Lesson } from '../types'

export const lessonsC: Lesson[] = [
  // ─── Lesson 11: Hobbies and Free Time ────────────────────────────────────
  {
    level: 2, lessonNumber: 11,
    title: { so: 'Muraadyada iyo Wakhtiga Xorra', en: 'Hobbies and Free Time' },
    goal: {
      so: 'Waxaad baranaysaa sida looga hadlo muraadyada iyo waxa aad samaysaa wakhtiga xorra.',
      en: 'Learn how to talk about hobbies and what you do in your free time.',
    },
    introduction: {
      so: 'Sabtida Nafisa waxay aaddaa xarunta bulshada Toronto. Waxay ku qanaanaysaa Qur\'aanka, ciyaaraysaa kubadda cagta, oo karaysaa cunto Soomaali ah oo asxaabteeda u keenaysa. Muraadyada waa qayb muhiim ah oo isjidhitaanka bulshada ah. Casharkani wuxuu ku barays sida loo hadlo.',
      en: 'On Saturdays, Nafisa goes to the Toronto community centre. She recites the Quran, plays football, and cooks Somali food to bring for her friends. Hobbies are an important part of social life. This lesson teaches you how to talk about them.',
    },
    explanation: {
      so: 'Muraadyada lagu sheego waxaa la isticmaalaa: "I enjoy + verb-ing" (I enjoy cooking), "I like + verb-ing" (I like reading), "I am interested in + noun/verb-ing" (I am interested in photography), "I love + verb-ing" (I love playing football). "I don\'t like + verb-ing" = diidmo.',
      en: 'Talking about hobbies uses: "I enjoy + verb-ing" (I enjoy cooking), "I like + verb-ing" (I like reading), "I am interested in + noun/verb-ing" (I am interested in photography), "I love + verb-ing" (I love playing football). "I don\'t like + verb-ing" = negative.',
    },
    vocabulary: [
      { en: 'cooking', so: 'karinta', phonetic: 'KUK-ing', pos: 'noun' },
      { en: 'reading', so: 'akhrinta', phonetic: 'REED-ing', pos: 'noun' },
      { en: 'football', so: 'kubadda cagta', phonetic: 'FUT-bawl', pos: 'noun' },
      { en: 'swimming', so: 'dabaasha', phonetic: 'SWIM-ing', pos: 'noun' },
      { en: 'photography', so: 'sawirada qaadista', phonetic: 'foh-TOG-rah-fee', pos: 'noun' },
      { en: 'gardening', so: 'beeraha tending', phonetic: 'GAR-den-ing', pos: 'noun' },
      { en: 'I enjoy', so: 'Waxaan ku raaxaystaa', phonetic: 'I en-JOY', pos: 'phrase' },
      { en: 'I love', so: 'Aad ayaan u jeclahay', phonetic: 'I LUV', pos: 'phrase' },
      { en: 'I am interested in', so: 'Xiiseeya', phonetic: 'I am IN-trest-id IN', pos: 'phrase' },
      { en: 'in my free time', so: 'wakhtiga xorriyada', phonetic: 'in my FREE TYM', pos: 'phrase' },
      { en: 'community centre', so: 'xarunta bulshada', phonetic: 'keh-MYOO-ni-tee SEN-ter', pos: 'noun' },
      { en: 'weekend', so: 'dhamaadka toddobaadka', phonetic: 'WEEK-end', pos: 'noun' },
    ],
    sentences: [
      { en: 'In my free time, I enjoy cooking Somali food for my family.', so: 'Wakhtiga xorriyada, waxaan ku raaxaystaa karinta cuntada Soomaalida ee qoyskaaga.' },
      { en: 'Cabdi loves playing football at the community centre.', so: 'Cabdi aad ayuu u jeclahay kubadda cagta xarunta bulshada.' },
      { en: 'I am interested in learning Arabic and English at the same time.', so: 'Waxaan xiiseeyaa barashadda Carabi iyo Ingiriisiga isla markaaba.' },
      { en: 'On weekends, we visit family and have big meals together.', so: 'Fasaxyada, waxaan qoyska booqdaa oo waxaan wada cunaa cunto weyn.' },
      { en: 'Nafisa enjoys reading — she reads books about Somali history.', so: 'Nafisa waxay ku raaxaystaa akhrinta — waxay akhriyaa buugaag ku saabsan taariikhda Soomaalida.' },
      { en: 'I don\'t like cold weather — I prefer to stay home and drink tea.', so: 'Ma jecli cimilada qabow — waxaan doorbidaa inaan guriga joogaa shaah cabaan.' },
      { en: 'What do you do at weekends?', so: 'Dhamaadka toddobaadka maxaad samaysaa?' },
      { en: 'I usually go to the tea house with my friends after prayers.', so: 'Caadi ahaan xaanada shaaha ayaan la aadaa asxaabahayga ka dib salaadda.' },
    ],
    grammarNotes: [
      {
        title: { so: '"Like/Love/Enjoy" + Verb-ing', en: '"Like/Love/Enjoy" + Verb-ing' },
        content: {
          so: 'Ka dib erayada "like", "love", "enjoy", "hate", "don\'t mind" — isticmaal verb + "-ing": I enjoy cooking. I love playing football. I hate waking up early. I don\'t mind cleaning.',
          en: 'After "like", "love", "enjoy", "hate", "don\'t mind" — use verb + "-ing": I enjoy cooking. I love playing football. I hate waking up early. I don\'t mind cleaning.',
        },
        examples: ['I love cooking canjeero.', 'She enjoys reading Somali poetry.', 'He hates waking up late.', 'I don\'t mind cooking every day.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ficilka saxda ah (+ing)', en: 'Fill in the correct verb form (+ing)' },
        items: [
          { sentence: 'I enjoy ___ Somali food for big family gatherings. (cook)', answer: 'cooking', options: ['cooking', 'cook', 'cooked', 'cooks'] },
          { sentence: 'Nafisa loves ___ Quranic recitation in the evenings. (practise)', answer: 'practising', options: ['practising', 'practise', 'practised', 'to practise'] },
          { sentence: 'He is interested in ___ the community football team. (join)', answer: 'joining', options: ['joining', 'join', 'joins', 'joined'] },
          { sentence: 'I don\'t like ___ up before the sun rises. (wake)', answer: 'waking', options: ['waking', 'wake', 'wakes', 'woken'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the word to its Somali meaning' },
        pairs: [
          { en: 'cooking', so: 'karinta' },
          { en: 'swimming', so: 'dabaasha' },
          { en: 'in my free time', so: 'wakhtiga xorriyada' },
          { en: 'I enjoy', so: 'waxaan ku raaxaystaa' },
          { en: 'weekend', so: 'dhamaadka toddobaadka' },
          { en: 'community centre', so: 'xarunta bulshada' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'I enjoy ___ at the community centre.',
            options: ['volunteering', 'to volunteer', 'volunteer', 'volunteered'],
            correct: 0,
            explanation: 'After "enjoy", use verb + -ing: volunteering.',
          },
          {
            sentence: 'What is the correct sentence?',
            options: ['She loves cooking for her family.', 'She loves cook for her family.', 'She loves to cooking.', 'She love cooking.'],
            correct: 0,
            explanation: '"She loves cooking" = correct. loves + verb-ing.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Wakhtiga xorriyada waxaan jeclahay inaan suuqa Soomaalida aado.', lang: 'so', answer: 'In my free time I enjoy going to the Somali market.' },
          { source: 'Cabdi wuxuu ku raaxaystaa kubadda cagta ciyaarta.', lang: 'so', answer: 'Cabdi enjoys playing football.' },
          { source: 'Ma jecli bandhigga baraha bulshada — wakhti badan ayuu qaataa.', lang: 'so', answer: 'I don\'t like scrolling social media — it takes too much time.' },
          { source: 'Fasaxyada waxaan aadaa xarunta bulshada oo waxaan samaystaa xirfadaha.', lang: 'so', answer: 'On weekends I go to the community centre and practise skills.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor ku saabsan muraadyadaada', en: 'Write about your hobbies' },
        prompts: [
          { prompt: 'Write three things you enjoy doing in your free time.', hint: 'In my free time, I enjoy... I love... I also like...' },
          { prompt: 'Write one hobby that is connected to your Somali identity.', hint: 'I enjoy... because it reminds me of Somalia / my family / Eid...' },
          { prompt: 'Write what you do on weekends with family or friends.', hint: 'On weekends, my family... / I usually go to...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida loo hadlo muraadyada. Xasuuso: enjoy/like/love/hate + verb-ing. "In my free time I enjoy + verb-ing." Muraadyada muhiimsan: cooking, reading, football, swimming, photography.',
      en: 'Today you learned how to talk about hobbies. Remember: enjoy/like/love/hate + verb-ing. "In my free time I enjoy + verb-ing." Key hobbies: cooking, reading, football, swimming, photography.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Guriga iyo Guryaha — sida loo sharaxo gurigaaga iyo qolalka.',
      en: 'Next lesson: House and Home — how to describe your home and its rooms.',
    },
  },

  // ─── Lesson 12: House and Home ────────────────────────────────────────────
  {
    level: 2, lessonNumber: 12,
    title: { so: 'Guriga iyo Guryaha', en: 'House and Home' },
    goal: {
      so: 'Waxaad baranaysaa erayada guriga, qolalka, iyo sida loo sharaxo aagga aad ku nooshahay.',
      en: 'Learn house vocabulary, rooms, and how to describe where you live.',
    },
    introduction: {
      so: 'Faadumo waxay ka guurtay guri kireeyste ah oo Minneapolis ku yaalla apartment cusub oo ka weyn. Waxay u sheegtaa hooyadeed Mogadishu telefoonka: "It has three bedrooms, a living room, a big kitchen, and a small garden." Casharkani wuxuu ku barays erayada guriga.',
      en: 'Faadumo has moved from a rented room in Minneapolis to a bigger apartment. She tells her mother in Mogadishu on the phone: "It has three bedrooms, a living room, a big kitchen, and a small garden." This lesson teaches house vocabulary.',
    },
    explanation: {
      so: 'Gurigaagu waxaa lagu sharaxaa: nooca (flat, house, apartment), qolalka (bedroom, living room, kitchen, bathroom), caagaarka (sofa, fridge, wardrobe), iyo xagga (upstairs, downstairs, next to, opposite). "It has" waxaa la isticmaalaa marka la sheego gurigu waxa ku jiro.',
      en: 'Your home is described by: type (flat, house, apartment), rooms (bedroom, living room, kitchen, bathroom), furniture (sofa, fridge, wardrobe), and location (upstairs, downstairs, next to, opposite). "It has" is used to say what the home contains.',
    },
    vocabulary: [
      { en: 'flat / apartment', so: 'guri dabaqan ah', phonetic: 'FLAT / AP-art-ment', pos: 'noun' },
      { en: 'living room', so: 'qolka fadhida', phonetic: 'LIV-ing ROOM', pos: 'noun' },
      { en: 'bedroom', so: 'qolka seylada', phonetic: 'BED-room', pos: 'noun' },
      { en: 'kitchen', so: 'jiko', phonetic: 'KICH-en', pos: 'noun' },
      { en: 'bathroom', so: 'musqusha', phonetic: 'BATH-room', pos: 'noun' },
      { en: 'garden', so: 'beer', phonetic: 'GAR-den', pos: 'noun' },
      { en: 'upstairs', so: 'xagga sare', phonetic: 'UP-stairz', pos: 'adverb' },
      { en: 'downstairs', so: 'xagga hoose', phonetic: 'DOWN-stairz', pos: 'adverb' },
      { en: 'rent', so: 'kireyso', phonetic: 'RENT', pos: 'verb/noun' },
      { en: 'landlord', so: 'milkiilaha guriga', phonetic: 'LAND-lord', pos: 'noun' },
      { en: 'move in', so: 'ka soo gal', phonetic: 'MOOV IN', pos: 'phrasal verb' },
      { en: 'cosy', so: 'raaxaysan / dhalaal ah', phonetic: 'KOH-zee', pos: 'adjective' },
    ],
    sentences: [
      { en: 'I live in a flat in East London.', so: 'Waxaan ku noolahay guri dabaqan ah oo East London ku yaalla.' },
      { en: 'The flat has two bedrooms and one bathroom.', so: 'Gurigu wuxuu leeyahay laba qolood oo seylada ah iyo musqul keli ah.' },
      { en: 'My mother\'s house in Mogadishu is big and cosy.', so: 'Guriga hooyaday Muqdisho waa weyn oo raaxaysan.' },
      { en: 'We moved into our new flat last month.', so: 'Bishan tegaysay ayaannu gurigii cusub galay.' },
      { en: 'The bedrooms are upstairs and the kitchen is downstairs.', so: 'Qolalka seylada waxay ku yaalaan xagga sare, jikadana waxay ku taallaa hoose.' },
      { en: 'Our landlord is a very kind Somali man.', so: 'Milkiilaha gurigeennu waa nin Soomaali ah oo aad u naxariis badan.' },
      { en: 'I pay rent every month by bank transfer.', so: 'Kireystaha waxaan ku bixiyaa lacag-wareejin bankiga bil kasta.' },
      { en: 'There is a small garden where the children play.', so: 'Waxaa jira beer yar oo caruurtu ku ciyaaraan.' },
    ],
    grammarNotes: [
      {
        title: { so: '"It has" vs "There is / There are"', en: '"It has" vs "There is / There are"' },
        content: {
          so: '"It has" = waxaa leh (possession): "The flat has three bedrooms." "There is/are" = waxaa jira (existence): "There is a garden." Labadaba waa sax marka la hadlayo guriga, laakiin macna kala duwan bay leeyihiin.',
          en: '"It has" = possession: "The flat has three bedrooms." "There is/are" = existence: "There is a garden." Both are correct when talking about a home but have different meanings.',
        },
        examples: ['The house has a big kitchen.', 'There is a beautiful garden.', 'It has three bedrooms.', 'There are two bathrooms upstairs.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar qolka macnehiisa Soomaaliga', en: 'Match the room to its Somali name' },
        pairs: [
          { en: 'bedroom', so: 'qolka seylada' },
          { en: 'kitchen', so: 'jiko' },
          { en: 'living room', so: 'qolka fadhida' },
          { en: 'bathroom', so: 'musqusha' },
          { en: 'garden', so: 'beer' },
          { en: 'upstairs', so: 'xagga sare' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi "it has" ama "there is/are"', en: 'Fill in "it has" or "there is/are"' },
        items: [
          { sentence: 'The flat ___ two bedrooms and a garden.', answer: 'has', options: ['has', 'have', 'is', 'are'] },
          { sentence: '___ a big kitchen downstairs.', answer: 'There is', options: ['There is', 'There are', 'It has', 'Has'] },
          { sentence: '___ three bathrooms in the house.', answer: 'There are', options: ['There are', 'There is', 'It has', 'Has'] },
          { sentence: 'My new flat ___ a small balcony.', answer: 'has', options: ['has', 'have', 'is', 'are'] },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Waxaan ku noolahay guri dabaqan ah oo leh saddex qolood.', lang: 'so', answer: 'I live in a flat with three bedrooms.' },
          { source: 'Qolalka seylada waxay ku yaalaan xagga sare.', lang: 'so', answer: 'The bedrooms are upstairs.' },
          { source: 'Guriga hooyaday Hargeysa waa weyn oo qurux badan.', lang: 'so', answer: 'My mother\'s house in Hargeisa is big and beautiful.' },
          { source: 'Kireystaha waxaan bixiyaa berri bil kasta.', lang: 'so', answer: 'I pay rent on the first of every month.' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'Which room do you sleep in?',
            options: ['Bedroom', 'Kitchen', 'Living room', 'Bathroom'],
            correct: 0,
            explanation: 'You sleep in the bedroom. Bedroom = qolka seylada.',
          },
          {
            sentence: 'Faadumo pays her landlord every month. This is called:',
            options: ['rent', 'salary', 'fee', 'price'],
            correct: 0,
            explanation: 'Rent = kireeysta — money paid to live in someone\'s property.',
          },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Sharax gurigaaga', en: 'Describe your home' },
        prompts: [
          { prompt: 'Describe your current home in 3–4 sentences.', hint: 'I live in a... It has... There is/are... My favourite room is...' },
          { prompt: 'Describe your childhood home or family home in Somalia.', hint: 'My family home in... has... There is a garden where...' },
          { prompt: 'Compare your home now with your home in Somalia.', hint: 'My home here is... but my family home in Somalia is...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay erayada guriga. Xasuuso: "It has" (possession) vs "There is/are" (existence). Qolalka: bedroom, living room, kitchen, bathroom, garden. Noocyada guryaha: flat, apartment, house.',
      en: 'Today you learned house vocabulary. Remember: "It has" (possession) vs "There is/are" (existence). Rooms: bedroom, living room, kitchen, bathroom, garden. Home types: flat, apartment, house.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Dharka iyo Iibsashada — sida loo iibsado dhar suuqa.',
      en: 'Next lesson: Clothes and Shopping — how to buy clothes at a shop.',
    },
  },

  // ─── Lesson 13: Clothes and Shopping ─────────────────────────────────────
  {
    level: 2, lessonNumber: 13,
    title: { so: 'Dharka iyo Iibsashada', en: 'Clothes and Shopping' },
    goal: {
      so: 'Waxaad baranaysaa magacyada dharka iyo sida looga iibsado dukaanka.',
      en: 'Learn clothing vocabulary and how to shop for clothes.',
    },
    introduction: {
      so: 'Eid waa maalin Axmed uu iibsanayaa dhar cusub. Wuxuu aadaa suuqa Soomaalida Toronto. Wuxuu raadiyaa kamiskiis iyo surwaalkiis Ciidda. Casharkani wuxuu ku barays dharka ereyada iyo iibsashada dukaanka.',
      en: 'Eid is a day when Axmed buys new clothes. He goes to the Toronto Somali market. He is looking for a shirt and trousers for Eid. This lesson teaches clothing vocabulary and how to shop for clothes.',
    },
    explanation: {
      so: 'Dharka iibsashada waxaa lagu isticmaalaa: "I\'m looking for..." (waxaan raadiyaa...), "Do you have this in a different size/colour?" (Cabbirkan kale/midabkan kale ma leedahay?), "Can I try it on?" (Miyaan arki karaa?), "It fits well / it is too big/small" (Wuu ku habboon yahay / aad buu u weyn/yar).',
      en: 'Clothes shopping uses: "I\'m looking for..." "Do you have this in a different size/colour?" "Can I try it on?" "It fits well / it is too big/small."',
    },
    vocabulary: [
      { en: 'shirt / thobe', so: 'garan / khamis', phonetic: 'SHURT / THOHB', pos: 'noun' },
      { en: 'trousers', so: 'surwaal', phonetic: 'TROW-zerz', pos: 'noun' },
      { en: 'dress', so: 'qanjero / gabasaar', phonetic: 'DRES', pos: 'noun' },
      { en: 'hijab / scarf', so: 'hijab / maydhac', phonetic: 'HEE-jab / SKARF', pos: 'noun' },
      { en: 'shoes', so: 'kabo', phonetic: 'SHOOZ', pos: 'noun' },
      { en: 'size', so: 'cabbir', phonetic: 'SYZ', pos: 'noun' },
      { en: 'try on', so: 'xidho si aad u aragto', phonetic: 'TRY ON', pos: 'phrasal verb' },
      { en: 'it fits', so: 'wuu ku habboon yahay', phonetic: 'IT FITS', pos: 'phrase' },
      { en: 'too big', so: 'aad u weyn', phonetic: 'TOO BIG', pos: 'phrase' },
      { en: 'too small', so: 'aad u yar', phonetic: 'TOO SMAWL', pos: 'phrase' },
      { en: 'changing room', so: 'qolka xirashada', phonetic: 'CHAYNJ-ing ROOM', pos: 'noun' },
      { en: 'sale', so: 'iibinta qiimaha yaraatay', phonetic: 'SAYL', pos: 'noun' },
    ],
    sentences: [
      { en: 'I\'m looking for a white thobe for Eid.', so: 'Waxaan raadiyaa khamis cad oo Ciidda ah.' },
      { en: 'Do you have this dress in a larger size?', so: 'Shaadhadaan cabbir ka weyn ma leedahay?' },
      { en: 'Can I try it on, please?', so: 'Miyaan arki karaa, fadlan?' },
      { en: 'Where is the changing room?', so: 'Qolka xirashada xagee?' },
      { en: 'This shirt fits perfectly — I\'ll take it.', so: 'Garantani si fiican ayay ugu habboon tahay — waan qaadanayaa.' },
      { en: 'These trousers are too small. Do you have a larger size?', so: 'Surwaalkan aad buu u yar yahay. Cabbir ka weyn ma leedahay?' },
      { en: 'Everything is twenty percent off — it\'s Eid sale!', so: 'Wax walba labaatan boqolkiib ayaa ka dhacay — waa Eid sale!' },
      { en: 'My mother always buys the children new clothes for Eid.', so: 'Hooyaday waxay had iyo jeer u iibisaa caruurta dhar cusub Ciidda.' },
    ],
    grammarNotes: [
      {
        title: { so: '"I\'m looking for" vs "I\'d like"', en: '"I\'m looking for" vs "I\'d like"' },
        content: {
          so: '"I\'m looking for" = raadinta wax gaar ah marka aadan hubin in la heli karo: "I\'m looking for a white thobe." "I\'d like" = dalbasho wax la og yahay in jiro: "I\'d like this shirt in size medium."',
          en: '"I\'m looking for" = searching for something specific when unsure if it\'s available: "I\'m looking for a white thobe." "I\'d like" = ordering something you know is available: "I\'d like this shirt in size medium."',
        },
        examples: ['I\'m looking for a hijab in blue.', 'I\'d like a medium size, please.', 'I\'m looking for shoes for Eid.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar dharka macnehiisa Soomaaliga', en: 'Match the clothing to its Somali name' },
        pairs: [
          { en: 'thobe / shirt', so: 'khamis / garan' },
          { en: 'trousers', so: 'surwaal' },
          { en: 'dress', so: 'gabasaar' },
          { en: 'shoes', so: 'kabo' },
          { en: 'hijab', so: 'hijab' },
          { en: 'size', so: 'cabbir' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga saxda ah', en: 'Fill in the correct word' },
        items: [
          { sentence: 'I\'m ___ for a white shirt for Eid.', answer: 'looking', options: ['looking', 'seeing', 'searching', 'wanting'] },
          { sentence: 'Can I try ___ please?', answer: 'it on', options: ['it on', 'on it', 'it up', 'on them'] },
          { sentence: 'These trousers are ___ small.', answer: 'too', options: ['too', 'very', 'so', 'much'] },
          { sentence: 'Where is the ___ room?', answer: 'changing', options: ['changing', 'clothing', 'dressing', 'fitting'] },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan dukaanka', en: 'Translate this clothes shop conversation' },
        items: [
          { source: 'Waxaan raadiyaa khamis cad oo Ciidda ah.', lang: 'so', answer: 'I\'m looking for a white thobe for Eid.' },
          { source: 'Cabbir kaan ma leedahay? Tan aad bay u yar tahay.', lang: 'so', answer: 'Do you have a bigger size? This is too small.' },
          { source: 'Haa, medium-ka ayaad beegtaa. Arki?', lang: 'so', answer: 'Yes, the medium will fit you. Can I try it on?' },
          { source: 'Si fiican ayay ku habboon tahay — waan qaadanayaa.', lang: 'so', answer: 'It fits perfectly — I\'ll take it.' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You want to see if a shirt fits before buying it. What do you say?',
            options: ['Can I try it on?', 'Can I buy it?', 'Is it the right colour?', 'How much is it?'],
            correct: 0,
            explanation: '"Can I try it on?" = asking to wear the item to see if it fits.',
          },
          {
            sentence: 'The trousers are size 30 but you need size 34. What do you say?',
            options: ['Do you have these in a larger size?', 'These are too expensive.', 'I don\'t like the colour.', 'Where is the changing room?'],
            correct: 0,
            explanation: '"Do you have these in a larger size?" = asking for a bigger size.',
          },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor iibsashada dharka Ciidda', en: 'Write about Eid clothes shopping' },
        prompts: [
          { prompt: 'Write about what you look for when buying Eid clothes.', hint: 'For Eid, I look for... I usually buy... The colour I prefer is...' },
          { prompt: 'Write a 3-line conversation with a shopkeeper buying a thobe or dress.', hint: 'You: I\'m looking for... Seller: We have... You: Can I try...?' },
          { prompt: 'Write about a time you bought something and it didn\'t fit.', hint: 'I bought a... but it was too... I had to exchange it.' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay dharka iyo iibsashada. Xasuuso: "I\'m looking for" (raadin), "Can I try it on?" (arki), "It fits" (wuu ku habboon), "too big/small" (aad u weyn/yar). Dharka: shirt, trousers, dress, hijab, shoes.',
      en: 'Today you learned clothes and shopping vocabulary. Remember: "I\'m looking for" (searching), "Can I try it on?" "It fits" "too big/small". Clothes: shirt, trousers, dress, hijab, shoes.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Cunto Dalbasho — sida looga dalabto maqaayadda Soomaalida.',
      en: 'Next lesson: Ordering Food — how to order at a Somali restaurant.',
    },
  },

  // ─── Lesson 14: Ordering Food ─────────────────────────────────────────────
  {
    level: 2, lessonNumber: 14,
    title: { so: 'Cunto Dalbasho', en: 'Ordering Food' },
    goal: {
      so: 'Waxaad baranaysaa sida looga dalabto cunto maqaayadda iyo sida loo sharaxo cuntooyinka aad jeceshahay.',
      en: 'Learn how to order food at a restaurant and describe the food you like.',
    },
    introduction: {
      so: 'Hodan iyo asxaabteeda waxay aadaan maqaayadda Soomaalida London — Nabad Restaurant. Waxay u baahan yihiin inaay Ingiriisiga ku dalabaan cuntada. Waxay jeclaan lahaayeen canjeero, suqaar, iyo shaah macaan. Casharkani wuxuu ku barays sida cuntada looga dalabto.',
      en: 'Hodan and her friends go to the Somali restaurant in London — Nabad Restaurant. They need to order food in English. They would like canjeero, suqaar, and sweet tea. This lesson teaches how to order food.',
    },
    explanation: {
      so: 'Maqaayadda dalabashada waxaa la isticmaalaa: "I\'d like..." (waxaan jeclaan lahaa...), "Can I have...?" (miyaan heli karaa...?), "What do you recommend?" (Maxaad ku talmeysaa?), "Is that spicy?" (Ma kulul baa?), "The bill, please." (Bilka, fadlan). Cuntooyinka Soomaalida: canjeero, suqaar, hilib ari, maraq, cambuulo, sambuusa.',
      en: 'Restaurant ordering uses: "I\'d like..." "Can I have...?" "What do you recommend?" "Is that spicy?" "The bill, please." Somali foods: canjeero, suqaar, hilib ari (goat meat), maraq (broth), cambuulo, sambuusa.',
    },
    vocabulary: [
      { en: 'I\'d like to order', so: 'Waxaan jeclaan lahaa inaan dalabto', phonetic: 'IYD LYK to OR-der', pos: 'phrase' },
      { en: 'Can I have...?', so: 'Miyaan heli karaa...?', phonetic: 'KAN I HAV', pos: 'question' },
      { en: 'What do you recommend?', so: 'Maxaad ku talmeysaa?', phonetic: 'WUT DOO YOO rek-eh-MEND', pos: 'question' },
      { en: 'starter', so: 'cuntada bilowga', phonetic: 'STAR-ter', pos: 'noun' },
      { en: 'main course', so: 'cuntada weyn', phonetic: 'MAYN KORS', pos: 'noun' },
      { en: 'dessert', so: 'cuntada macmacaan', phonetic: 'deh-ZURT', pos: 'noun' },
      { en: 'bill', so: 'biilka', phonetic: 'BIL', pos: 'noun' },
      { en: 'tip', so: 'abaalmarinta', phonetic: 'TIP', pos: 'noun' },
      { en: 'spicy', so: 'kulul / xawaashaad badan', phonetic: 'SPY-see', pos: 'adjective' },
      { en: 'mild', so: 'xawaash yar', phonetic: 'MYLD', pos: 'adjective' },
      { en: 'canjeero', so: 'canjeero', phonetic: 'kan-JEE-roh', pos: 'noun' },
      { en: 'suqaar', so: 'suqaar', phonetic: 'soo-KAR', pos: 'noun' },
    ],
    sentences: [
      { en: 'I\'d like to order canjeero with suqaar, please.', so: 'Waxaan jeclaan lahaa inaan dalabto canjeero iyo suqaar, fadlan.' },
      { en: 'Can I have a glass of water and sweet tea?', so: 'Miyaan heli karaa biyo iyo shaah macaan?' },
      { en: 'What do you recommend today?', so: 'Maanta maxaad ku talmeysaa?' },
      { en: 'I recommend the goat meat stew — it is excellent today.', so: 'Waxaan ku talineynaa maraqda hiibka ari ah — maanta way fiican tahay.' },
      { en: 'Is the suqaar spicy? I cannot eat very spicy food.', so: 'Suqaarku ma kulul baa? Ma awoodi karo cunto aad u kulul.' },
      { en: 'For dessert, I\'d like xalwo, please.', so: 'Cuntada macmacaan, waxaan jeclaan lahaa xalwo, fadlan.' },
      { en: 'Can we have the bill, please?', so: 'Biilka noo keen, fadlan?' },
      { en: 'The food was delicious — truly like being in Mogadishu!', so: 'Cuntadu waa macnayd — dhab ahaantii sidii Muqdisho!' },
    ],
    grammarNotes: [
      {
        title: { so: 'Dalabashada: "I\'d like" + Noun ama "Can I have" + Noun', en: 'Ordering: "I\'d like" + Noun or "Can I have" + Noun' },
        content: {
          so: 'Labadaba waa sax maqaayadda: "I\'d like canjeero" = "Can I have canjeero?" "I\'d like" waa ka rasmiga ah yar. Ku darso "please" dhamaadka si loogu korantiyo: "I\'d like canjeero, please."',
          en: 'Both are correct in a restaurant: "I\'d like canjeero" = "Can I have canjeero?" "I\'d like" is slightly more formal. Add "please" at the end to make it polite: "I\'d like canjeero, please."',
        },
        examples: ['I\'d like the suqaar, please.', 'Can I have a sweet tea?', 'We\'d like two portions of canjeero.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the word to its Somali meaning' },
        pairs: [
          { en: 'starter', so: 'cuntada bilowga' },
          { en: 'main course', so: 'cuntada weyn' },
          { en: 'bill', so: 'biilka' },
          { en: 'tip', so: 'abaalmarinta' },
          { en: 'spicy', so: 'kulul' },
          { en: 'mild', so: 'xawaash yar' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga saxda ah', en: 'Fill in the correct word' },
        items: [
          { sentence: 'I\'d like ___ order canjeero with suqaar.', answer: 'to', options: ['to', 'a', 'for', 'the'] },
          { sentence: 'What do you ___? The goat stew is very good today.', answer: 'recommend', options: ['recommend', 'suggest', 'advise', 'like'] },
          { sentence: 'Can we have the ___, please? We need to pay.', answer: 'bill', options: ['bill', 'tip', 'menu', 'order'] },
          { sentence: 'Is the food very ___? I prefer mild food.', answer: 'spicy', options: ['spicy', 'sweet', 'sour', 'mild'] },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan maqaayadda', en: 'Translate this restaurant conversation' },
        items: [
          { source: 'Maxaad dooneysaa? (garson)', lang: 'so', answer: 'What would you like? (waiter)' },
          { source: 'Waxaan jeclaan lahaa canjeero iyo suqaar, fadlan.', lang: 'so', answer: 'I\'d like canjeero and suqaar, please.' },
          { source: 'Suqaarku ma kulul baa?', lang: 'so', answer: 'Is the suqaar spicy?' },
          { source: 'Biilka noo keen, fadlan — annagu waan bixinaynaa.', lang: 'so', answer: 'Can we have the bill please — we would like to pay.' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You want to ask the waiter what is good today. What do you say?',
            options: ['What do you recommend?', 'What is on the menu?', 'Can I see the bill?', 'How spicy is the food?'],
            correct: 0,
            explanation: '"What do you recommend?" = asking for the waiter\'s suggestion.',
          },
          {
            sentence: 'You want a sweet tea. What do you say?',
            options: ['Can I have a sweet tea, please?', 'Give me sweet tea.', 'Sweet tea now.', 'I want tea sweet.'],
            correct: 0,
            explanation: '"Can I have a sweet tea, please?" is the correct polite form.',
          },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor wadahadal maqaayadda Soomaalida', en: 'Write a Somali restaurant conversation' },
        prompts: [
          { prompt: 'Write a full restaurant order for yourself and a friend at a Somali restaurant.', hint: 'We\'d like... Can we have... Is the... spicy?' },
          { prompt: 'Describe your favourite Somali dish in two sentences.', hint: 'My favourite Somali food is... It is... and...' },
          { prompt: 'Write how to politely ask for the bill.', hint: 'Excuse me, can we have the bill please?' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida cuntada looga dalabto. Xasuuso: "I\'d like..." / "Can I have...?" = dalabashada. "What do you recommend?" = talinta. "The bill, please." = biilka. Cuntooyinka Soomaalida: canjeero, suqaar, maraq, xalwo.',
      en: 'Today you learned how to order food. Remember: "I\'d like..." / "Can I have...?" = ordering. "What do you recommend?" = asking for suggestions. "The bill, please." = paying. Somali foods: canjeero, suqaar, maraq, xalwo.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Wadahadallada Telefoonka — sida loo hadlo telefoonka si rasmiga ah.',
      en: 'Next lesson: Phone Conversations — how to speak on the phone formally.',
    },
  },

  // ─── Lesson 15: Phone Conversations ──────────────────────────────────────
  {
    level: 2, lessonNumber: 15,
    title: { so: 'Wadahadallada Telefoonka', en: 'Phone Conversations' },
    goal: {
      so: 'Waxaad baranaysaa sida loo hadlo telefoonka — si rasmiga ah iyo si saaxiib ah.',
      en: 'Learn how to speak on the phone — both formally and informally.',
    },
    introduction: {
      so: 'Xamdi waxay wacaysaa isbitaalka London si ballan loo sameeyo. Isbitaalku wuxuu kula hadli doonaa Ingiriisiga. Waxay sidoo kale taleefanka ka gaadsiisaa hooyadeed Muqdisho. Labadaba waxay u baahan tahay hadalka telefoonka. Casharkani wuxuu barayaa labada nooc.',
      en: 'Xamdi is calling a London hospital to make an appointment. The hospital will speak with her in English. She also calls her mother in Mogadishu. Both need phone conversation skills. This lesson teaches both types.',
    },
    explanation: {
      so: 'Telefoonka rasmiga (formal): "Hello, this is Xamdi Hassan calling." "I\'d like to make an appointment." "Could I speak to Dr. Ahmed, please?" Telefoonka saaxiibta (informal): "Hi Hooyo! It\'s me, Xamdi." "How is everyone?" "I\'ll call you back later." Kalimada muhiimsan: hold on, speak up, bad line, call back.',
      en: 'Formal phone: "Hello, this is Xamdi Hassan calling." "I\'d like to make an appointment." "Could I speak to Dr. Ahmed, please?" Informal phone: "Hi Hooyo! It\'s me, Xamdi." "How is everyone?" "I\'ll call you back later." Key words: hold on, speak up, bad line, call back.',
    },
    vocabulary: [
      { en: 'This is ... calling', so: '... ayaa wacaya', phonetic: 'THIS IZ ... KAWL-ing', pos: 'phrase' },
      { en: 'Could I speak to...?', so: '... kula hadli karaa?', phonetic: 'KUD I SPEEK to', pos: 'question' },
      { en: 'Hold on, please', so: 'Yara sug, fadlan', phonetic: 'HOHLD ON PLEEZ', pos: 'phrase' },
      { en: 'I\'ll put you through', so: 'Waxaan ku xidaynaa', phonetic: 'IYL PUT YOO THROO', pos: 'phrase' },
      { en: 'I\'m afraid he/she is not available', so: 'Afeef, hadda kuma jiraan', phonetic: 'IYM eh-FRAYD hee IZ NOT eh-VAY-leh-bel', pos: 'phrase' },
      { en: 'call back', so: 'dib u wac', phonetic: 'KAWL BAK', pos: 'phrasal verb' },
      { en: 'leave a message', so: 'farriin tag', phonetic: 'LEEV eh MES-ij', pos: 'phrase' },
      { en: 'bad line', so: 'xiriir liita', phonetic: 'BAD LYN', pos: 'phrase' },
      { en: 'speak up', so: 'kori', phonetic: 'SPEEK UP', pos: 'phrasal verb' },
      { en: 'I\'ll call you back', so: 'Dib ayaan kugu wici doonaa', phonetic: 'IYL KAWL YOO BAK', pos: 'phrase' },
      { en: 'missed call', so: 'wac la waayay', phonetic: 'MIST KAWL', pos: 'phrase' },
      { en: 'How can I help you?', so: 'Sideen ku caawin karaa?', phonetic: 'HOW KAN I HELP YOO', pos: 'question' },
    ],
    sentences: [
      { en: 'Hello, this is Xamdi Hassan calling from London.', so: 'Nabadgelyo, Xamdi Hassan ayaa wacaya oo London ka timid.' },
      { en: 'Could I speak to Dr. Ahmed, please?', so: 'Dr. Ahmed kula hadli karaa, fadlan?' },
      { en: 'I\'m afraid the doctor is not available right now. Can I take a message?', so: 'Afeef, dhakhtarku hadda kuma jiraan. Farriinta ma qaadan karaa?' },
      { en: 'I\'d like to make an appointment for next Tuesday, please.', so: 'Waxaan jeclaan lahaa ballan Talaadaha dambe, fadlan.' },
      { en: 'Sorry, it\'s a bad line — could you speak up, please?', so: 'Raali ahow, xiriirku waa liita — kor u qaad codkaaga, fadlan?' },
      { en: 'I missed your call — I\'ll call you back this evening.', so: 'Wacidkii baan waayay — fiidkii ayaan kugu dib u wici doonaa.' },
      { en: 'Hi Hooyo! It\'s me, Hodan. How is everyone back home?', so: 'Hooyo Nabad! Anigaa ah, Hodan. Dadkii guriga sidee bay yihiin?' },
      { en: 'The line is breaking up — I\'ll call you again on WhatsApp.', so: 'Xiriirku wuu jebinayaa — WhatsApp ayaan ku dib u wiciyaa.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Hadalka Rasmiga vs Saaxiibta Telefoonka', en: 'Formal vs Informal Phone Language' },
        content: {
          so: 'Rasmiga: "Hello, this is ___." "Could I speak to...?" "I\'m afraid he is not available." Saaxiibta: "Hi, it\'s me, ___." "Is she there?" "Tell her I called." Kala xulo nooca saxda ah xaaladda ku xidnaan doonta.',
          en: 'Formal: "Hello, this is ___." "Could I speak to...?" "I\'m afraid he is not available." Informal: "Hi, it\'s me, ___." "Is she there?" "Tell her I called." Choose the appropriate style for the situation.',
        },
        examples: [
          'Formal: Hello, this is Axmed Hassan calling.',
          'Informal: Hi Hooyo, it\'s me, Axmed!',
          'Formal: Could I speak to the manager, please?',
          'Informal: Is Nafisa there?',
        ],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the phone phrase to its Somali meaning' },
        pairs: [
          { en: 'Hold on, please', so: 'Yara sug, fadlan' },
          { en: 'call back', so: 'dib u wac' },
          { en: 'leave a message', so: 'farriin tag' },
          { en: 'speak up', so: 'kori codkaaga' },
          { en: 'bad line', so: 'xiriir liita' },
          { en: 'missed call', so: 'wac la waayay' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga saxda ah', en: 'Fill in the correct phrase' },
        items: [
          { sentence: 'Hello, ___ Xamdi Hassan calling from London.', answer: 'this is', options: ['this is', 'I am', 'here is', 'that is'] },
          { sentence: 'I\'m afraid Dr. Ahmed is not ___. Can I take a message?', answer: 'available', options: ['available', 'here', 'there', 'present'] },
          { sentence: 'Sorry, it\'s a bad ___. Could you speak up?', answer: 'line', options: ['line', 'call', 'phone', 'signal'] },
          { sentence: 'I\'ll ___ you back this evening.', answer: 'call', options: ['call', 'phone', 'ring', 'speak'] },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan telefoonka', en: 'Translate this phone conversation' },
        items: [
          { source: 'Nabadgelyo, Xamdi Hassan ayaa wacaya.', lang: 'so', answer: 'Hello, this is Xamdi Hassan calling.' },
          { source: 'Ballan miyaan samaysan karaa dhakhtarka?', lang: 'so', answer: 'Could I make an appointment with the doctor?' },
          { source: 'Afeef, maanta dhakhtarku buxy yahay.', lang: 'so', answer: 'I\'m afraid the doctor is busy today.' },
          { source: 'Berri miyaan dib u wici karaa?', lang: 'so', answer: 'Can I call back tomorrow?' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You are calling a hospital. How do you introduce yourself?',
            options: ['Hello, this is Axmed Hassan calling.', 'Hi, it\'s me, Axmed.', 'Is the doctor there?', 'I need an appointment.'],
            correct: 0,
            explanation: '"Hello, this is ___ calling." is the formal way to introduce yourself on the phone.',
          },
          {
            sentence: 'The person you want is busy. You want to leave information. What do you ask?',
            options: ['Can I leave a message?', 'Can I speak louder?', 'Can I call back?', 'Is the line bad?'],
            correct: 0,
            explanation: '"Can I leave a message?" = farriin tag — leaving information for someone who is busy.',
          },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor wadahadal telefoon', en: 'Write a phone conversation' },
        prompts: [
          { prompt: 'Write a formal phone conversation to make a doctor\'s appointment.', hint: 'Hello, this is... I\'d like to make an appointment... Is Tuesday...?' },
          { prompt: 'Write an informal phone call to your mother in Somalia.', hint: 'Hi Hooyo! It\'s me... How is everyone? I miss you...' },
          { prompt: 'Write what you say when the line is bad and you cannot hear clearly.', hint: 'Sorry, it\'s a bad line. Could you speak up / call me back?' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay hadalka telefoonka. Rasmiga: "This is ___ calling." "Could I speak to...?" "I\'m afraid ___." Saaxiibta: "Hi, it\'s me!" "Is she there?" Ereyada: hold on, call back, leave a message, speak up.',
      en: 'Today you learned phone conversations. Formal: "This is ___ calling." "Could I speak to...?" "I\'m afraid ___." Informal: "Hi, it\'s me!" "Is she there?" Key words: hold on, call back, leave a message, speak up.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Qorsheynta — sida loo sameeyo qorsheyaal Ingiriisiga.',
      en: 'Next lesson: Making Plans — how to make plans and arrangements in English.',
    },
  },

  // ─── Lesson 16: Making Plans ──────────────────────────────────────────────
  {
    level: 2, lessonNumber: 16,
    title: { so: 'Qorsheynta', en: 'Making Plans' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sameeyo qorsheyaal, loo dhiiri galeeyo dadka, oo loo xidho ballamada.',
      en: 'Learn how to make plans, invite people, and confirm arrangements.',
    },
    introduction: {
      so: 'Ciidda maalintii, Faadumo waxay u wacaysaa asxaabteeda Toronto si ay isugu yimaadaan gurigeeda. "Are you free on Saturday?" "Would you like to come for Eid dinner?" "What time shall we meet?" Casharkani wuxuu ku barays ereyada iyo qaababka qorsheynta.',
      en: 'On Eid morning, Faadumo is calling her friends in Toronto to come together to her home. "Are you free on Saturday?" "Would you like to come for Eid dinner?" "What time shall we meet?" This lesson teaches planning vocabulary and phrases.',
    },
    explanation: {
      so: 'Qorsheynta waxaa la isticmaalaa: "Are you free on...?" (Ma xorta maalintaas?), "Would you like to...?" (Miyaad jeclaan lahayd...?), "Shall we meet at...?" (Miyaannu kulmaan...?), "I\'m afraid I can\'t make it" (Afeef, ma awoodi karo), "That works for me" (Taasi waxay ii shaqaysaa), "See you then" (Marka aynu isku aragno).',
      en: 'Making plans uses: "Are you free on...?" "Would you like to...?" "Shall we meet at...?" "I\'m afraid I can\'t make it." "That works for me." "See you then."',
    },
    vocabulary: [
      { en: 'Are you free?', so: 'Ma xortaa?', phonetic: 'AR YOO FREE', pos: 'question' },
      { en: 'Would you like to...?', so: 'Miyaad jeclaan lahayd...?', phonetic: 'WUD YOO LYK to', pos: 'question' },
      { en: 'Shall we...?', so: 'Miyaannu...?', phonetic: 'SHAL WEE', pos: 'question' },
      { en: 'That works for me', so: 'Taasi waxay ii shaqaysaa', phonetic: 'THAT WURKS for MEE', pos: 'phrase' },
      { en: 'I\'m afraid I can\'t make it', so: 'Afeef, ma awoodi karo', phonetic: 'IYM eh-FRAYD I KANT MAYK IT', pos: 'phrase' },
      { en: 'How about...?', so: 'Maxaa ku saabsan...?', phonetic: 'HOW eh-BOWT', pos: 'phrase' },
      { en: 'See you then', so: 'Marka aynu isku aragno', phonetic: 'SEE YOO THEN', pos: 'phrase' },
      { en: 'I\'ll be there', so: 'Waan joogi doonaa', phonetic: 'IYL BEE THER', pos: 'phrase' },
      { en: 'Let me check', so: 'Ha aan eegee', phonetic: 'LET MEE CHEK', pos: 'phrase' },
      { en: 'Can we reschedule?', so: 'Waqti kale miyaannu dhigan karnaa?', phonetic: 'KAN WEE ree-SHED-yool', pos: 'question' },
      { en: 'looking forward to it', so: 'Aad ayaan u rajeeyaa', phonetic: 'LUK-ing FOR-ward to IT', pos: 'phrase' },
      { en: 'bring along', so: 'soo kaxee', phonetic: 'BRING eh-LONG', pos: 'phrasal verb' },
    ],
    sentences: [
      { en: 'Are you free this Saturday for Eid dinner?', so: 'Sabtigaan xortaa casho Ciidda?' },
      { en: 'Would you like to come to our Eid celebration?', so: 'Miyaad jeclaan lahayd inaad timaado xafladda Ciiddeenna?' },
      { en: 'That sounds wonderful — I\'ll be there!', so: 'Taasi aad bay u fiican tahay — waan joogi doonaa!' },
      { en: 'Shall we meet at the community centre at three o\'clock?', so: 'Miyaannu xarunta bulshada ku kulmaan saddex saacadood?' },
      { en: 'I\'m afraid I can\'t make it — I have a prior commitment.', so: 'Afeef, ma awoodi karo — waxaan hayaa ballan hore.' },
      { en: 'How about Sunday instead?', so: 'Maxaa ku saabsan Axadda halkii?' },
      { en: 'Feel free to bring the whole family along!', so: 'Xorriyo raali — qoyskaaga oo dhan soo kaxee!' },
      { en: 'I\'m really looking forward to seeing everyone.', so: 'Aad ayaan u rajeeyaa inaan dhammaan aragto.' },
    ],
    grammarNotes: [
      {
        title: { so: '"Going to" si loo sheego Qorshaha', en: '"Going to" for Plans' },
        content: {
          so: '"Going to + verb" waxaa la isticmaalaa qorsheyaasha la go\'an yahay: "I am going to cook canjeero for Eid." "We are going to visit the community centre." Kala sooc: "I will" = go\'an kama ahayn hore, "going to" = la diyaariyay.',
          en: '"Going to + verb" is used for plans already decided: "I am going to cook canjeero for Eid." "We are going to visit the community centre." Contrast: "I will" = decided right now, "going to" = already planned.',
        },
        examples: ['I am going to make Eid dinner on Saturday.', 'We are going to meet at the mosque first.', 'She is going to bring sambuusa.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga qorsheynta saxda ah', en: 'Fill in the correct planning phrase' },
        items: [
          { sentence: '___ you free this Saturday for Eid?', answer: 'Are', options: ['Are', 'Is', 'Do', 'Would'] },
          { sentence: '___ we meet at the mosque at two o\'clock?', answer: 'Shall', options: ['Shall', 'Will', 'Are', 'Do'] },
          { sentence: 'I\'m afraid I ___ make it — I have work.', answer: 'can\'t', options: ['can\'t', 'don\'t', 'won\'t', 'am not'] },
          { sentence: 'I am ___ to cook canjeero for everyone.', answer: 'going', options: ['going', 'will', 'planning', 'want'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the phrase to its Somali meaning' },
        pairs: [
          { en: 'Are you free?', so: 'Ma xortaa?' },
          { en: 'That works for me', so: 'Taasi waxay ii shaqaysaa' },
          { en: 'I\'ll be there', so: 'Waan joogi doonaa' },
          { en: 'See you then', so: 'Marka aynu isku aragno' },
          { en: 'looking forward to it', so: 'aad ayaan u rajeeyaa' },
          { en: 'bring along', so: 'soo kaxee' },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum wadahadalkaan qorsheynta', en: 'Translate this planning conversation' },
        items: [
          { source: 'Sabtigaan xortaa casho Ciidda?', lang: 'so', answer: 'Are you free this Saturday for Eid dinner?' },
          { source: 'Haa! Aad ayaan u rajeeyaa. Goorta?', lang: 'so', answer: 'Yes! I\'m really looking forward to it. What time?' },
          { source: 'Toddoba saacadood. Qoyskaaga oo dhan soo kaxee!', lang: 'so', answer: 'Seven o\'clock. Bring the whole family along!' },
          { source: 'Waa la doonayaa. Marka aynu isku aragno!', lang: 'so', answer: 'Wonderful. See you then!' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor qorsheyaal', en: 'Write plans' },
        prompts: [
          { prompt: 'Write an invitation to a friend for an Eid celebration using "Would you like to...?" and "going to".', hint: 'Would you like to come...? I am going to cook...' },
          { prompt: 'Write a polite way to decline an invitation.', hint: 'I\'m afraid I can\'t make it — I have... How about...?' },
          { prompt: 'Write about your plans for next Eid using "going to".', hint: 'For Eid, I am going to... We are going to...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay qorsheynta. Xasuuso: "Are you free?" "Would you like to...?" "Shall we...?" "Going to" = qorsheyaal la go\'an yahay. "I can\'t make it" = diidmo xushmad leh.',
      en: 'Today you learned making plans. Remember: "Are you free?" "Would you like to...?" "Shall we...?" "Going to" = decided plans. "I can\'t make it" = polite refusal.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Dhacdadii Hore — ficilada nidaamka hore ee joogtada ah.',
      en: 'Next lesson: Past Tense — regular verbs and talking about what happened.',
    },
  },

  // ─── Lesson 17: Past Tense — Regular Verbs ───────────────────────────────
  {
    level: 2, lessonNumber: 17,
    title: { so: 'Nidaamka Hore — Ficilada Joogtada ah', en: 'Past Tense — Regular Verbs' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sameeyo nidaamka hore ee ficilada joogtada ah (+ ed).',
      en: 'Learn how to form the simple past tense using regular verbs (+ ed).',
    },
    introduction: {
      so: 'Cabdi wuxuu u sheegayaa hooyadiis Muqdisho waxa dhacay toddobaadkii hore. "I worked extra shifts. I called my brother. I cooked suqaar for the family gathering." Dhammaan ficiladan waxay ku jiraan nidaamka hore. Casharkani wuxuu ku barays ficilada joogtada ah (-ed).',
      en: 'Cabdi is telling his mother in Mogadishu what happened last week. "I worked extra shifts. I called my brother. I cooked suqaar for the family gathering." All these verbs are in the past tense. This lesson teaches regular past tense verbs (-ed).',
    },
    explanation: {
      so: 'Ficilada joogtada ah (regular verbs) nidaamka hore: ficil + -ed. Walk → walked. Cook → cooked. Call → called. Work → worked. Xeerarka: ficil ku dhammaada -e: add -d only (dance → danced). Ficil ku dhammaada consonant + y: y → ied (study → studied). Hal-xarfo vowel + consonant: double final letter (stop → stopped).',
      en: 'Regular verbs in the past: verb + -ed. Walk → walked. Cook → cooked. Call → called. Work → worked. Rules: verb ending in -e: add -d only (dance → danced). Verb ending in consonant + y: y → ied (study → studied). Short vowel + consonant: double final letter (stop → stopped).',
    },
    vocabulary: [
      { en: 'walked', so: 'lugtii socday', phonetic: 'WAWKT', pos: 'verb (past)' },
      { en: 'cooked', so: 'kariiyay', phonetic: 'KUKT', pos: 'verb (past)' },
      { en: 'called', so: 'wacay', phonetic: 'KAWLD', pos: 'verb (past)' },
      { en: 'worked', so: 'shaqeeyay', phonetic: 'WURKT', pos: 'verb (past)' },
      { en: 'studied', so: 'bartay', phonetic: 'STUD-eed', pos: 'verb (past)' },
      { en: 'visited', so: 'booqday', phonetic: 'VIZ-it-id', pos: 'verb (past)' },
      { en: 'lived', so: 'noolaaday', phonetic: 'LIVD', pos: 'verb (past)' },
      { en: 'arrived', so: 'soo gaadhay', phonetic: 'ah-RYVD', pos: 'verb (past)' },
      { en: 'yesterday', so: 'shalay', phonetic: 'YES-ter-day', pos: 'adverb' },
      { en: 'last week', so: 'toddobaadkii hore', phonetic: 'LAST WEEK', pos: 'phrase' },
      { en: 'last year', so: 'sanadkii hore', phonetic: 'LAST YEER', pos: 'phrase' },
      { en: 'ago', so: 'ka hor', phonetic: 'eh-GOH', pos: 'adverb' },
    ],
    sentences: [
      { en: 'Last night, I cooked canjeero for the family.', so: 'Xalay, waxaan kariiyay canjeero qoyskaaga.' },
      { en: 'Faadumo called her mother in Mogadishu yesterday.', so: 'Faadumo shalay waxay wacday hooyadeed Muqdisho.' },
      { en: 'Axmed worked three extra shifts last week.', so: 'Axmed toddobaadkii hore wuxuu shaqeeyay saddex shift oo dheeraad ah.' },
      { en: 'I visited the Somali community centre two days ago.', so: 'Laba maalmood ka hor waxaan booqday xarunta bulshada Soomaalida.' },
      { en: 'We arrived in London five years ago.', so: 'Shan sano ka hor ayaannu London soo gaadhay.' },
      { en: 'She studied English at the community college.', so: 'Waxay bartay Ingiriisi kollejka bulshada.' },
      { en: 'He walked to the mosque for Fajr prayer.', so: 'Wuxuu masjidka lugta u socday Fajr salaadda.' },
      { en: 'We lived in Dubai before moving to Toronto.', so: 'Waxaannu noolaaday Dubai intaannu Toronto u guurnay.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Nidaamka Hore: Diidmo iyo Su\'aal', en: 'Past Tense: Negatives and Questions' },
        content: {
          so: 'Diidmo: did not + ficil base: "I did not cook." "She did not call." Su\'aal: Did + magac + ficil base?: "Did you call her?" "Did Axmed work yesterday?" Jawaab: "Yes, I did." / "No, I didn\'t."',
          en: 'Negative: did not + base verb: "I did not cook." "She did not call." Question: Did + subject + base verb?: "Did you call her?" "Did Axmed work yesterday?" Answer: "Yes, I did." / "No, I didn\'t."',
        },
        examples: ['I did not cook yesterday.', 'She did not call.', 'Did you visit the market? Yes, I did.', 'Did he work? No, he didn\'t.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ficilka nidaamka hore saxda ah', en: 'Fill in the correct past tense form' },
        items: [
          { sentence: 'Yesterday, Hodan ___ her mother in Hargeisa. (call)', answer: 'called', options: ['called', 'calls', 'calling', 'call'] },
          { sentence: 'Axmed ___ extra shifts last week. (work)', answer: 'worked', options: ['worked', 'works', 'working', 'work'] },
          { sentence: 'We ___ in London for three years. (live)', answer: 'lived', options: ['lived', 'lives', 'living', 'live'] },
          { sentence: 'She ___ English at the community college. (study)', answer: 'studied', options: ['studied', 'studies', 'studying', 'study'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ficilka macnehiisa nidaamka hore', en: 'Match the verb to its past tense form' },
        pairs: [
          { en: 'walk → walked', so: 'socod → socdaan' },
          { en: 'cook → cooked', so: 'kari → kariiyay' },
          { en: 'call → called', so: 'wac → wacay' },
          { en: 'arrive → arrived', so: 'soo gaadh → soo gaadhay' },
          { en: 'study → studied', so: 'baro → bartay' },
          { en: 'visit → visited', so: 'booqo → booqday' },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan nidaamka hore', en: 'Translate these past tense sentences' },
        items: [
          { source: 'Shalay waxaan kariiyay suqaar qoyskaaga.', lang: 'so', answer: 'Yesterday I cooked suqaar for the family.' },
          { source: 'Nafisa waxay bartay Ingiriisi London.', lang: 'so', answer: 'Nafisa studied English in London.' },
          { source: 'Ma wacnin hooyaday shalay — waxaan u daba gali doonaa.', lang: 'so', answer: 'I did not call my mother yesterday — I will follow up.' },
          { source: 'Goorma ayaad London timid?', lang: 'so', answer: 'When did you arrive in London?' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro ficilka saxda ah nidaamka hore', en: 'Choose the correct past tense verb' },
        items: [
          {
            sentence: 'She ___ her family in Mogadishu last Sunday.',
            options: ['called', 'calls', 'is calling', 'will call'],
            correct: 0,
            explanation: '"Called" is the simple past of "call". "Last Sunday" tells us it is past tense.',
          },
          {
            sentence: 'Did Axmed ___ at the hospital last night?',
            options: ['work', 'worked', 'working', 'works'],
            correct: 0,
            explanation: 'After "Did", always use the base verb (no -ed): "Did he work?"',
          },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor nidaamka hore', en: 'Write in past tense' },
        prompts: [
          { prompt: 'Write three things you did yesterday using past tense verbs.', hint: 'Yesterday I cooked... I called... I walked...' },
          { prompt: 'Write when you (or your family) arrived in your current city.', hint: 'We arrived in... ___ years ago.' },
          { prompt: 'Write one thing you did NOT do last week using "did not".', hint: 'I did not...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay ficilada joogtada ah nidaamka hore. Xasuuso: ficil + -ed (walked, cooked, called). Xeerarka gaarka ah: study → studied, dance → danced, stop → stopped. Diidmo: did not + base ficil. Su\'aal: Did + subject + base ficil?',
      en: 'Today you learned regular past tense verbs. Remember: verb + -ed (walked, cooked, called). Special rules: study → studied, dance → danced, stop → stopped. Negative: did not + base verb. Question: Did + subject + base verb?',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Mustaqbalka — sida "going to" loo isticmaalo qorsheyaasha mustaqbalka.',
      en: 'Next lesson: Future Tense — how to use "going to" and "will" for future plans.',
    },
  },

  // ─── Lesson 18: Future: Going to ─────────────────────────────────────────
  {
    level: 2, lessonNumber: 18,
    title: { so: 'Mustaqbalka — Going to iyo Will', en: 'Future: Going to and Will' },
    goal: {
      so: 'Waxaad baranaysaa sida "going to" iyo "will" loogu isticmaalo mustaqbalka.',
      en: 'Learn how to use "going to" and "will" to talk about the future.',
    },
    introduction: {
      so: 'Hodan waxay qorsheynaysaa safarkeeda Hargeysa ee Ciidda. "I am going to fly to Hargeisa next month. I will visit my grandmother. We are going to celebrate Eid together." Casharkani wuxuu ku barays labada qaab ee mustaqbalka: going to iyo will.',
      en: 'Hodan is planning her Eid trip to Hargeisa. "I am going to fly to Hargeisa next month. I will visit my grandmother. We are going to celebrate Eid together." This lesson teaches the two main future forms: going to and will.',
    },
    explanation: {
      so: '"Going to" = qorshe la go\'an yahay: "I am going to visit my family." "Will" = go\'an kama ahayn hore / ballanqaad: "I will help you." "I will call you tomorrow." Labadaba waxay xusaan mustaqbalka, laakiin isticmaalka waa kala duwan.',
      en: '"Going to" = planned decision: "I am going to visit my family." "Will" = decision made now / promise: "I will help you." "I will call you tomorrow." Both refer to the future but with different meanings.',
    },
    vocabulary: [
      { en: 'going to', so: 'aadi doontaa / samaysan doontaa', phonetic: 'GOH-ing TOO', pos: 'phrase' },
      { en: 'will', so: 'doontaa', phonetic: 'WIL', pos: 'modal' },
      { en: 'won\'t', so: 'ma doonto', phonetic: 'WOHNT', pos: 'modal (negative)' },
      { en: 'next week', so: 'toddobaadka dambe', phonetic: 'NEKST WEEK', pos: 'phrase' },
      { en: 'next month', so: 'bishaan dambe', phonetic: 'NEKST MUNTH', pos: 'phrase' },
      { en: 'next year', so: 'sanadka dambe', phonetic: 'NEKST YEER', pos: 'phrase' },
      { en: 'soon', so: 'dhawaan', phonetic: 'SOON', pos: 'adverb' },
      { en: 'probably', so: 'suurtogal ah', phonetic: 'PROB-eh-blee', pos: 'adverb' },
      { en: 'definitely', so: 'hubaal', phonetic: 'DEF-ih-nit-lee', pos: 'adverb' },
      { en: 'I promise', so: 'Waan ballanqaadaa', phonetic: 'I PROM-is', pos: 'phrase' },
      { en: 'plan', so: 'qorsho', phonetic: 'PLAN', pos: 'noun/verb' },
      { en: 'intend to', so: 'uurka u hayaa', phonetic: 'in-TEND to', pos: 'phrase' },
    ],
    sentences: [
      { en: 'I am going to fly to Hargeisa for Eid next month.', so: 'Bishaan dambe waxaan aadi doonaa Hargeysa diyaarad Ciidda.' },
      { en: 'We are going to have a big family gathering on Eid day.', so: 'Maalinta Ciidda waxaannu samayn doonnaa shir qoys weyn.' },
      { en: 'I will send the xawaaladda tomorrow — I promise.', so: 'Berri ayaan xawaaladda diri doonaa — waan ballanqaadaa.' },
      { en: 'Hodan probably won\'t arrive until Friday.', so: 'Hodan suurtogal ah Jimcihii ka hor ma gaaraan doonto.' },
      { en: 'Are you going to visit your family in Mogadishu this Eid?', so: 'Ciiddan qoyskaaga Muqdisho ma booqan doontaa?' },
      { en: 'I definitely intend to improve my English this year.', so: 'Sanadkan hubaal waxaan uurka u hayaa inaan Ingiriiskayga wanaajiyaa.' },
      { en: 'She is going to apply for a nursing qualification next year.', so: 'Sanadka dambe waxay codsanaysaa xirfadda kalkaalisada.' },
      { en: 'We will always send money back home — it is our duty.', so: 'Had iyo jeer waxaan lacag u diri doonnaa guriga — waa waajibkeenna.' },
    ],
    grammarNotes: [
      {
        title: { so: '"Going to" vs "Will" — Farqiga', en: '"Going to" vs "Will" — The Difference' },
        content: {
          so: '"Going to" = qorsheyaal la hore u go\'an yahay: "I am going to visit Hargeisa." (hore baan u qorsheyay). "Will" = go\'an kama ahayn hore ama ballanqaad: "I will help you." (hadda ayaan go\'ay) "I will send money tomorrow." (ballanqaad).',
          en: '"Going to" = plans already decided: "I am going to visit Hargeisa." (I planned this before). "Will" = spontaneous decision or promise: "I will help you." (decided just now) "I will send money tomorrow." (a promise).',
        },
        examples: ['I am going to cook canjeero tonight. (planned)', 'Oh, you need help? I will help you! (spontaneous)', 'I will call you soon — I promise.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi "going to" ama "will"', en: 'Fill in "going to" or "will"' },
        items: [
          { sentence: 'I am ___ visit my family in Hargeisa next month.', answer: 'going to', options: ['going to', 'will', 'going', 'to going'] },
          { sentence: 'Oh, you need water? I ___ get it for you!', answer: 'will', options: ['will', 'am going to', 'going to', 'am going'] },
          { sentence: 'She ___ apply for a job at the hospital next year.', answer: 'is going to', options: ['is going to', 'will', 'goes to', 'go to'] },
          { sentence: 'Don\'t worry — I ___ send the money tomorrow, I promise.', answer: 'will', options: ['will', 'am going to', 'going', 'shall'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the word to its Somali meaning' },
        pairs: [
          { en: 'next month', so: 'bishaan dambe' },
          { en: 'soon', so: 'dhawaan' },
          { en: 'definitely', so: 'hubaal' },
          { en: 'probably', so: 'suurtogal ah' },
          { en: 'I promise', so: 'waan ballanqaadaa' },
          { en: 'intend to', so: 'uurka u hayaa' },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan mustaqbalka', en: 'Translate these future sentences' },
        items: [
          { source: 'Waxaan aadi doonaa Muqdisho Ciidda dambe.', lang: 'so', answer: 'I am going to go to Mogadishu for the next Eid.' },
          { source: 'Berri xawaaladda ayaan diri doonaa — waan ballanqaadaa.', lang: 'so', answer: 'I will send the remittance tomorrow — I promise.' },
          { source: 'Xamdi waxay sanadka dambe codsanaysaa shaqo isbitaalka.', lang: 'so', answer: 'Xamdi is going to apply for a hospital job next year.' },
          { source: 'Suurtogal ah, Jimcihii ka hor ma gaari doono.', lang: 'so', answer: 'I probably won\'t arrive before Friday.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor qorsheyaashaada mustaqbalka', en: 'Write your future plans' },
        prompts: [
          { prompt: 'Write 3 plans you have for next Eid using "going to".', hint: 'For Eid, I am going to... I am also going to...' },
          { prompt: 'Write a promise to your family using "will".', hint: 'I will send money every month. I will call every Sunday.' },
          { prompt: 'Write about something you definitely intend to do this year.', hint: 'This year, I definitely intend to...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay mustaqbalka. Xasuuso: "going to" = qorsho la go\'an yahay. "Will" = go\'an kama ahayn hore / ballanqaad. Erayada waqtiga: next week/month/year, soon, probably, definitely.',
      en: 'Today you learned the future tense. Remember: "going to" = planned decision. "Will" = spontaneous decision or promise. Time words: next week/month/year, soon, probably, definitely.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Erayada Xidida Jumlada — and, but, because, so, although.',
      en: 'Next lesson: Connecting Words — and, but, because, so, although.',
    },
  },

  // ─── Lesson 19: Connecting Words ─────────────────────────────────────────
  {
    level: 2, lessonNumber: 19,
    title: { so: 'Erayada Xidida Jumlada', en: 'Connecting Words' },
    goal: {
      so: 'Waxaad baranaysaa sida loo isticmaalo erayada xidida jumlada si aad ugu hadashid wax kaa mudan oo aad u cad.',
      en: 'Learn how to use connecting words to make your speech more interesting and clear.',
    },
    introduction: {
      so: 'Axmed wuxuu barbardhig ah u sheegayaa asxaabtiisa maalintiisii. "I worked hard today, but I enjoyed it. I cooked suqaar because my family was coming over. I sent a remittance so my mother could pay for the children\'s school fees." Erayada xidida waxay samayaan hadalkiisa mid u dhigan saddex.',
      en: 'Axmed tells his friends about his day. "I worked hard today, but I enjoyed it. I cooked suqaar because my family was coming over. I sent a remittance so my mother could pay for the children\'s school fees." Connecting words tie his speech together.',
    },
    explanation: {
      so: 'Erayada xidida (conjunctions): and (iyo), but (laakiin), because (maxaa yeelay), so (sidaas darteed), although (inkasta oo), however (ha yeeshee), therefore (sidaas awgeed), while (intii), when (marka). Waxay siinayaan hadalkaaga isku-xidhid iyo fikir.',
      en: 'Connecting words (conjunctions): and, but, because, so, although, however, therefore, while, when. They give your speech cohesion and show logical relationships between ideas.',
    },
    vocabulary: [
      { en: 'and', so: 'iyo / oo', phonetic: 'AND', pos: 'conjunction' },
      { en: 'but', so: 'laakiin', phonetic: 'BUT', pos: 'conjunction' },
      { en: 'because', so: 'maxaa yeelay / sababtoo', phonetic: 'beh-KOZ', pos: 'conjunction' },
      { en: 'so', so: 'sidaas darteed', phonetic: 'SOH', pos: 'conjunction' },
      { en: 'although', so: 'inkasta oo', phonetic: 'awl-THOH', pos: 'conjunction' },
      { en: 'however', so: 'ha yeeshee', phonetic: 'how-EV-er', pos: 'adverb' },
      { en: 'therefore', so: 'sidaas awgeed', phonetic: 'THER-for', pos: 'adverb' },
      { en: 'while', so: 'intii / xilli', phonetic: 'WYL', pos: 'conjunction' },
      { en: 'when', so: 'marka', phonetic: 'WEN', pos: 'conjunction' },
      { en: 'also', so: 'sidoo kale', phonetic: 'AWL-soh', pos: 'adverb' },
      { en: 'in addition', so: 'dheeraadkii', phonetic: 'in ad-ISH-un', pos: 'phrase' },
      { en: 'as a result', so: 'natiijadeed', phonetic: 'AZ eh reh-ZULT', pos: 'phrase' },
    ],
    sentences: [
      { en: 'I worked hard today, but I am not tired.', so: 'Maanta aad ayaan u shaqeeyay, laakiin ma daallin.' },
      { en: 'I cooked canjeero and suqaar for the family gathering.', so: 'Waxaan kariiyay canjeero iyo suqaar shirkii qoyska.' },
      { en: 'She studies every evening because she wants to pass her exam.', so: 'Fiid kasta waxay baranaysaa maxaa yeelay waxay dooneysaa inay imtixaanka ka guulaysato.' },
      { en: 'It was cold, so I wore a jacket.', so: 'Qabow baa jiray, sidaas darteed jaakeet ayaan xidhay.' },
      { en: 'Although I was tired, I still called my mother.', so: 'Inkasta oo daalnaa, hooyaday ayaan wacay.' },
      { en: 'He sent money home; however, the transfer took three days.', so: 'Wuxuu guriga lacag u diray; ha yeeshee wareejinta saddex maalmood qaadatay.' },
      { en: 'I am learning English so that I can get a better job.', so: 'Ingiriisi waxaan baranayaa si aan shaqo ka wanaagsan helaa.' },
      { en: 'When I arrived in London, I did not speak any English.', so: 'Marka aan London imaado, Ingiriisi ma hadlin karo.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Farqiga "but" iyo "although"', en: 'Difference between "but" and "although"' },
        content: {
          so: '"But" waxaa la isticmaalaa dhexda labada jumlad: "I was tired but I worked." "Although" waxaa la isticmaalaa bilowga jumlad ka hor bilowga ama dhexdeeda: "Although I was tired, I worked." Labadaba waxay muujiyaan xaalad iska soo horjeeda (contrast).',
          en: '"But" goes in the middle between two clauses: "I was tired but I worked." "Although" goes at the start of a clause: "Although I was tired, I worked." Both show contrast but with different positions.',
        },
        examples: ['I was cold but I went outside.', 'Although I was cold, I went outside.', 'She is busy but she called.', 'Although she was busy, she called.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ereyga xidida saxda ah', en: 'Fill in the correct connecting word' },
        items: [
          { sentence: 'I study every day ___ I want to pass my English exam.', answer: 'because', options: ['because', 'but', 'although', 'so'] },
          { sentence: 'It was raining, ___ we went to the market anyway.', answer: 'but', options: ['but', 'because', 'so', 'therefore'] },
          { sentence: 'She was late, ___ she missed the bus.', answer: 'so', options: ['so', 'but', 'because', 'although'] },
          { sentence: '___ I was nervous, the interview went well.', answer: 'Although', options: ['Although', 'But', 'Because', 'So'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ereyga macnehiisa Soomaaliga', en: 'Match the connecting word to its Somali meaning' },
        pairs: [
          { en: 'although', so: 'inkasta oo' },
          { en: 'however', so: 'ha yeeshee' },
          { en: 'therefore', so: 'sidaas awgeed' },
          { en: 'while', so: 'intii' },
          { en: 'because', so: 'maxaa yeelay' },
          { en: 'also', so: 'sidoo kale' },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Ingiriisi waxaan baranayaa si aan shaqo ka wanaagsan helaa.', lang: 'so', answer: 'I am learning English so that I can get a better job.' },
          { source: 'Inkasta oo uu qabow yahay, xafladda ayaan aadaa.', lang: 'so', answer: 'Although it is cold, I am going to the celebration.' },
          { source: 'Lacagta waxaan u diray hooyaday, laakiin wareejintu saddex maalmood qaadatay.', lang: 'so', answer: 'I sent money to my mother, but the transfer took three days.' },
          { source: 'Marka aan Ingiriisi baranayay, waxaan sidoo kale Carabi bartay.', lang: 'so', answer: 'When I was learning English, I also studied Arabic.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor jumladaha adoo isticmaalaya erayada xidida', en: 'Write sentences using connecting words' },
        prompts: [
          { prompt: 'Write a sentence using "because" about why you are learning English.', hint: 'I am learning English because...' },
          { prompt: 'Write a sentence using "although" about something difficult you did.', hint: 'Although it was difficult / I was tired..., I...' },
          { prompt: 'Write two sentences using "and", "but", and "so" about your week.', hint: 'I worked hard and... / It was busy but... / I was tired so...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay erayada xidida jumlada. Xasuuso: and (iyo), but (laakiin), because (maxaa yeelay), so (sidaas darteed), although (inkasta oo), however (ha yeeshee), therefore (sidaas awgeed). Waxay hadalkaaga siinayaan xidid iyo cad.',
      en: 'Today you learned connecting words. Remember: and, but, because, so, although, however, therefore. They give your speech cohesion and clarity.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Dib-u-eegista Heerka 2 — dib u eeg dhammaan waxa aad baratay.',
      en: 'Next lesson: Level 2 Review — review everything you have learned.',
    },
  },

  // ─── Lesson 20: Level 2 Review ────────────────────────────────────────────
  {
    level: 2, lessonNumber: 20,
    title: { so: 'Dib-u-eegista Heerka 2', en: 'Level 2 Review' },
    goal: {
      so: 'Dib u eeg oo ku dhajii dhammaan ereyada, qaababka, iyo xirfadaha aad ku baratay Heerka 2.',
      en: 'Review and consolidate all the vocabulary, grammar, and skills you learned in Level 2.',
    },
    introduction: {
      so: 'Hambalyo! Waxaad dhammaatay 19 casharo oo Heerka 2. Casharkani wuxuu u ogolaan doonaa inaad dib u hesho dhammaan waxa aad baratay — ficilada hadda guud, sharaxaadda dadka iyo meelaha, jadwallada maalinlaha ah, iibsashada, gaadiidka, caafimaadka, shaqada, iyo mustaqbalka.',
      en: 'Congratulations! You have completed 19 lessons of Level 2. This lesson will allow you to review everything you have learned — present simple, describing people and places, daily routines, shopping, transport, health, work, and the future tense.',
    },
    explanation: {
      so: 'Heerka 2 waxaa ka mid ahaa: (1) Hadda guud (present simple) — He works, she studies. (2) Sharaxaadda dadka — tall, slim, has dark eyes. (3) Sharaxaadda meelaha — there is/are, busy, near. (4) Jadwalka maalinlaha ah — First, then, finally. (5) Iibsashada — How much? I\'d like... (6) Tilmaamaha jidka — Turn left, go straight. (7) Gaadiidka — take, fly, drive. (8) Caafimaadka — I have a headache, I feel dizzy. (9) Shaqada/dugsigu — exam, interview, hard-working. (10) Muraadyada — I enjoy + verb-ing. (11) Guriga — it has, there is. (12) Dharka — I\'m looking for, it fits. (13) Cuntada — I\'d like, spicy. (14) Telefoonka — This is ___ calling. (15) Qorsheynta — going to, will. (16) Nidaamka hore — walked, cooked. (17) Erayada xidida — but, because, although.',
      en: 'Level 2 covered: (1) Present simple — He works, she studies. (2) Describing people — tall, slim, has dark eyes. (3) Describing places — there is/are, busy, near. (4) Daily routines — First, then, finally. (5) Shopping — How much? I\'d like... (6) Directions — Turn left, go straight. (7) Transport — take, fly, drive. (8) Health — I have a headache. (9) School/work — exam, interview, hard-working. (10) Hobbies — I enjoy + verb-ing. (11) Home — it has, there is. (12) Clothes — I\'m looking for, it fits. (13) Food ordering — I\'d like, spicy. (14) Phone — This is ___ calling. (15) Plans — going to, will. (16) Past tense — walked, cooked. (17) Connecting words — but, because, although.',
    },
    vocabulary: [
      { en: 'present simple', so: 'hadda guud', phonetic: 'PREZ-ent SIM-pel', pos: 'grammar term' },
      { en: 'past simple', so: 'nidaamka hore', phonetic: 'PAHST SIM-pel', pos: 'grammar term' },
      { en: 'future', so: 'mustaqbal', phonetic: 'FYOO-cher', pos: 'grammar term' },
      { en: 'adjective', so: 'sifada', phonetic: 'AJ-ek-tiv', pos: 'grammar term' },
      { en: 'conjunction', so: 'erayada xidida', phonetic: 'kon-JUNK-shun', pos: 'grammar term' },
      { en: 'routine', so: 'jadwal maalinlaha ah', phonetic: 'roo-TEEN', pos: 'noun' },
      { en: 'describe', so: 'sharax', phonetic: 'deh-SKRYB', pos: 'verb' },
      { en: 'negotiate', so: 'tartam', phonetic: 'neh-GOH-shee-ayt', pos: 'verb' },
      { en: 'recommend', so: 'talmayn', phonetic: 'rek-eh-MEND', pos: 'verb' },
      { en: 'fluent', so: 'ku hufan', phonetic: 'FLOO-ent', pos: 'adjective' },
      { en: 'improve', so: 'wanaajiyo', phonetic: 'im-PROOV', pos: 'verb' },
      { en: 'confidence', so: 'kalsooni', phonetic: 'KON-fid-ens', pos: 'noun' },
    ],
    sentences: [
      { en: 'Every Friday, Axmed goes to the mosque, then visits his family.', so: 'Jimco kasta, Axmed wuxuu masjidka aadaa, ka dib wuxuu qoyskaaga booqdaa.' },
      { en: 'Faadumo is going to visit Hargeisa next Eid — she bought the ticket yesterday.', so: 'Ciidda dambe Faadumo waxay aadi doontaa Hargeysa — biletka ayay shalay iibsatay.' },
      { en: 'Although I worked a long shift, I cooked suqaar for the family.', so: 'Inkasta oo aan shift dheer shaqeeyay, suqaar ayaan qoyskaaga u kariiyay.' },
      { en: 'I\'d like the goat stew, please. Is it spicy?', so: 'Waxaan jeclaan lahaa maraqda hiibka ari ah, fadlan. Ma kulul baa?' },
      { en: 'Go straight, then turn left at the mosque — the community centre is on the right.', so: 'Toos u socd, ka dib masjidka ku leex bidix — xarunta bulshadu waxay ku taallaa midigta.' },
      { en: 'She called the hospital to make an appointment for her mother.', so: 'Waxay isbitaalka wacday si ay hooyadeed ugu samaysato ballan.' },
      { en: 'I enjoy cooking Somali food — it reminds me of home.', so: 'Waxaan ku raaxaystaa karinta cuntada Soomaalida — waxay i xusuusineysaa guriga.' },
      { en: 'He applied for a job and got an interview next week.', so: 'Wuxuu codsaday shaqo oo waxuu helay wareys toddobaadka dambe.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Kooban: Tense-yada Saddexda', en: 'Summary: The Three Tenses' },
        content: {
          so: 'Hadda guud (present simple): I work / She works — caado. Nidaamka hore (past simple): I worked / She worked — dhacdadii hore. Mustaqbalka: I am going to work / I will work — qorshaha ama ballanqaadka.',
          en: 'Present simple: I work / She works — habits. Past simple: I worked / She worked — past events. Future: I am going to work / I will work — plans or promises.',
        },
        examples: ['I work at the hospital every day.', 'Yesterday, I worked an extra shift.', 'Tomorrow, I am going to work at nine.', 'I will help you — I promise!'],
      },
      {
        title: { so: 'Is-xaadirid: Heerka 2 Muhiimsan', en: 'Review: Level 2 Key Grammar' },
        content: {
          so: 'He/she/it + verb + s (present). Verb + -ed (past regular). Am/is/are + going to + verb (future planned). Will + verb (future promise). I enjoy/like/love + verb-ing. I\'d like + noun (dalabashada). Did + base verb? (su\'aal nidaamka hore).',
          en: 'He/she/it + verb + s (present). Verb + -ed (regular past). Am/is/are + going to + verb (planned future). Will + verb (promise). I enjoy/like/love + verb-ing. I\'d like + noun (ordering). Did + base verb? (past question).',
        },
        examples: ['She works. He cooked. I am going to call. I will help. I enjoy cooking. I\'d like canjeero. Did you study?'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ereyga saxda ah', en: 'Fill in the correct word or phrase' },
        items: [
          { sentence: 'Every Friday, Axmed ___ to the mosque. (go — present)', answer: 'goes', options: ['goes', 'went', 'going', 'is going'] },
          { sentence: 'Yesterday, Hodan ___ her mother in Mogadishu. (call — past)', answer: 'called', options: ['called', 'calls', 'calling', 'has called'] },
          { sentence: 'Next month, I ___ visit my family in Hargeisa. (future plan)', answer: 'am going to', options: ['am going to', 'will', 'was going', 'went to'] },
          { sentence: 'She loves ___ Somali food for large gatherings.', answer: 'cooking', options: ['cooking', 'cook', 'cooked', 'cooks'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar wadahadallada macnahooda Soomaaliga', en: 'Match the English phrases to their Somali meanings' },
        pairs: [
          { en: 'I\'d like to order canjeero.', so: 'Waxaan jeclaan lahaa inaan canjeero dalabto.' },
          { en: 'Go straight past the mosque.', so: 'Masjidka ka gudub oo toos u socd.' },
          { en: 'This is Nafisa calling.', so: 'Nafisa ayaa wacaya.' },
          { en: 'Although I was tired, I went.', so: 'Inkasta oo daalnaa, waxaan tegay.' },
          { en: 'I am going to fly to Hargeisa.', so: 'Hargeysa ayaan aadi doonaa diyaarad.' },
          { en: 'Did you enjoy the Eid celebration?', so: 'Xafladda Ciidda miyaad ku faraxsanaysay?' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'Faadumo bought her ticket last week. Which tense is this?',
            options: ['Past simple', 'Present simple', 'Future', 'Present continuous'],
            correct: 0,
            explanation: '"Bought" is the past tense of "buy". "Last week" confirms it is past.',
          },
          {
            sentence: 'Which sentence uses "going to" correctly for a planned future?',
            options: ['I am going to cook canjeero for Eid.', 'I will going cook canjeero.', 'I going cook canjeero.', 'I am go to cook canjeero.'],
            correct: 0,
            explanation: '"I am going to + base verb" is the correct form.',
          },
          {
            sentence: 'Which connecting word shows a reason?',
            options: ['because', 'but', 'although', 'so'],
            correct: 0,
            explanation: '"Because" introduces a reason. "But" shows contrast. "So" shows result.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these review sentences' },
        items: [
          { source: 'Fiid kasta Axmed wuxuu kariiyaa suqaar qoyskaaga.', lang: 'so', answer: 'Every evening Axmed cooks suqaar for the family.' },
          { source: 'Inkasta oo uu qabow yahay, xafladda Ciidda ayaan aadaa.', lang: 'so', answer: 'Although it is cold, I am going to the Eid celebration.' },
          { source: 'Wacitaanka rasmiga isticmaal "This is ___ calling."', lang: 'so', answer: 'For a formal phone call, use "This is ___ calling."' },
          { source: 'Waxaan baranayaa Ingiriisi maxaa yeelay waxaan doonayaa shaqo ka wanaagsan.', lang: 'so', answer: 'I am learning English because I want a better job.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor magacaagaadoo adiga kula hadlaya oo ku saabsan Heerka 2', en: 'Write about yourself using Level 2 skills' },
        prompts: [
          { prompt: 'Write a complete paragraph about yourself: where you live, what you do, your daily routine, and your plans for Eid.', hint: 'I live in... I work/study... Every day I... For Eid, I am going to...' },
          { prompt: 'Write about a Somali community event you attended (real or imagined) using past tense.', hint: 'Last week/month, I attended... It was... I cooked... We celebrated...' },
          { prompt: 'Write a short phone call to a family member in Somalia updating them on your life.', hint: 'Hi Hooyo/Aabo! It\'s me. I am working... I am going to... I miss you all.' },
        ],
      },
    ],
    summary: {
      so: 'Hambalyo — waxaad dhammaatay Heerka 2! Waxaad baratay: sharaxaadda dadka/meelaha, jadwallada maalinlaha ah, waqtiga, iibsashada, tilmaamaha, gaadiidka, caafimaadka, shaqada, muraadyada, guriga, dharka, cuntada, telefoonka, qorsheynta, nidaamka hore, mustaqbalka, iyo erayada xidida. Aad baad u shaqeysay!',
      en: 'Congratulations — you have completed Level 2! You learned: describing people/places, daily routines, time, shopping, directions, transport, health, work, hobbies, home, clothes, food ordering, phone conversations, making plans, past tense, future tense, and connecting words. You have worked hard!',
    },
    nextLessonPreview: {
      so: 'Heerka 3 wuxuu bilaabmaa! Waxaad baranaysaa: nidaamka hore ee ficilada aan joogtada ahayn, hadda socda (present continuous), iyo wax badan.',
      en: 'Level 3 begins! You will learn: irregular past tense verbs, present continuous, and much more.',
    },
  },
]
