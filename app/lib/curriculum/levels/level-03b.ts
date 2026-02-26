import type { Lesson } from '../types'

export const lessonsB: Lesson[] = [
  // ── Lesson 6: Making Comparisons ──────────────────────────────────────────
  {
    level: 3,
    lessonNumber: 6,
    title: { so: 'Barbar-dhigga', en: 'Making Comparisons' },
    goal: {
      so: 'Waxaad baranaysaa sida aad u barbar-dhigto meelaha, xaaladaha, iyo waxyaabaha adoo isticmaalaya comparative iyo superlative.',
      en: 'Learn how to compare places, situations, and things using comparative and superlative adjectives.',
    },
    introduction: {
      so: 'Faadumo waxay ku nool tahay Minneapolis, Minnesota. Saaxiibkeed Hodan waxay ku nool tahay Toronto, Kanada. Maalintii Jimce, labadooda way sheekeysan yihiin telefoonka — waxay barbar-dhigayaan nolosha Soomaaliya iyo nolosha Galbeedka. Marka aad la sheekeyso saaxiib, barbar-dhigashada waa hab wanaagsan oo aad uga hadlayso kala duwanaanshaha adduunka.',
      en: 'Faadumo lives in Minneapolis, Minnesota. Her friend Hodan lives in Toronto, Canada. On a Friday afternoon, the two of them are talking on the phone — comparing life in Somalia with life in the West. When you talk with a friend, making comparisons is a natural and useful way to describe how the world differs.',
    },
    explanation: {
      so: 'Barbar-dhigga Ingiriisiga wuxuu leeyahay saddex qaab: comparative (ka weyn/yar), superlative (ugu weyn/yar), iyo equal comparison (sida ... la mid ah). Sifooyin gaagaaban (+er+than), sifooyin dhaadheer (more+sifad+than), iyo sifooyin aan caadiga ahayn (good→better→best).',
      en: 'English comparison has three forms: comparative (more/less than), superlative (the most/least), and equal comparison (as ... as). Short adjectives add -er+than, long adjectives use more+adjective+than, and irregular adjectives have special forms like good→better→best.',
    },
    vocabulary: [
      { en: 'colder', so: 'qabow badan', phonetic: 'KOHL-der', pos: 'adjective' },
      { en: 'warmer', so: 'diir badan', phonetic: 'WOR-mer', pos: 'adjective' },
      { en: 'cheaper', so: 'qiimo jaban', phonetic: 'CHEE-per', pos: 'adjective' },
      { en: 'more expensive', so: 'qiimo weyn', phonetic: 'mor ik-SPEN-siv', pos: 'adjective' },
      { en: 'bigger', so: 'ka weyn', phonetic: 'BIG-er', pos: 'adjective' },
      { en: 'smaller', so: 'ka yar', phonetic: 'SMOL-er', pos: 'adjective' },
      { en: 'busier', so: 'ka mashquul badan', phonetic: 'BIZ-ee-er', pos: 'adjective' },
      { en: 'more peaceful', so: 'nabad badan', phonetic: 'mor PEES-ful', pos: 'adjective' },
      { en: 'better', so: 'ka wanaagsan', phonetic: 'BET-er', pos: 'adjective' },
      { en: 'worse', so: 'ka xumayd', phonetic: 'WERS', pos: 'adjective' },
      { en: 'the best', so: 'ugu wanaagsan', phonetic: 'thuh BEST', pos: 'adjective' },
      { en: 'the most', so: 'ugu badan', phonetic: 'thuh MOHST', pos: 'adjective' },
      { en: 'as ... as', so: 'sida ... la mid ah', phonetic: 'az ... az', pos: 'phrase' },
      { en: 'further', so: 'ka fog badan', phonetic: 'FUR-ther', pos: 'adjective' },
    ],
    sentences: [
      {
        en: 'Minneapolis is colder than Mogadishu in the winter.',
        so: 'Minneapolis waxay ka qabow badan tahay Muqdisho xilliga jiilaalka.',
      },
      {
        en: 'The food at Karmel Square is cheaper than the restaurants downtown.',
        so: 'Cuntada Karmel Square waxay ka qiimo jaban tahay makhaayadaha xaafadda dhexe.',
      },
      {
        en: 'Hodan said Toronto is bigger than Minneapolis but not as warm.',
        so: 'Hodan waxay tidhi Toronto waxay ka weyn tahay Minneapolis laakiin ma aha mid diir la mid ah.',
      },
      {
        en: 'The Eid celebration in Minneapolis is the most beautiful I have ever seen.',
        so: 'Dabaaladdii Ciida ee Minneapolis waxay ahayd ugu quruxda badan tii aan weligay arkay.',
      },
      {
        en: 'Life in Mogadishu was warmer but the situation was worse during the war.',
        so: 'Noloshii Muqdisho waxay ahayd mid diir badan laakiin xaaladdu waxay ahayd mid ka xumayd dagaalkii.',
      },
      {
        en: 'The community in Toronto is as welcoming as the one in Seattle.',
        so: 'Bulshadda Toronto waxay sida bulshadda Seattle u soo dhaweysaa dadka.',
      },
      {
        en: 'Faadumo thinks the bariis in Mogadishu is better than anywhere else in the world.',
        so: 'Faadumo waxay moodaa in bariiska Muqdisho uu ka wanaagsan yahay meel kasta oo adduunka ah.',
      },
      {
        en: 'The winters here get further and further from anything I knew back home.',
        so: 'Jiilaalada halkan waxay ka fog yihiin wax kasta oo aan gurigayga kaga garan jirtay.',
      },
    ],
    grammarNotes: [
      {
        title: { so: 'Comparative: Sifooyin Gaagaaban', en: 'Comparative: Short Adjectives' },
        content: {
          so: 'Sifooyin hal syllable ah: ku dar -er + than. Tusaale: cold → colder than, big → bigger than, cheap → cheaper than. Sifooyin laba syllable ah oo dhammaan -y: beddel y → i ka dibna ku dar -er. Tusaale: busy → busier than. Sifooyin dhaadheer: isticmaal "more" + sifad + "than". Tusaale: more expensive than, more peaceful than.',
          en: 'One-syllable adjectives: add -er + than. Example: cold → colder than, big → bigger than. Adjectives ending in -y: change y to i and add -er. Example: busy → busier than. Long adjectives: use "more" + adjective + "than". Example: more expensive than, more peaceful than.',
        },
        examples: [
          'Minneapolis is colder than Mogadishu.',
          'Karmel Square is cheaper than downtown.',
          'Toronto is bigger than Minneapolis.',
          'This neighborhood is more peaceful than the city centre.',
        ],
      },
      {
        title: { so: 'Superlative: Ugu Badan', en: 'Superlative: The Most' },
        content: {
          so: 'Sifooyin gaagaaban: the + sifad + -est. Tusaale: the coldest, the biggest. Sifooyin dhaadheer: the most + sifad. Tusaale: the most expensive. Irregular: good → the best, bad → the worst, far → the furthest.',
          en: 'Short adjectives: the + adjective + -est. Example: the coldest, the biggest. Long adjectives: the most + adjective. Example: the most expensive. Irregular: good → the best, bad → the worst, far → the furthest.',
        },
        examples: [
          'January is the coldest month in Minneapolis.',
          'The most expensive restaurant is downtown.',
          'This is the best canjeero I have ever tasted.',
          'That was the worst winter I remember.',
        ],
      },
      {
        title: { so: 'Equal Comparison: As...As', en: 'Equal Comparison: As...As' },
        content: {
          so: 'Marka laba shay ay siman yihiin: as + sifad + as. Marka aanay siman ahayn: not as + sifad + as. Tusaale: Minneapolis is not as warm as Mogadishu.',
          en: 'When two things are equal: as + adjective + as. When they are not equal: not as + adjective + as. Example: Minneapolis is not as warm as Mogadishu.',
        },
        examples: [
          'Toronto is as cold as Minneapolis in January.',
          'The community here is as welcoming as back home.',
          'This sambuus is not as spicy as my mother\'s.',
          'Life here is not as simple as I expected.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meelaha banaan isticmaalaya qaabka sax ah ee barbar-dhigga.',
          en: 'Fill in the blanks using the correct form of comparison.',
        },
        items: [
          {
            sentence: 'Minneapolis is _____ than Mogadishu in winter. (cold)',
            answer: 'colder',
            options: ['cold', 'colder', 'coldest', 'most cold'],
          },
          {
            sentence: 'The bariis at this restaurant is _____ I have ever eaten. (good)',
            answer: 'the best',
            options: ['better', 'the best', 'more good', 'the goodest'],
          },
          {
            sentence: 'Toronto is _____ expensive _____ Seattle.',
            answer: 'more ... than',
            options: ['more ... than', 'as ... as', 'much ... then', 'most ... than'],
          },
          {
            sentence: 'This winter is _____ last year. (bad)',
            answer: 'worse than',
            options: ['worse than', 'badder than', 'more bad than', 'the worst'],
          },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Hubi in aad u dhigto mid kasta oo Ingiriisi ah turjumaankiisa Soomaali ahaan.',
          en: 'Match each English comparison word with its Somali meaning.',
        },
        pairs: [
          { en: 'colder', so: 'qabow badan' },
          { en: 'the best', so: 'ugu wanaagsan' },
          { en: 'more peaceful', so: 'nabad badan' },
          { en: 'as warm as', so: 'sida diirta la mid ah' },
          { en: 'worse', so: 'ka xumayd' },
          { en: 'cheaper', so: 'qiimo jaban' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro xulashada sax ah.',
          en: 'Choose the correct option.',
        },
        items: [
          {
            sentence: 'Mogadishu is _____ city in Somalia.',
            options: ['the larger', 'the largest', 'more larger', 'larger than'],
            correct: 1,
            explanation: 'Superlative for a one-syllable adjective: the + adjective + -est.',
          },
          {
            sentence: 'The sambuus here is not _____ my mother\'s.',
            options: ['as good as', 'more good than', 'the best as', 'better than'],
            correct: 0,
            explanation: 'Equal comparison (negative): not as + adjective + as.',
          },
          {
            sentence: 'Hodan\'s apartment in Toronto is _____ Faadumo\'s in Minneapolis.',
            options: ['more bigger', 'biggest than', 'bigger than', 'the bigger'],
            correct: 2,
            explanation: 'Comparative for a short adjective: adjective + -er + than.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaali u ah Ingiriis.',
          en: 'Translate these sentences into English.',
        },
        items: [
          {
            source: 'Minneapolis waxay ka qabow badan tahay Muqdisho.',
            lang: 'so',
            answer: 'Minneapolis is colder than Mogadishu.',
          },
          {
            source: 'Bariiskaan waa ugu wanaagsan ee aan weligay dhadhamiyay.',
            lang: 'so',
            answer: 'This bariis is the best I have ever tasted.',
          },
          {
            source: 'Toronto ma aha mid diir la mid ah Seattle.',
            lang: 'so',
            answer: 'Toronto is not as warm as Seattle.',
          },
          {
            source: 'Xaaladdu waxay ka xumayd dagaalkii.',
            lang: 'so',
            answer: 'The situation was worse during the war.',
          },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor jumal barbar-dhig ah adoo isticmaalaya macluumaadka hoos ku qoran.',
          en: 'Write comparison sentences using the information below.',
        },
        prompts: [
          {
            prompt: 'Compare the weather in your home city to Minneapolis. Use "colder than" or "warmer than".',
            hint: 'Start with: "... is colder/warmer than Minneapolis because..."',
          },
          {
            prompt: 'What is the best Somali food you have eaten in the diaspora? Write a superlative sentence.',
            hint: 'Start with: "The best ... I have ever eaten is..."',
          },
          {
            prompt: 'Compare community life in two cities you know. Use "as ... as" or "more ... than".',
            hint: 'Start with: "The community in ... is more/as ... as the community in..."',
          },
        ],
      },
    ],
    summary: {
      so: 'Maanta waad baratay sida aad u isticmaashid comparative (-er than / more ... than), superlative (the -est / the most), iyo equal comparison (as ... as). Macnaha dhab ah: waxaad hadda awoodaa inaad sharaxdo kala duwanaanshaha meelaha, cuntada, iyo nolosha xagga dhaxalreebka.',
      en: 'Today you learned how to use comparative (-er than / more ... than), superlative (the -est / the most), and equal comparison (as ... as). In practical terms: you can now describe the differences between places, food, and life in the diaspora.',
    },
    nextLessonPreview: {
      so: 'Casharka xiga wuxuu ku saabsan yahay ereyada modal: can, could, would, should — kuwaas oo aad u baahan tahay marka aad joogto isbitaalka ama aad la hadlayso dhakhtarka adoo turjumaaya hooyadaa.',
      en: 'The next lesson is about modal verbs: can, could, would, should — essential for doctor appointments, polite requests, and giving advice.',
    },
  },

  // ── Lesson 7: Modal Verbs — can, could, would, should ───────────────────
  {
    level: 3,
    lessonNumber: 7,
    title: { so: 'Faalka Modal: can, could, would, should', en: 'Modal Verbs: can, could, would, should' },
    goal: {
      so: 'Waxaad baranaysaa sida aad u isticmaashid modal verbs si aad u codsato, u siiso ogolaansho, u bixiso talo, oo aad u muujiso doorasho — gaar ahaan xilliga dhakhtarka ama marka aad la tashanayso qof.',
      en: 'Learn how to use modal verbs to make requests, ask permission, give advice, and express preferences — especially at a doctor\'s appointment or when advising someone.',
    },
    introduction: {
      so: 'Hodan waxay ku nool tahay Toronto. Maanta waxay hooyadeed u geysaa dhakhtar. Hooyadeed Soomaali ayay ku hadashaa oo Ingiriisi ma garanayso, markaa Hodan ayaa u turjumaysa. Sidoo kale, Cabdi oo ku nool London wuxuu wax ka barayaa walaalkiis da\'yar ee cusub ka yimid Hargeysa — isagoo isticmaalaya modal verbs si uu u bixiyo talo.',
      en: 'Hodan lives in Toronto. Today she is taking her mother to the doctor. Her mother only speaks Somali, so Hodan must interpret. Meanwhile, Cabdi in London is teaching his younger brother who just arrived from Hargeysa — using modal verbs to give advice about life in the UK.',
    },
    explanation: {
      so: 'Modal verbs waa ereyad gaara oo la isticmaalo la\'anteed "to" hortii. Can, could, would, would — mid kasta wuxuu leeyahay macno gaar ah: awood, codsasho, doorasho, ama talo. Waxay caawiyaan in hadalkaagu noqdo mid xushmad leh iyo mid macno leh.',
      en: 'Modal verbs are special helping verbs used without "to" before the main verb. Can, could, would, should — each has a specific meaning: ability, request, preference, or advice. They make your speech more polite, precise, and natural.',
    },
    vocabulary: [
      { en: 'can', so: 'karaa', phonetic: 'KAN', pos: 'verb' },
      { en: 'could', so: 'kari lahayd', phonetic: 'KOOD', pos: 'verb' },
      { en: 'would', so: 'doonaa lahaa', phonetic: 'WOOD', pos: 'verb' },
      { en: 'should', so: 'in aad ... ku wajib tahay', phonetic: 'SHOOD', pos: 'verb' },
      { en: 'ability', so: 'awoodin', phonetic: 'uh-BIL-i-tee', pos: 'noun' },
      { en: 'permission', so: 'fasax', phonetic: 'per-MISH-un', pos: 'noun' },
      { en: 'advice', so: 'talo', phonetic: 'ad-VYS', pos: 'noun' },
      { en: 'prefer', so: 'doorasho', phonetic: 'pri-FER', pos: 'verb' },
      { en: 'possible', so: 'suurtogal', phonetic: 'POS-i-bul', pos: 'adjective' },
      { en: 'recommend', so: 'ku talinayaa', phonetic: 'rek-uh-MEND', pos: 'verb' },
      { en: 'specialist', so: 'khabiir', phonetic: 'SPESH-ul-ist', pos: 'noun' },
      { en: 'appointment', so: 'ballan', phonetic: 'uh-POINT-munt', pos: 'noun' },
      { en: 'rest', so: 'nasasho', phonetic: 'REST', pos: 'verb' },
      { en: 'offer', so: 'u soo bandhig', phonetic: 'OF-er', pos: 'verb' },
    ],
    sentences: [
      {
        en: 'Can I bring my mother into the examination room? She does not speak English.',
        so: 'Ma keeni karaa hooyaday qolka baaritaanka? Ingiriisi ma hadashee.',
      },
      {
        en: 'Could you speak more slowly, please? I am interpreting for her.',
        so: 'Ma si tartiib ah u hadli kartaa, fadlan? Waxaan u turjumaynayaa.',
      },
      {
        en: 'She would prefer a female doctor if that is possible.',
        so: 'Waxay dooranaysaa dhakhtar dumar ah haddaad awoodayso.',
      },
      {
        en: 'I can help you understand the prescription.',
        so: 'Waxaan kaa caawin karaa inaad fahamto qoraalka daawada.',
      },
      {
        en: 'You should rest for at least three days and drink a lot of water.',
        so: 'Waa inaad nasataa ugu yaraan saddex maalmood oo aad biyaha badan cabataa.',
      },
      {
        en: 'Cabdi told his brother: you should call before you visit anyone in London.',
        so: 'Cabdi wuxuu walaalkiis ku yidhi: waa inaad wacday kahor intaadan cidna booqan London.',
      },
      {
        en: 'It could be a simple infection — the test results will tell us.',
        so: 'Waxay noqon kartaa cudur fudud — natiijada tijaabada ayaa noo sheegtaa.',
      },
      {
        en: 'Would you like to sit down while you wait? There is a chair near the window.',
        so: 'Ma fadhiisan lahayd intaad sugaysid? Kursi ayaa daaqadda agteeda taalla.',
      },
    ],
    grammarNotes: [
      {
        title: { so: 'Can: Awood, Ogolaansho, Bixin', en: 'Can: Ability, Permission, Offer' },
        content: {
          so: 'Can waxaa loogu isticmaalaa: (1) awood — waxaan samayn karaa, (2) ogolaansho — ma samayn karaa?, (3) bixin — waxaan kuu samayn karaa. Habkiisa: subject + can + fal. Negative: cannot / can\'t.',
          en: 'Can is used for: (1) ability — I can do something, (2) permission — Can I do something?, (3) offer — I can do something for you. Structure: subject + can + verb. Negative: cannot / can\'t.',
        },
        examples: [
          'I can speak Somali and English.',
          'Can I bring my mother in?',
          'I can help you fill out the form.',
          'She cannot walk without help.',
        ],
      },
      {
        title: { so: 'Could: Codsasho Xushmad Leh, Suurtogalnimada', en: 'Could: Polite Request, Possibility' },
        content: {
          so: 'Could waxaa loogu isticmaalaa: (1) codsasho xushmad leh — Could you...? waa ka xushmad badan Can you?, (2) suurtogalnimada — It could be serious, (3) awood hore — marka aan da\'yar ahaa waxaan cararkaray awooday.',
          en: 'Could is used for: (1) polite requests — Could you...? is more polite than Can you?, (2) possibility — It could be serious, (3) past ability — When I was young I could run fast.',
        },
        examples: [
          'Could you speak more slowly, please?',
          'It could be a minor infection.',
          'When I was young I could walk for hours.',
          'Could you write that down for me?',
        ],
      },
      {
        title: { so: 'Would iyo Should: Doorasho iyo Talo', en: 'Would and Should: Preference and Advice' },
        content: {
          so: 'Would waxaa loogu isticmaalaa: doorasho xushmad leh (would prefer, would like), bixinta (Would you like...?), iyo xaaladda sharci ahayn (I would move if I could). Should waxaa loogu isticmaalaa: talo (You should rest), xukun fudud (We should call first).',
          en: 'Would is used for: polite preference (would prefer, would like), polite offers (Would you like...?), and conditional (I would move if I could). Should is used for: advice (You should rest), and mild obligation (We should call first).',
        },
        examples: [
          'I would prefer a female doctor.',
          'Would you like some water?',
          'You should see a specialist.',
          'He should rest for a week.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meelaha banaan isticmaalaya can, could, would, ama should.',
          en: 'Fill in the blanks using can, could, would, or should.',
        },
        items: [
          {
            sentence: 'Hodan asked: "_____ you speak more slowly, please?"',
            answer: 'Could',
            options: ['Can', 'Could', 'Should', 'Would'],
          },
          {
            sentence: 'Her mother _____ prefer a female doctor.',
            answer: 'would',
            options: ['can', 'could', 'would', 'should'],
          },
          {
            sentence: 'Cabdi told his brother: "You _____ register with a GP as soon as you arrive."',
            answer: 'should',
            options: ['can', 'could', 'would', 'should'],
          },
          {
            sentence: 'I _____ help you translate the prescription if you need.',
            answer: 'can',
            options: ['can', 'could', 'would', 'should'],
          },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Hubi in aad u dhigto mid kasta oo modal verb ah macnaheeda saxda ah.',
          en: 'Match each modal verb use to its correct meaning.',
        },
        pairs: [
          { en: 'I can speak English.', so: 'Awood (ability)' },
          { en: 'Could you help me?', so: 'Codsasho xushmad leh (polite request)' },
          { en: 'You should rest more.', so: 'Talo (advice)' },
          { en: 'Would you like tea?', so: 'Bixin xushmad leh (polite offer)' },
          { en: 'It could be serious.', so: 'Suurtogalnimada (possibility)' },
          { en: 'I would prefer a chair.', so: 'Doorasho (preference)' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro modal verb saxda ah.',
          en: 'Choose the correct modal verb.',
        },
        items: [
          {
            sentence: 'The doctor said: "It _____ be nothing serious, but we need to run tests."',
            options: ['should', 'would', 'could', 'can'],
            correct: 2,
            explanation: '"Could" expresses possibility — something that might be true.',
          },
          {
            sentence: '"_____ I bring my mother into the examination room?" Hodan asked.',
            options: ['Should', 'Would', 'Could', 'Might'],
            correct: 2,
            explanation: '"Could I" is a polite way to ask for permission, more formal than "Can I".',
          },
          {
            sentence: 'Cabdi said: "You _____ always greet people when you enter a room in the UK."',
            options: ['can', 'could', 'would', 'should'],
            correct: 3,
            explanation: '"Should" gives advice or a recommendation about social behaviour.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaali u ah Ingiriis.',
          en: 'Translate these sentences into English.',
        },
        items: [
          {
            source: 'Ma keeni karaa hooyaday qolka baaritaanka?',
            lang: 'so',
            answer: 'Can I bring my mother into the examination room?',
          },
          {
            source: 'Waa inaad nasataa oo biyaha badan cabataa.',
            lang: 'so',
            answer: 'You should rest and drink a lot of water.',
          },
          {
            source: 'Waxay dooranaysaa dhakhtar dumar ah haddaad awoodayso.',
            lang: 'so',
            answer: 'She would prefer a female doctor if that is possible.',
          },
          {
            source: 'Cabdi wuxuu walaalkiis ku yidhi waa inaad wacday kahor intaadan cidna booqan.',
            lang: 'so',
            answer: 'Cabdi told his brother he should call before visiting anyone.',
          },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor jumal adoo isticmaalaya modal verbs xaaladahan.',
          en: 'Write sentences using modal verbs for these situations.',
        },
        prompts: [
          {
            prompt: 'You are at a doctor\'s appointment in Toronto. Write a polite request using "could" to ask the doctor to repeat something.',
            hint: 'Start with: "Could you please..." or "Could you repeat..."',
          },
          {
            prompt: 'Your cousin just arrived from Hargeysa and is looking for work. Write two pieces of advice using "should".',
            hint: 'Start with: "You should..." (write two separate sentences)',
          },
          {
            prompt: 'Write a sentence about something you would do differently if you could. Use "would" and "if".',
            hint: 'Start with: "I would ... if I could..."',
          },
        ],
      },
    ],
    summary: {
      so: 'Maanta waad baratay isticmaalka can (awood/ogolaansho/bixin), could (codsasho xushmad leh/suurtogalnimo), would (doorasho/bixin), iyo should (talo). Ereyadan waxay kaa dhigayaan mid lagu xushmeeyo marka aad la hadasho dhakhtarka, xukuumadda, ama cidna cusub.',
      en: 'Today you learned to use can (ability/permission/offer), could (polite request/possibility), would (preference/offer), and should (advice). These words make you sound respectful and clear when speaking with doctors, officials, or anyone new.',
    },
    nextLessonPreview: {
      so: 'Casharka xiga wuxuu ku saabsan yahay hordhaca waqtiga iyo meelaha — at, on, in iyo kale. Nafisa oo Seattle ku nool ayaa xaflad Ciid ah habeeysa oo u baahan in ay wax kasta si sax ah u sheekheyso.',
      en: 'The next lesson is about prepositions of time and place — at, on, in, and more. Nafisa in Seattle is organizing an Eid celebration and needs to be precise about every detail.',
    },
  },

  // ── Lesson 8: Prepositions of Time and Place ────────────────────────────
  {
    level: 3,
    lessonNumber: 8,
    title: { so: 'Hordhacyada Waqtiga iyo Meelaha', en: 'Prepositions of Time and Place' },
    goal: {
      so: 'Waxaad baranaysaa sida aad u isticmaashid at, on, in, iyo hordhacyo kale si aad u sheegto si sax ah goorta iyo meesha.',
      en: 'Learn to use at, on, in, and other prepositions to describe time and place accurately.',
    },
    introduction: {
      so: 'Nafisa waxay ku nool tahay Seattle, Washington. Xaflad weyn oo Ciid ah ayay bulshada Soomaalida ee Seattle u habeeynaynaa. Waxay u baahan tahay in ay si sax ah uga sheekheyso wakhtigga, meeshii, iyo habdhaqanka xaflada. Haddaad si khaldan u isticmaasho hordhaca, dadka way wareeraan — sidaas awgeed, casharka maanta waa muhiim.',
      en: 'Nafisa lives in Seattle, Washington. She is organizing a big Eid celebration for the Somali community in Seattle. She needs to describe the time, location, and arrangements precisely. If you use the wrong preposition, people get confused — that is why today\'s lesson matters.',
    },
    explanation: {
      so: 'Hordhacyada Ingiriisiga ee waqtiga: at (waqti gaar ah), on (maalin/taariikh), in (muddo/bil/sanad). Hordhacyada meelaha: at (xaaddar/dhacdo), on (dusha/jidka), in (gudaha). Khaladaadka caadiga ah: "in Monday" → "on Monday"; "at summer" → "in summer".',
      en: 'English prepositions of time: at (exact time), on (day/date), in (period/month/year). Prepositions of place: at (point/event), on (surface/street), in (enclosed space). Common mistakes: "in Monday" → "on Monday"; "at summer" → "in summer".',
    },
    vocabulary: [
      { en: 'at', so: 'xagga', phonetic: 'AT', pos: 'preposition' },
      { en: 'on', so: 'saaran', phonetic: 'ON', pos: 'preposition' },
      { en: 'in', so: 'ku jira', phonetic: 'IN', pos: 'preposition' },
      { en: 'between', so: 'u dhexeeya', phonetic: 'bi-TWEEN', pos: 'preposition' },
      { en: 'opposite', so: 'liddi ka ah', phonetic: 'OP-uh-zit', pos: 'preposition' },
      { en: 'near', so: 'dhow', phonetic: 'NEER', pos: 'preposition' },
      { en: 'behind', so: 'gadaal', phonetic: 'bi-HYND', pos: 'preposition' },
      { en: 'in front of', so: 'hortii', phonetic: 'in FRUNT uv', pos: 'phrase' },
      { en: 'along', so: 'dhanka', phonetic: 'uh-LONG', pos: 'preposition' },
      { en: 'around', so: 'hareerahood', phonetic: 'uh-ROWND', pos: 'preposition' },
      { en: 'until', so: 'ilaa', phonetic: 'un-TIL', pos: 'preposition' },
      { en: 'during', so: 'xilliga', phonetic: 'DYOOR-ing', pos: 'preposition' },
      { en: 'venue', so: 'goob xaflad', phonetic: 'VEN-yoo', pos: 'noun' },
      { en: 'community centre', so: 'xarunta bulshada', phonetic: 'kuh-MYOO-ni-tee SEN-ter', pos: 'phrase' },
    ],
    sentences: [
      {
        en: 'The Eid celebration will start at 9 o\'clock in the morning.',
        so: 'Dabaaladdii Ciida waxay bilaabataa sagaal saac subaxnimo.',
      },
      {
        en: 'Nafisa booked the community centre on the first day of Eid.',
        so: 'Nafisa waxay xarunta bulshada ku qabatay maalinta koowaad ee Ciida.',
      },
      {
        en: 'The food tables are set up in the main hall, near the entrance.',
        so: 'Miisaska cuntada waxaa lagu sameeyay qolka weyn, albaabka agtiisa.',
      },
      {
        en: 'Axmed will help with parking along Cedar Street from 8am until noon.',
        so: 'Axmed ayaa kaalmeynaya baarkinka Cedar Street dhanka ah laga bilaabo sideedda subaxnimo ilaa duhurnimo.',
      },
      {
        en: 'The prayer room is behind the main stage, opposite the kitchen.',
        so: 'Qolka salaaday wuxuu ku yaalaa gadaal goobta weyn, jikada liddi ka ah.',
      },
      {
        en: 'Children\'s activities are in the small room between the kitchen and the exit.',
        so: 'Hawlaha carruurta waxay ku jiraan qolka yar ee u dhexeeya jikada iyo meesha laga baxo.',
      },
      {
        en: 'During the celebration, volunteers will be standing in front of each door.',
        so: 'Xilliga xaflada, saaxiibbada tabarucaysta waxay taagan yihiin hortii albaabkasta.',
      },
      {
        en: 'Nafisa sent the invitation on Friday, in March, so everyone has time to prepare.',
        so: 'Nafisa waxay casuumaadda ku dirtay Jimce, Maarso, si uu dadkuba waqti u yeelato.',
      },
    ],
    grammarNotes: [
      {
        title: { so: 'At, On, In — Waqtiga', en: 'At, On, In — Time' },
        content: {
          so: 'At: waqti gaar ah (at 9am, at noon, at midnight, at Eid time). On: maalin ama taariikh (on Friday, on Eid day, on 15th March). In: muddooyin, bilo, sanado (in June, in 2024, in the morning, in winter). Khalad caadi ah: "in Monday" waa khalad — waa "on Monday".',
          en: 'At: exact times (at 9am, at noon, at midnight, at Eid time). On: days and dates (on Friday, on Eid day, on 15th March). In: periods, months, years (in June, in 2024, in the morning, in winter). Common mistake: "in Monday" is wrong — it is "on Monday".',
        },
        examples: [
          'The celebration starts at 9am.',
          'We will meet on Friday.',
          'Eid falls in June this year.',
          'She arrived in 2019.',
        ],
      },
      {
        title: { so: 'At, On, In — Meelaha', en: 'At, On, In — Place' },
        content: {
          so: 'At: xaaddar ama dhacdo (at the community centre, at home, at school). On: dusha ama jidka (on the table, on Cedar Street, on the wall). In: gudaha (in the room, in Seattle, in Somalia). Hordhacyo kale: between (u dhexeeya), near (dhow), behind (gadaal), in front of (hortii), opposite (liddi ka ah).',
          en: 'At: a point or event (at the community centre, at home, at school). On: a surface or street (on the table, on Cedar Street, on the wall). In: an enclosed space (in the room, in Seattle, in Somalia). Other prepositions: between, near, behind, in front of, opposite.',
        },
        examples: [
          'The celebration is at the community centre.',
          'The sign is on the wall.',
          'The children are in the small room.',
          'The kitchen is behind the main stage.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meelaha banaan isticmaalaya at, on, ama in.',
          en: 'Fill in the blanks with at, on, or in.',
        },
        items: [
          {
            sentence: 'The Eid celebration starts _____ 9 o\'clock in the morning.',
            answer: 'at',
            options: ['at', 'on', 'in', 'by'],
          },
          {
            sentence: 'Nafisa sent the invitation _____ Friday.',
            answer: 'on',
            options: ['at', 'on', 'in', 'during'],
          },
          {
            sentence: 'The event is _____ June, _____ the community centre.',
            answer: 'in ... at',
            options: ['in ... at', 'on ... in', 'at ... on', 'in ... in'],
          },
          {
            sentence: 'Volunteers will help _____ the morning until the afternoon.',
            answer: 'in',
            options: ['at', 'on', 'in', 'during'],
          },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Hubi in aad u dhigto hordhaca saxda ah macnaheeda.',
          en: 'Match each preposition to its correct Somali meaning.',
        },
        pairs: [
          { en: 'between the kitchen and the exit', so: 'u dhexeeya jikada iyo meesha laga baxo' },
          { en: 'opposite the stage', so: 'liddi ka ah goobta' },
          { en: 'near the entrance', so: 'albaabka dhow' },
          { en: 'behind the hall', so: 'gadaal qolka weyn' },
          { en: 'in front of the door', so: 'hortii albaabka' },
          { en: 'along Cedar Street', so: 'Cedar Street dhanka ah' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro hordhaca saxda ah.',
          en: 'Choose the correct preposition.',
        },
        items: [
          {
            sentence: 'The prayer mat is _____ the floor near the window.',
            options: ['at', 'on', 'in', 'along'],
            correct: 1,
            explanation: '"On" is used for surfaces — the floor is a surface.',
          },
          {
            sentence: 'Nafisa lives _____ Seattle, _____ Washington State.',
            options: ['in ... in', 'at ... in', 'in ... at', 'on ... in'],
            correct: 0,
            explanation: '"In" is used for cities and states as enclosed geographic areas.',
          },
          {
            sentence: 'The community gathers _____ Eid to share food and celebrate.',
            options: ['on', 'in', 'at', 'during'],
            correct: 2,
            explanation: '"At" is used for events and celebrations treated as a point in time.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaali u ah Ingiriis.',
          en: 'Translate these sentences into English.',
        },
        items: [
          {
            source: 'Xafladu waxay bilaabataa sagaal saac subaxnimo Jimcihii.',
            lang: 'so',
            answer: 'The celebration starts at nine o\'clock on Friday morning.',
          },
          {
            source: 'Miisaska cuntada waxaa lagu sameeyay qolka weyn, albaabka agtiisa.',
            lang: 'so',
            answer: 'The food tables are set up in the main hall, near the entrance.',
          },
          {
            source: 'Qolka carruurta waxay ku jiraan u dhexeeya jikada iyo meesha laga baxo.',
            lang: 'so',
            answer: 'The children\'s room is between the kitchen and the exit.',
          },
          {
            source: 'Nafisa waxay deganaataa Seattle, Maarso bisheeda waxay qabanaysaa xaflad Ciid ah.',
            lang: 'so',
            answer: 'Nafisa lives in Seattle and in March she is organizing an Eid celebration.',
          },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor jumal adoo isticmaalaya hordhacyada waqtiga iyo meelaha.',
          en: 'Write sentences using prepositions of time and place.',
        },
        prompts: [
          {
            prompt: 'Describe when and where a community event near you takes place. Use at, on, and in.',
            hint: 'The event is at ... on ... in ... (time and place together)',
          },
          {
            prompt: 'Describe the layout of a room you know well — where things are. Use at least three location prepositions.',
            hint: 'Use: near, behind, in front of, between, opposite, on, in...',
          },
          {
            prompt: 'Write two sentences about your daily routine using prepositions of time.',
            hint: 'Start with: "In the morning, I ... At ... I ... On Fridays I..."',
          },
        ],
      },
    ],
    summary: {
      so: 'Maanta waad baratay hordhacyada waqtiga: at (waqti gaar ah), on (maalin/taariikh), in (muddo/bil/sanad) — iyo hordhacyada meelaha: at (dhacdo), on (dusha/jidka), in (gudaha), iyo kale. Hordhacyadan waa muhiim marka aad qorsheynayso, siinayso tilmaamo, ama sharraxayso meel.',
      en: 'Today you learned prepositions of time: at (exact time), on (day/date), in (period/month/year) — and prepositions of place: at (event), on (surface/street), in (enclosed space), and others. These are essential for planning, giving directions, and describing locations.',
    },
    nextLessonPreview: {
      so: 'Casharka xiga wuxuu ku saabsan yahay ereyada xidhiidhiya jumladaha: and, but, because, although, however, iyo more. Cabdi oo London ku nool ayaa warqad u qoraya ina adeer Deeqa Ottawa ku nool, isagoo isticmaalaya ereyadan si uu u sameeyo hadalka mid sii soconaya.',
      en: 'The next lesson covers conjunctions and linking words: and, but, because, although, however, and more. Cabdi in London is writing an email to his cousin Deeqa in Ottawa, using these words to make his writing flow naturally.',
    },
  },

  // ── Lesson 9: Conjunctions and Linking Words ────────────────────────────
  {
    level: 3,
    lessonNumber: 9,
    title: { so: 'Ereyada Xidhiidhiya: Conjunctions iyo Linking Words', en: 'Conjunctions and Linking Words' },
    goal: {
      so: 'Waxaad baranaysaa sida aad u isticmaashid and, but, because, although, however, therefore, iyo kale si aad hadalkaaga u sameyso mid sii socda oo macno fiican leh.',
      en: 'Learn to use and, but, because, although, however, therefore, and more to make your speech and writing flow naturally with clear logic.',
    },
    introduction: {
      so: 'Cabdi wuxuu ku nool yahay London. Maalinta Jimce kadib salaaday wuxuu daba fadhiistay oo warqad email ah u qoray ina adeerkiis Deeqa Ottawa. Warqadda wuxuu ku sheegay shaqadiisii, masjidka uu booqday, xawaaladaha uu hooyadiis u diray Berbera, suqaarka uu kariyay, iyo safarrka uu uga wadaa Jigjiga. Hadalka gudbinta fiican ahi wuxuu u baahan yahay in la xidhiidho fikradaha — si kale ha u odhan, conjunctions.',
      en: 'Cabdi lives in London. On Friday evening after prayer, he sat down and wrote an email to his cousin Deeqa in Ottawa. He described his week at work, visiting the mosque, sending xawaaladaha to his mother in Berbera, cooking suqaar, and planning a trip to Jigjiga. Good writing requires connecting ideas — in other words, conjunctions.',
    },
    explanation: {
      so: 'Ereyada xidhiidhiya waxay kala soocmaan laba koox: coordinating conjunctions (and, but, or, so) — oo ka dhex mida labadii jumlo oo mid u dhigaysa — iyo subordinating conjunctions (because, although, when, if, unless) — oo mid ka dhigaysa mid kale mid hoostiisa ah. Discourse markers (however, therefore, moreover) waxay loo isticmaalaa in lagu ogaado habka uu fikraddu u soconayso.',
      en: 'Linking words fall into two groups: coordinating conjunctions (and, but, or, so) — which join two equal clauses — and subordinating conjunctions (because, although, when, if, unless) — which make one clause depend on another. Discourse markers (however, therefore, moreover) signal how ideas relate across sentences.',
    },
    vocabulary: [
      { en: 'and', so: 'iyo', phonetic: 'AND', pos: 'conjunction' },
      { en: 'but', so: 'laakiin', phonetic: 'BUT', pos: 'conjunction' },
      { en: 'because', so: 'sababtoo ah', phonetic: 'bi-KUZ', pos: 'conjunction' },
      { en: 'although', so: 'inkasta oo', phonetic: 'ol-THOH', pos: 'conjunction' },
      { en: 'however', so: 'hase ahaatee', phonetic: 'how-EV-er', pos: 'adverb' },
      { en: 'therefore', so: 'sidaas darteed', phonetic: 'THAIR-for', pos: 'adverb' },
      { en: 'moreover', so: 'intaa waxaa dheer', phonetic: 'mor-OH-ver', pos: 'adverb' },
      { en: 'when', so: 'marka', phonetic: 'WEN', pos: 'conjunction' },
      { en: 'while', so: 'intuu / iyada', phonetic: 'WYL', pos: 'conjunction' },
      { en: 'if', so: 'haddii', phonetic: 'IF', pos: 'conjunction' },
      { en: 'unless', so: 'haddaanaan', phonetic: 'un-LES', pos: 'conjunction' },
      { en: 'in addition', so: 'sidoo kale', phonetic: 'in uh-DISH-un', pos: 'phrase' },
      { en: 'on the other hand', so: 'dhinaca kale', phonetic: 'on thuh UTH-er HAND', pos: 'phrase' },
      { en: 'as a result', so: 'natiijada oo ah', phonetic: 'az uh ri-ZULT', pos: 'phrase' },
    ],
    sentences: [
      {
        en: 'I went to work on Monday and Tuesday, but I worked from home on Wednesday.',
        so: 'Isniin iyo Talaado shaqada ayaan tagay, laakiin Arbaco gurigayga ka shaqeeyay.',
      },
      {
        en: 'I sent xawaaladaha to my mother in Berbera because she needed money for Eid.',
        so: 'Xawaaladaha hooyaday ku tuuray Berbera sababtoo ah lacag bay u baahnayd Ciidka.',
      },
      {
        en: 'Although London is cold, I have learned to love the city.',
        so: 'Inkasta oo London ay qabow tahay, waxaan bartay in aan magaalada jecelahay.',
      },
      {
        en: 'I visited the mosque on Friday evening; moreover, I stayed for a study circle after prayer.',
        so: 'Masjidka ayaan booqday habeen Jimce; intaa waxaa dheer, halqabs barasho ayaan ka fadhiyay salaaday kadib.',
      },
      {
        en: 'I cooked suqaar and rice on Friday. However, I did not have time to make sambuus.',
        so: 'Suqaar iyo bariis ayaan Jimce kariyed. Hase ahaatee, ma helin waqti sambuusta aan kariyo.',
      },
      {
        en: 'I am planning a trip to Jigjiga next month, if I get enough time off work.',
        so: 'Safar ayaan Jigjiga u taaban lahaa bisha xigta, haddaan shaqada xirfad filan ka helo.',
      },
      {
        en: 'I will not go to Jigjiga unless my visa arrives before the end of the month.',
        so: 'Jigjiga ma aadin haddaanaan fiisaka ila habaabinin dhamaadka bishaan.',
      },
      {
        en: 'While I was cooking suqaar, Deeqa called me from Ottawa — we talked for an hour.',
        so: 'Intaan suqaarka karinaayay, Deeqa ayaa iga wacday Ottawa — saacad ayaan hadalnay.',
      },
    ],
    grammarNotes: [
      {
        title: { so: 'Coordinating Conjunctions: And, But, Or, So', en: 'Coordinating Conjunctions: And, But, Or, So' },
        content: {
          so: 'Ereyadan waxay ku xidhan yihiin laba jumlo oo mid xooggood ah. And: ku dar fikrad. But: fikrad ka soo horjeeda. Or: ikhtiyaar. So: natiijo. Laba jumlo oo xidhan waxay u baahantahay comma horteed.',
          en: 'These join two equal clauses. And: adds an idea. But: introduces a contrast. Or: shows a choice. So: shows a result. When joining two independent clauses, use a comma before the conjunction.',
        },
        examples: [
          'I sent money and wrote a letter.',
          'I wanted to call, but I was too tired.',
          'You can fly or take the train.',
          'It was raining, so I stayed inside.',
        ],
      },
      {
        title: { so: 'Subordinating Conjunctions: Because, Although, When, If, Unless', en: 'Subordinating Conjunctions: Because, Although, When, If, Unless' },
        content: {
          so: 'Ereyadan waxay mid ka dhigaan mid kale mid hoostiisa ah. Because: sababta. Although/even though: fikrad ka soo horjeeda oo laba ah mid. When: waqtiga. If: shuruudda. Unless: shuruud taban. Haddii subordinate clause uu hore yimaado, ku dar comma.',
          en: 'These make one clause depend on another. Because: reason. Although/even though: contrast. When: time. If: condition. Unless: negative condition. If the subordinate clause comes first, add a comma after it.',
        },
        examples: [
          'I sent money because she needed help.',
          'Although it was cold, I went out.',
          'When I arrived in London, everything felt strange.',
          'I will visit unless the weather is too bad.',
        ],
      },
      {
        title: { so: 'Discourse Markers: However, Therefore, Moreover', en: 'Discourse Markers: However, Therefore, Moreover' },
        content: {
          so: 'Ereyadan waxaa loo isticmaalaa marka la qorayo ama marka la haystaa hadal rasmi ah. However: ka soo horjeeda fikrad hore. Therefore: natiijo. Moreover/in addition: ku dar fikrad dheer. Waxay bilaabaan jumlada cusub oo leh semicolon ama xaraf weyn.',
          en: 'These are used in writing or formal speech. However: contrasts a previous idea. Therefore: shows a result. Moreover/in addition: adds a further idea. They begin a new sentence or follow a semicolon.',
        },
        examples: [
          'I worked hard. However, I did not get the promotion.',
          'She studied every day. Therefore, she passed.',
          'He cooks well. Moreover, he bakes excellent xalwo.',
          'I missed home. In addition, I felt lonely at first.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meelaha banaan isticmaalaya erayga xidhiidhiya ee saxda ah.',
          en: 'Fill in the blanks with the correct linking word.',
        },
        items: [
          {
            sentence: 'I sent money to my mother in Berbera _____ she needed it for Eid.',
            answer: 'because',
            options: ['although', 'because', 'however', 'unless'],
          },
          {
            sentence: '_____ London is expensive, Cabdi loves living there.',
            answer: 'Although',
            options: ['Because', 'Although', 'Therefore', 'When'],
          },
          {
            sentence: 'I will not book the trip _____ I get time off work.',
            answer: 'unless',
            options: ['if', 'unless', 'when', 'although'],
          },
          {
            sentence: 'I cooked suqaar on Friday. _____, I did not have time for sambuus.',
            answer: 'However',
            options: ['Because', 'Although', 'However', 'Therefore'],
          },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Hubi in aad u dhigto mid kasta oo erayga xidhiidhiya ah macnaheeda Soomaali ahaan.',
          en: 'Match each linking word to its Somali meaning.',
        },
        pairs: [
          { en: 'because', so: 'sababtoo ah' },
          { en: 'although', so: 'inkasta oo' },
          { en: 'however', so: 'hase ahaatee' },
          { en: 'therefore', so: 'sidaas darteed' },
          { en: 'unless', so: 'haddaanaan' },
          { en: 'moreover', so: 'intaa waxaa dheer' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro erayga saxda ah ee xidhiidhiya.',
          en: 'Choose the correct linking word.',
        },
        items: [
          {
            sentence: 'I wanted to visit the mosque, _____ I was too tired after work.',
            options: ['and', 'so', 'but', 'because'],
            correct: 2,
            explanation: '"But" introduces a contrast — wanting to go versus being too tired.',
          },
          {
            sentence: 'Deeqa called me _____ I was cooking suqaar.',
            options: ['although', 'while', 'unless', 'therefore'],
            correct: 1,
            explanation: '"While" shows two actions happening at the same time.',
          },
          {
            sentence: 'I missed many people from home. _____, I called my cousin in Ottawa every week.',
            options: ['However', 'Unless', 'Although', 'Therefore'],
            correct: 3,
            explanation: '"Therefore" shows the result — missing people led to calling often.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaali u ah Ingiriis.',
          en: 'Translate these sentences into English.',
        },
        items: [
          {
            source: 'Xawaaladaha hooyaday u diray Berbera sababtoo ah Ciid ayay u baahnayd.',
            lang: 'so',
            answer: 'I sent xawaaladaha to my mother in Berbera because she needed it for Eid.',
          },
          {
            source: 'Inkasta oo London ay qabow tahay, waxaan jeclahay in aan halkan noolaado.',
            lang: 'so',
            answer: 'Although London is cold, I love living here.',
          },
          {
            source: 'Intaan suqaarka karinaayay, Deeqa ayaa iga wacday.',
            lang: 'so',
            answer: 'While I was cooking suqaar, Deeqa called me.',
          },
          {
            source: 'Jigjiga ma aadin haddaanaan fiisaka ila habaabinin bishaan.',
            lang: 'so',
            answer: 'I will not go to Jigjiga unless my visa arrives this month.',
          },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor warqad gaaban email ah adoo isticmaalaya ugu yaraan shanta eray ee xidhiidhiya ee aad baratay.',
          en: 'Write a short email using at least five linking words from today\'s lesson.',
        },
        prompts: [
          {
            prompt: 'Write 3–4 sentences to a cousin telling them about your week. Use: and, but, because.',
            hint: 'Start with: "I had a busy week. I ... and ... but ... because..."',
          },
          {
            prompt: 'Write 2 sentences using "although" and "however" to describe something that surprised you about life in a new place.',
            hint: 'Although ... , ... However, ...',
          },
          {
            prompt: 'Write a sentence using "unless" or "if" about a plan you have. Make it feel real.',
            hint: 'I will ... if/unless ...',
          },
        ],
      },
    ],
    summary: {
      so: 'Maanta waad baratay sida aad u isticmaashid coordinating conjunctions (and, but, or, so), subordinating conjunctions (because, although, when, if, unless), iyo discourse markers (however, therefore, moreover). Ereyadan waxay kaa dhigaan mid hadalka iyo qoraalka si fiican u xidhiidha, sida hadalka qofka waxbarashada haya.',
      en: 'Today you learned to use coordinating conjunctions (and, but, or, so), subordinating conjunctions (because, although, when, if, unless), and discourse markers (however, therefore, moreover). These make your speech and writing sound connected and clear — like someone who truly commands the language.',
    },
    nextLessonPreview: {
      so: 'Casharka xiga wuxuu ku saabsan yahay sheeko-xariirka — sida aad u sheegi lahayd sheeko la soconaysa waqtiga la soo dhaafay, adoo isticmaalaya time markers sida first, then, after that, suddenly, finally. Xamdi waxay u sheekeynaysaa Mukhtaar sheekada ayeeyadeed Caasha oo tagtay Muqdisho.',
      en: 'The next lesson is about telling a story — how to narrate events in the past, using time markers like first, then, after that, suddenly, finally. Xamdi will tell Mukhtar the story of her grandmother Caasha\'s journey from Mogadishu.',
    },
  },

  // ── Lesson 10: Telling a Story ─────────────────────────────────────────
  {
    level: 3,
    lessonNumber: 10,
    title: { so: 'Sheeko-Xariirka: Sida Aad Sheeko u Sheegto', en: 'Telling a Story' },
    goal: {
      so: 'Waxaad baranaysaa sida aad u sheegto sheeko la soconaysa waqtiga la soo dhaafay, adoo isticmaalaya past simple, past continuous, iyo ereyada waqtiga ee sheekada.',
      en: 'Learn to narrate a story using past simple, past continuous, and time markers that make the story vivid and clear.',
    },
    introduction: {
      so: 'Xamdi waxay ku nool tahay Melbourne, Australia. Saaxiibkeed Mukhtar oo Melbourne ku nool sidoo kale ayay u sheekeynaysaa sheekada ayeeyadeed Caasha — qof aad u xooggan oo xilligii colaadda Muqdisho ka soo tagtay, Jabuuti maray, Ingiriis gaaray, oo halkaas ku dhisay nolosheeda cusub. Sheekada ayeeyadeed waa mid ka mid ah kuwii ugu naxariista badan ee Xamdi ku og tahay.',
      en: 'Xamdi lives in Melbourne, Australia. She is telling her friend Mukhtar — who also lives in Melbourne — the story of her grandmother Caasha: a remarkably strong woman who left Mogadishu during the civil war, passed through Djibouti, reached London, and built a new life there. Grandmother Caasha\'s story is one of the most powerful Xamdi knows.',
    },
    explanation: {
      so: 'Marka aad sheeko sheegayso, isticmaal past simple (falal dhammaystiran) iyo past continuous (falal soconayay xilliga kale oo dhacaaya). Time markers (first, then, after that, suddenly, eventually, finally) waxay sheekada siiyaan habab iyo nidaam. Sifo iyo xarfaha xogta ah (adjectives iyo adverbs) waxay sheekada ka dhigaan mid muuqata oo xasaasi ah.',
      en: 'When telling a story, use past simple (completed actions) and past continuous (ongoing background actions). Time markers (first, then, after that, suddenly, eventually, finally) give the story structure and pace. Adjectives and adverbs make the story vivid and emotional.',
    },
    vocabulary: [
      { en: 'suddenly', so: 'si kedis ah', phonetic: 'SUD-en-lee', pos: 'adverb' },
      { en: 'eventually', so: 'ugu dambayntii', phonetic: 'i-VEN-choo-uh-lee', pos: 'adverb' },
      { en: 'at last', so: 'ugu dambeeya', phonetic: 'at LAST', pos: 'phrase' },
      { en: 'years later', so: 'sanado ka dib', phonetic: 'YEERZ LAY-ter', pos: 'phrase' },
      { en: 'at that time', so: 'xilligaas', phonetic: 'at THAT tym', pos: 'phrase' },
      { en: 'meanwhile', so: 'isugu jirka', phonetic: 'MEEN-wyl', pos: 'adverb' },
      { en: 'after a while', so: 'yar ka dib', phonetic: 'AF-ter uh WYL', pos: 'phrase' },
      { en: 'unfortunately', so: 'naxdintii', phonetic: 'un-FOR-chun-it-lee', pos: 'adverb' },
      { en: 'fortunately', so: 'nasiib wanaag', phonetic: 'FOR-chun-it-lee', pos: 'adverb' },
      { en: 'at first', so: 'marka hore', phonetic: 'at FERST', pos: 'phrase' },
      { en: 'in the end', so: 'ugu dambeeya', phonetic: 'in thuh END', pos: 'phrase' },
      { en: 'while', so: 'intuu / iyada', phonetic: 'WYL', pos: 'conjunction' },
      { en: 'journey', so: 'safar', phonetic: 'JER-nee', pos: 'noun' },
      { en: 'survive', so: 'ku noolaansho', phonetic: 'ser-VYV', pos: 'verb' },
    ],
    sentences: [
      {
        en: 'Caasha was living in Mogadishu when the civil war started in 1991.',
        so: 'Caasha waxay ku noolayd Muqdisho markii colaaddu bilaabatay 1991-kii.',
      },
      {
        en: 'At first, she did not believe the fighting would reach her neighbourhood.',
        so: 'Marka hore,엄ma rumaysanayn in dagaalku gaarayey xaafaddeedu.',
      },
      {
        en: 'Suddenly, she heard gunshots in the street and knew she had to leave.',
        so: 'Si kedis ah, rasaas ayay wadada ka maqashay oo waxay garanaysay in ay baxdo.',
      },
      {
        en: 'She walked for many days toward Djibouti while carrying her youngest child.',
        so: 'Jabuuti ayay u socdaashay maalin badan iyada oo sidatay ilmaheedii ugu da\'yar.',
      },
      {
        en: 'After a while, a family from Berbera helped her find food and water.',
        so: 'Yar ka dib, qoys ka socday Berbera ayaa u caawiyay in ay cunto iyo biyo heshay.',
      },
      {
        en: 'Eventually, she reached Djibouti and found a sponsor who brought her to London.',
        so: 'Ugu dambayntii, Jabuuti ayay gaaratay oo damaanad-qaade bay ka heshay oo London u geeyay.',
      },
      {
        en: 'Years later, Caasha built a home in London and raised her children in both worlds.',
        so: 'Sanado ka dib, Caasha waxay guri ku dhisatay London oo caruurteeda u kordhisay labadaba adduunka.',
      },
      {
        en: 'In the end, Caasha\'s story is one of strength — and that strength lives on in Xamdi.',
        so: 'Ugu dambeeya, sheekada Caasha waa mid xoogga ah — xooggnaa ku sii noolaaday Xamdi.',
      },
    ],
    grammarNotes: [
      {
        title: { so: 'Past Simple: Falal Dhammaystiran', en: 'Past Simple: Completed Actions' },
        content: {
          so: 'Past simple waxaa loogu isticmaalaa falal dhamaatay oo waqti gaar ah leh. Falalka caadiga ah: verb + -ed. Falalka aan caadiga ahayn: go→went, hear→heard, leave→left, find→found, build→built. Marka aad sheeko sheegayso, past simple waa laynka aasaasiga ah.',
          en: 'Past simple is used for completed actions at a specific time. Regular verbs: verb + -ed. Irregular verbs: go→went, hear→heard, leave→left, find→found, build→built. In storytelling, past simple is the backbone of the narrative.',
        },
        examples: [
          'Caasha left Mogadishu in 1991.',
          'She walked for many days.',
          'She found a sponsor in Djibouti.',
          'She built a home in London.',
        ],
      },
      {
        title: { so: 'Past Continuous: Falal Ka Soconayay Xilligii Kale', en: 'Past Continuous: Background Actions' },
        content: {
          so: 'Past continuous (was/were + verb-ing) waxaa loogu isticmaalaa fal soconayay xilligii fal kale dhacaayay. Habka: was/were + verb + -ing. Xidhiidhiga: "while she was walking, she heard..." — fal soconaya + fal kedis ah.',
          en: 'Past continuous (was/were + verb-ing) is used for an action in progress when another action occurred. Structure: was/were + verb + -ing. Connection: "while she was walking, she heard..." — ongoing action + sudden event.',
        },
        examples: [
          'She was living in Mogadishu when the war started.',
          'While she was walking, she heard gunshots.',
          'He was helping people while the others were resting.',
          'She was carrying her child when they reached Djibouti.',
        ],
      },
      {
        title: { so: 'Time Markers ee Sheeko-Xariirka', en: 'Storytelling Time Markers' },
        content: {
          so: 'Ereyadan waxay sheekada siiyaan nidaam iyo socod: at first (marka hore), then (ka dibna), after that (ka dib), suddenly (si kedis ah), meanwhile (isugu jirka), after a while (yar ka dib), eventually (ugu dambayntii), finally (ugu dambeeya), in the end (ugu dambeeya). Ku isticmaal bilowga jumladaha si sheekadu u socdaan si cad.',
          en: 'These words give the story structure and pace: at first, then, after that, suddenly, meanwhile, after a while, eventually, finally, in the end. Use them at the start of sentences so the listener can follow the story clearly.',
        },
        examples: [
          'At first, she did not believe the war would spread.',
          'Suddenly, everything changed.',
          'After a while, she found help.',
          'Eventually, she reached safety.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meelaha banaan isticmaalaya erayga waqtiga ee saxda ah ama qaabka fal ee saxda ah.',
          en: 'Fill in the blanks with the correct time marker or verb form.',
        },
        items: [
          {
            sentence: 'Caasha _____ in Mogadishu when the war started. (live)',
            answer: 'was living',
            options: ['lived', 'was living', 'is living', 'has lived'],
          },
          {
            sentence: '_____, she heard gunshots and knew she had to leave immediately.',
            answer: 'Suddenly',
            options: ['Eventually', 'Suddenly', 'At last', 'Meanwhile'],
          },
          {
            sentence: '_____, after years of hard work, she _____ a home in London.',
            answer: 'Eventually ... built',
            options: ['Eventually ... built', 'At first ... build', 'Suddenly ... builds', 'Meanwhile ... was building'],
          },
          {
            sentence: 'While she _____ through the desert, her youngest child _____ in her arms.',
            answer: 'was walking ... slept',
            options: ['was walking ... slept', 'walked ... was sleeping', 'walks ... sleeps', 'had walked ... slept'],
          },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Hubi in aad u dhigto mid kasta oo erayga waqtiga ah turjumaankiisa Soomaali ahaan.',
          en: 'Match each time marker to its Somali equivalent.',
        },
        pairs: [
          { en: 'at first', so: 'marka hore' },
          { en: 'suddenly', so: 'si kedis ah' },
          { en: 'eventually', so: 'ugu dambayntii' },
          { en: 'meanwhile', so: 'isugu jirka' },
          { en: 'fortunately', so: 'nasiib wanaag' },
          { en: 'unfortunately', so: 'naxdintii' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro erayga ama qaabka fal ee saxda ah.',
          en: 'Choose the correct word or verb form.',
        },
        items: [
          {
            sentence: 'She _____ for many hours when she finally found water.',
            options: ['walks', 'walked', 'was walking', 'has walked'],
            correct: 2,
            explanation: 'Past continuous (was walking) describes an ongoing action interrupted by finding water.',
          },
          {
            sentence: '_____, Caasha\'s story has inspired many people in the Somali community.',
            options: ['At first', 'Suddenly', 'In the end', 'Meanwhile'],
            correct: 2,
            explanation: '"In the end" or "in conclusion" summarises the final meaning of a story.',
          },
          {
            sentence: 'Caasha _____ Mogadishu in 1991 with almost nothing.',
            options: ['is leaving', 'was leaving', 'left', 'has left'],
            correct: 2,
            explanation: 'Past simple (left) is used for a completed action at a specific time in the past.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaali u ah Ingiriis.',
          en: 'Translate these sentences into English.',
        },
        items: [
          {
            source: 'Caasha waxay ku noolayd Muqdisho markii colaaddu bilaabatay.',
            lang: 'so',
            answer: 'Caasha was living in Mogadishu when the civil war started.',
          },
          {
            source: 'Si kedis ah, rasaas ayay wadada ka maqashay.',
            lang: 'so',
            answer: 'Suddenly, she heard gunshots in the street.',
          },
          {
            source: 'Ugu dambayntii, Jabuuti ayay gaaratay oo damaanad-qaade bay ka heshay.',
            lang: 'so',
            answer: 'Eventually, she reached Djibouti and found a sponsor.',
          },
          {
            source: 'Nasiib wanaag, qoys ka yimid Berbera ayaa u caawiyay.',
            lang: 'so',
            answer: 'Fortunately, a family from Berbera helped her.',
          },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor sheeko gaaban isticmaalaya past simple, past continuous, iyo ugu yaraan saddex eray oo waqtiga ah.',
          en: 'Write a short story using past simple, past continuous, and at least three time markers.',
        },
        prompts: [
          {
            prompt: 'Write 3–4 sentences about a journey you or someone you know made. Use past simple for the main events.',
            hint: 'Start with: "At first ... Then ... After that ... Finally..."',
          },
          {
            prompt: 'Write a sentence using past continuous + past simple to describe a moment that changed everything.',
            hint: 'While I was ... , suddenly ...',
          },
          {
            prompt: 'Write 2–3 sentences telling the story of how a family member came to live in a new country. Include "eventually" and "in the end".',
            hint: 'Think of your own family story. Use "Eventually, they ... In the end, ..."',
          },
        ],
      },
    ],
    summary: {
      so: 'Maanta waad baratay sida aad u sheegto sheeko si quruxsan: past simple (falal dhammaystiran), past continuous (arrin ka soconaysay marka fal kale dhacaayay), iyo ereyada waqtiga (suddenly, eventually, finally, meanwhile). Sheekada ayeeyadeed Caasha waxay noo xasuusisay in xoogga iyo iska-adkaanshaha uu dhigan yahay nolosha dadkeenna.',
      en: 'Today you learned to tell a vivid story: past simple (completed events), past continuous (ongoing background), and time markers (suddenly, eventually, finally, meanwhile). Grandmother Caasha\'s story reminds us that strength and resilience are woven into our people\'s history.',
    },
    nextLessonPreview: {
      so: 'Casharka xiga wuxuu bilaabayaa qayb cusub oo heer 3 ah — waxaad baranaysaa sida aad uga hadlayso mustaqbalka adoo isticmaalaya will, going to, iyo present continuous si mustaqbal loogu muujiyo.',
      en: 'The next lesson begins a new block of Level 3 — you will learn to talk about the future using will, going to, and present continuous for planned events.',
    },
  },
]
