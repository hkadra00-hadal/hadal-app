import type { Lesson } from '../types'

export const lessonsA: Lesson[] = [
  // ─── Lesson 1: Simple Present — All Subjects ─────────────────────────────
  {
    level: 2, lessonNumber: 1,
    title: { so: 'Hadda Guud — Dhammaan Magacyada', en: 'Simple Present — All Subjects' },
    goal: {
      so: 'Waxaad baranaysaa sida loo isticmaalo ficilka hadda guud (present simple) dhammaan magacyada kala duwan.',
      en: 'Learn how to use the simple present tense with all subjects.',
    },
    introduction: {
      so: 'Faadumo waxay ku noshahay Minneapolis. Maalin kasta waxay xafiis tagaa, shaah cabba, oo telefoonka qoyskeeda Muqdisho ku wacaa. Ficilada ay samaynayso waxay ku jiraan hadda guud (present simple) — tense-ka la isticmaalo ficilada joogtada ah.',
      en: 'Faadumo lives in Minneapolis. Every day she goes to the office, drinks tea, and calls her family in Mogadishu. The actions she does regularly use the simple present — the tense for habits and routines.',
    },
    explanation: {
      so: 'Present simple waxaa la isticmaalaa marka la hadlayo: (1) caado (habit) — "I drink tea every morning." (2) xaqiiqo (fact) — "Water boils at 100°C." (3) jadwal (schedule) — "The bus leaves at 8am."\n\nQaabalinta ficilka: I/you/we/they + ficil base. He/she/it + ficil + s/es.',
      en: 'Present simple is used for: (1) habits — "I drink tea every morning." (2) facts — "Water boils at 100°C." (3) schedules — "The bus leaves at 8am."\n\nVerb form: I/you/we/they + base verb. He/she/it + verb + s/es.',
    },
    vocabulary: [
      { en: 'wake up', so: 'tooso', phonetic: 'WAYK UP', pos: 'verb' },
      { en: 'work', so: 'shaqee', phonetic: 'WURK', pos: 'verb' },
      { en: 'cook', so: 'kari', phonetic: 'KUK', pos: 'verb' },
      { en: 'pray', so: 'tukasho', phonetic: 'PRAY', pos: 'verb' },
      { en: 'send', so: 'dir', phonetic: 'SEND', pos: 'verb' },
      { en: 'call', so: 'wac', phonetic: 'KAWL', pos: 'verb' },
      { en: 'study', so: 'baro', phonetic: 'STUD-ee', pos: 'verb' },
      { en: 'visit', so: 'booqo', phonetic: 'VIZ-it', pos: 'verb' },
      { en: 'every day', so: 'maalin kasta', phonetic: 'EV-ree DAY', pos: 'phrase' },
      { en: 'usually', so: 'caadiyahan', phonetic: 'YOOZH-oo-lee', pos: 'adverb' },
      { en: 'always', so: 'had iyo jeer', phonetic: 'AWL-ways', pos: 'adverb' },
      { en: 'never', so: 'abadan', phonetic: 'NEV-er', pos: 'adverb' },
    ],
    sentences: [
      { en: 'Axmed wakes up at five am every day to pray.', so: 'Axmed wuxuu maalin kasta shan subaxnimo toosaa si uu u tukasto.' },
      { en: 'Faadumo works in a hospital in London.', so: 'Faadumo waxay shaqeysaa isbitaal ku yaalla London.' },
      { en: 'My mother cooks canjeero every morning.', so: 'Hooyaday waxay subax kasta kariisaa canjeero.' },
      { en: 'Cabdi sends money to his family in Mogadishu every month.', so: 'Cabdi wuxuu bil kasta lacag u dirtaa qoyskaaga Muqdisho.' },
      { en: 'We usually go to the mosque on Fridays.', so: 'Jimco kasta waxaan caadiyahan masjidka aadnaa.' },
      { en: 'Hodan studies at the university in Toronto.', so: 'Hodan waxay baranaysaa jaamacadda Toronto.' },
      { en: 'They never eat before the family is together.', so: 'Iyagu waxay abadan cuni la\'yihiin intaan qoysku wada joogaan.' },
      { en: 'Nafisa always calls her grandmother on Sundays.', so: 'Nafisa waxay had iyo jeer taleefanka ka gaadsiisaa ayeeyadeed Axadda.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Ficilka + S: He/She/It', en: 'Verb + S: He/She/It' },
        content: {
          so: 'He/She/It + s: works, cooks, calls, studies (y→ies), goes (-es). Diidmo: He does not work. She does not call. Su\'aal: Does he work? Does she call?',
          en: 'He/She/It + s: works, cooks, calls, studies (y→ies), goes (-es). Negative: He does not work. She does not call. Question: Does he work? Does she call?',
        },
        examples: ['Axmed works → he works', 'Faadumo studies → she studies', 'Does Hodan call her family? Yes, she does.', 'Cabdi does not drive.'],
      },
      {
        title: { so: 'Xasuusin: -y → -ies', en: 'Reminder: -y → -ies' },
        content: {
          so: 'Ficilada ku dhammaada "-y" ka hor xarfaha kala duwan: study → studies, carry → carries, try → tries. Laakiin play → plays (ee vowel ka horteed y).',
          en: 'Verbs ending in consonant + y: study → studies, carry → carries, try → tries. But: play → plays (vowel before y).',
        },
        examples: ['She studies Somali.', 'He tries every day.', 'She plays football.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi ficilka saxda ah', en: 'Fill in the correct form of the verb' },
        items: [
          { sentence: 'Faadumo ___ at the hospital. (work)', answer: 'works', options: ['works', 'work', 'is work', 'working'] },
          { sentence: 'They ___ canjeero every morning. (eat)', answer: 'eat', options: ['eat', 'eats', 'eating', 'ate'] },
          { sentence: 'Axmed ___ money to Somalia every month. (send)', answer: 'sends', options: ['sends', 'send', 'is sends', 'sended'] },
          { sentence: 'We always ___ at the community centre on Eid. (meet)', answer: 'meet', options: ['meet', 'meets', 'meeting', 'met'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ficilka macnehiisa Soomaaliga', en: 'Match the verb to its Somali meaning' },
        pairs: [
          { en: 'wake up', so: 'tooso' },
          { en: 'pray', so: 'tukasho' },
          { en: 'send money', so: 'lacag dir' },
          { en: 'visit', so: 'booqo' },
          { en: 'call', so: 'wac' },
          { en: 'never', so: 'abadan' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'Hodan ___ her family in Hargeisa every week.',
            options: ['calls', 'call', 'is calling', 'called'],
            correct: 0,
            explanation: 'Hodan = she, so the verb takes -s: calls.',
          },
          {
            sentence: 'Cabdi and Axmed ___ at the tea house every evening.',
            options: ['meet', 'meets', 'is meet', 'meeting'],
            correct: 0,
            explanation: 'Cabdi and Axmed = they, so use base verb: meet.',
          },
          {
            sentence: 'She does not ___ English at school.',
            options: ['study', 'studies', 'studying', 'studied'],
            correct: 0,
            explanation: 'After "does not", always use the base verb (no -s).',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Xamdi waxay shaqeysaa xafiis ku yaalla Toronto.', lang: 'so', answer: 'Xamdi works in an office in Toronto.' },
          { source: 'Annagu masjidka Jimco kasta aadnaa.', lang: 'so', answer: 'We go to the mosque every Friday.' },
          { source: 'Cabdi xawaaladda bil kasta u dirtaa hooyadiis.', lang: 'so', answer: 'Cabdi sends remittances to his mother every month.' },
          { source: 'Nafisa ma cunto canjeero xiligii casho.', lang: 'so', answer: 'Nafisa does not eat canjeero at dinner.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor saddex ficil oo ku saabsan maalinkaaga', en: 'Write three sentences about your daily habits' },
        prompts: [
          { prompt: 'Write what you do every morning. (two things)', hint: 'I wake up at... I pray / I eat canjeero...' },
          { prompt: 'Write one thing a family member does every day using he/she.', hint: 'My mother cooks... / My father works...' },
          { prompt: 'Write one thing you never do.', hint: 'I never...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay hadda guud (present simple). Xasuuso: I/you/we/they + ficil base. He/she/it + ficil + s. Diidmo: do not / does not. Su\'aal: do / does.',
      en: 'Today you learned the simple present tense. Remember: I/you/we/they + base verb. He/she/it + verb + s. Negative: do not / does not. Question: do / does.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Sharaxaadda Muuqaalka Dadka — sida loo sharaxo dadka ee tiro iyo qaabba.',
      en: 'Next lesson: Describing Appearance — how to describe what people look like.',
    },
  },

  // ─── Lesson 2: Describing Appearance ─────────────────────────────────────
  {
    level: 2, lessonNumber: 2,
    title: { so: 'Sharaxaadda Muuqaalka Dadka', en: 'Describing Appearance' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sharaxo muuqaalka dadka: dhererkooda, jidhkooda, timaha, iwm.',
      en: 'Learn how to describe people\'s appearance: height, build, hair, and more.',
    },
    introduction: {
      so: 'Marka Axmed uu booqanayaa walaalihiis Minneapolis, waxaa muhiim ah inuu awood u leeyahay in uu sharaxo cidda uu raadiyayo. "Magaceedu waa Nafisa. Waa gabar dheer, madow timaha dheer leh." Casharkani wuxuu ku barays sida dadka loo sharaxo Ingiriisiga.',
      en: 'When Axmed is visiting his siblings in Minneapolis, it helps to describe who he is looking for. "Her name is Nafisa. She is a tall woman with long dark hair." This lesson teaches you how to describe people in English.',
    },
    explanation: {
      so: 'Sharaxaadda muuqaalka waxaa lagu isticmaalaa: adjective + noun (tall woman, short man) ama to be + adjective (She is tall). Isticmaal "have" marka la hadlayo xubnaha jirka: "He has brown eyes." "She has long hair."',
      en: 'Describing appearance uses: adjective + noun (tall woman, short man) or to be + adjective (She is tall). Use "have" when talking about physical features: "He has brown eyes." "She has long hair."',
    },
    vocabulary: [
      { en: 'tall', so: 'dheer', phonetic: 'TAWL', pos: 'adjective' },
      { en: 'short', so: 'gaaban', phonetic: 'SHORT', pos: 'adjective' },
      { en: 'slim', so: 'caato', phonetic: 'SLIM', pos: 'adjective' },
      { en: 'heavy / stocky', so: 'xoogan / weyn', phonetic: 'HEV-ee', pos: 'adjective' },
      { en: 'young', so: 'da\' yar', phonetic: 'YUNG', pos: 'adjective' },
      { en: 'middle-aged', so: 'da\' dhexe', phonetic: 'MID-el AYJD', pos: 'adjective' },
      { en: 'hair', so: 'timo', phonetic: 'HAIR', pos: 'noun' },
      { en: 'curly hair', so: 'timo wareegsan', phonetic: 'KUR-lee HAIR', pos: 'phrase' },
      { en: 'dark skin', so: 'jidh madow', phonetic: 'DARK SKIN', pos: 'phrase' },
      { en: 'eyes', so: 'indho', phonetic: 'YZ', pos: 'noun' },
      { en: 'beard', so: 'gadhka', phonetic: 'BEERD', pos: 'noun' },
      { en: 'glasses', so: 'muraayadaha', phonetic: 'GLAS-ez', pos: 'noun' },
    ],
    sentences: [
      { en: 'Xamdi is tall and slim with long dark hair.', so: 'Xamdi waa dheer oo caato, timo dheer madow ah buu leedahay.' },
      { en: 'My uncle is a heavy man with a beard.', so: 'Adeerkayguu waa nin xoogan oo gadhka leh.' },
      { en: 'Nafisa has big brown eyes and curly hair.', so: 'Nafisa waxay leedahay indho weyn oo bunni ah iyo timo wareegsan.' },
      { en: 'Cabdi wears glasses and has a short beard.', so: 'Cabdi muraayadaha wuxuu xidaa, gadhkuna waa gaaban.' },
      { en: 'Hodan is young — she is about twenty years old.', so: 'Hodan da\'yar ayay tahay — waxay u dhow tahay labaatan jir.' },
      { en: 'My grandmother is a short middle-aged woman with white hair.', so: 'Ayeeydaydaa waa haween gaaban oo da\' dhexe ah, timo cad oo leh.' },
      { en: 'What does your brother look like?', so: 'Eedadoo walaalahaa u eg yahay?' },
      { en: 'He looks exactly like our father.', so: 'Wuxuu u ekaadaa waxoogaa aabbaheen.' },
    ],
    grammarNotes: [
      {
        title: { so: '"Look like" iyo "Be like"', en: '"Look like" vs "Be like"' },
        content: {
          so: '"What does she look like?" waxay weydisaa muuqaalka — jawaabtu waxay sharaxdaa jirka. "What is she like?" waxay weydisaa dabeecadda — jawaabtu waxay sharaxdaa niyada/shakhsiyadda.',
          en: '"What does she look like?" asks about physical appearance. "What is she like?" asks about personality. These are two different questions.',
        },
        examples: ['What does Faadumo look like? — She is tall with dark eyes.', 'What is Faadumo like? — She is kind and funny.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar sifada macnehiisa Soomaaliga', en: 'Match the adjective to its Somali meaning' },
        pairs: [
          { en: 'tall', so: 'dheer' },
          { en: 'slim', so: 'caato' },
          { en: 'young', so: 'da\' yar' },
          { en: 'glasses', so: 'muraayadaha' },
          { en: 'beard', so: 'gadhka' },
          { en: 'curly hair', so: 'timo wareegsan' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi sifada saxda ah', en: 'Fill in the correct describing word' },
        items: [
          { sentence: 'Axmed is very ___. He plays basketball. (dheer)', answer: 'tall', options: ['tall', 'short', 'slim', 'old'] },
          { sentence: 'She ___ long dark hair and brown eyes.', answer: 'has', options: ['has', 'is', 'have', 'are'] },
          { sentence: 'My father is ___ — he is about fifty years old. (da\' dhexe)', answer: 'middle-aged', options: ['middle-aged', 'young', 'tall', 'slim'] },
          { sentence: 'Nafisa wears ___ because her eyesight is weak. (muraayadaha)', answer: 'glasses', options: ['glasses', 'beard', 'hair', 'skin'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro sharaxaadda saxda ah', en: 'Choose the correct description' },
        items: [
          {
            sentence: 'You want to describe someone\'s physical features. Which question do you ask?',
            options: ['What does she look like?', 'What is she like?', 'How old is she?', 'What does she do?'],
            correct: 0,
            explanation: '"What does she look like?" asks for physical description.',
          },
          {
            sentence: 'Hodan is 1.75 metres. Which word describes her?',
            options: ['tall', 'short', 'slim', 'middle-aged'],
            correct: 0,
            explanation: '1.75 metres is tall for a woman. Tall = dheer.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Cabdi waa nin dheer oo caato ah oo gadhka leh.', lang: 'so', answer: 'Cabdi is a tall slim man with a beard.' },
          { source: 'Iyadu waxay leedahay indho madow iyo timo gaaban.', lang: 'so', answer: 'She has dark eyes and short hair.' },
          { source: 'Walaalahaan sideedoo u eg?', lang: 'so', answer: 'What does your brother look like?' },
          { source: 'Hooyaday waa haween gaaban oo da\' dhexe ah.', lang: 'so', answer: 'My mother is a short middle-aged woman.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Sharax qof aad taqaanno', en: 'Describe someone you know' },
        prompts: [
          { prompt: 'Describe your mother or father\'s appearance in two sentences.', hint: 'My father is... He has...' },
          { prompt: 'Describe yourself in three words using adjectives.', hint: 'I am tall / slim / young...' },
          { prompt: 'Write what your best friend looks like.', hint: 'My friend is... She/He has...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida loo sharaxo muuqaalka dadka. Xasuuso: "to be" + sifada (She is tall), "have" + xubin jirka (She has dark eyes). "What does she look like?" waxay weydisaa muuqaalka jirka.',
      en: 'Today you learned to describe people\'s appearance. Remember: "to be" + adjective (She is tall), "have" + physical feature (She has dark eyes). "What does she look like?" asks for physical description.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Sharaxaadda Meelaha — sida loo sharaxo xaafadaha, dugsiga, iyo guriga.',
      en: 'Next lesson: Describing Places — how to describe neighbourhoods, schools, and homes.',
    },
  },

  // ─── Lesson 3: Describing Places ─────────────────────────────────────────
  {
    level: 2, lessonNumber: 3,
    title: { so: 'Sharaxaadda Meelaha', en: 'Describing Places' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sharaxo meelaha adoo isticmaalaya sifooyin iyo "there is / there are".',
      en: 'Learn how to describe places using adjectives and "there is / there are".',
    },
    introduction: {
      so: 'Hodan ayaa London ka soo guurtay Toronto. Waxay u baahan tahay in ay u sharaxdo xaafadda cusub ee ay ku noolaan doonto asxaabteeda. "It is a busy area. There is a Somali community centre nearby. There are many Somali shops and restaurants." Casharkani wuxuu barayaa sida meelaha loo sharaxo.',
      en: 'Hodan has moved from London to Toronto. She needs to describe her new neighbourhood to her friends. "It is a busy area. There is a Somali community centre nearby. There are many Somali shops and restaurants." This lesson teaches you how to describe places.',
    },
    explanation: {
      so: '"There is" + wax keli ah: "There is a mosque." "There are" + wax badan: "There are many Somali families here." Sifooyin meelaha: busy (mashquul), quiet (xidid), modern, crowded (buuxa), peaceful (nabad). Xagga meelaha: next to, near, behind, opposite.',
      en: '"There is" + one thing: "There is a mosque." "There are" + many things: "There are many Somali families here." Adjectives for places: busy, quiet, modern, crowded, peaceful. Location words: next to, near, behind, opposite.',
    },
    vocabulary: [
      { en: 'neighbourhood', so: 'xaafad', phonetic: 'NAY-ber-hood', pos: 'noun' },
      { en: 'busy', so: 'mashquul', phonetic: 'BIZ-ee', pos: 'adjective' },
      { en: 'quiet', so: 'xidid', phonetic: 'KWY-et', pos: 'adjective' },
      { en: 'crowded', so: 'buuxa', phonetic: 'KROW-did', pos: 'adjective' },
      { en: 'modern', so: 'casri ah', phonetic: 'MOD-ern', pos: 'adjective' },
      { en: 'peaceful', so: 'nabadaysan', phonetic: 'PEES-ful', pos: 'adjective' },
      { en: 'community centre', so: 'xarunta bulshada', phonetic: 'keh-MYOO-ni-tee SEN-ter', pos: 'noun' },
      { en: 'next to', so: 'u dhow / dhinac', phonetic: 'NEKST TOO', pos: 'preposition' },
      { en: 'near', so: 'dhow', phonetic: 'NEER', pos: 'preposition' },
      { en: 'opposite', so: 'liddi ka ah / la soo horjeeda', phonetic: 'OP-eh-zit', pos: 'preposition' },
      { en: 'far from', so: 'fog', phonetic: 'FAR FROM', pos: 'preposition' },
      { en: 'lively', so: 'nolol badan', phonetic: 'LYV-lee', pos: 'adjective' },
    ],
    sentences: [
      { en: 'My neighbourhood in Minneapolis is very lively.', so: 'Xaafaddayda Minneapolis waa nolol badan.' },
      { en: 'There is a large Somali community centre near our street.', so: 'Suuqayaga dhinac waxaa ku dhow xarun weyn oo Soomaali ah.' },
      { en: 'Our mosque is opposite the Somali market.', so: 'Masjidkeenna wuxuu la soo horjeeda suuqa Soomaalida.' },
      { en: 'The area is crowded on Eid — everyone comes out.', so: 'Degaanka Ciidda waa buuxa — dhammaantood ayaa baxsa.' },
      { en: 'Hodan\'s new flat is next to a quiet park.', so: 'Guriga cusub ee Hodan wuxuu u dhow yahay beer xidid ah.' },
      { en: 'There are many Somali restaurants near the train station.', so: 'Saldhigga tareenka dhinac waxaa ku jira maqaayad badan oo Soomaali ah.' },
      { en: 'The city centre is far from our house.', so: 'Xarunta magaaladu waxay na fog tahay gurigayaga.' },
      { en: 'It is a very peaceful and clean area.', so: 'Waa meel aad u nabadaysan oo nadiif ah.' },
    ],
    grammarNotes: [
      {
        title: { so: '"There is" / "There are" — Qaab su\'aal iyo diidmo', en: '"There is" / "There are" — Questions and Negatives' },
        content: {
          so: 'Su\'aal: "Is there a mosque near here?" / "Are there any Somali shops?" Jawaab: "Yes, there is." / "No, there isn\'t." / "Yes, there are." / "No, there aren\'t."',
          en: 'Question: "Is there a mosque near here?" / "Are there any Somali shops?" Answer: "Yes, there is." / "No, there isn\'t." / "Yes, there are." / "No, there aren\'t."',
        },
        examples: ['Is there a library near here? — Yes, there is.', 'Are there any Somali restaurants? — Yes, there are many.', 'There isn\'t a park nearby.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi "there is" ama "there are"', en: 'Fill in "there is" or "there are"' },
        items: [
          { sentence: '___ a Somali community centre in our neighbourhood.', answer: 'There is', options: ['There is', 'There are', 'It is', 'They are'] },
          { sentence: '___ many Somali families in Minneapolis.', answer: 'There are', options: ['There are', 'There is', 'It are', 'Is there'] },
          { sentence: '___ no park near Faadumo\'s flat.', answer: 'There is', options: ['There is', 'There are', 'It is not', 'There has'] },
          { sentence: '___ a mosque opposite the school.', answer: 'There is', options: ['There is', 'There are', 'Is there', 'There have'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar erayga macnehiisa Soomaaliga', en: 'Match the word to its Somali meaning' },
        pairs: [
          { en: 'busy', so: 'mashquul' },
          { en: 'peaceful', so: 'nabadaysan' },
          { en: 'opposite', so: 'la soo horjeeda' },
          { en: 'crowded', so: 'buuxa' },
          { en: 'neighbourhood', so: 'xaafad' },
          { en: 'near', so: 'dhow' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro jawaabta saxda ah', en: 'Choose the correct answer' },
        items: [
          {
            sentence: 'You want to say the market is very full of people. Which word do you use?',
            options: ['crowded', 'quiet', 'modern', 'peaceful'],
            correct: 0,
            explanation: 'Crowded = buuxa — full of people. Quiet = xidid — not busy.',
          },
          {
            sentence: 'Complete: "The mosque is ___ the community centre."',
            options: ['next to', 'far from next', 'opposite of near', 'in busy'],
            correct: 0,
            explanation: '"Next to" = u dhow / dhinac — beside something.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jumladahan', en: 'Translate these sentences' },
        items: [
          { source: 'Xaafaddayda Toronto waa nolol badan oo buuxa.', lang: 'so', answer: 'My neighbourhood in Toronto is lively and crowded.' },
          { source: 'Ma jiraan suuq Soomaali ah meesha naga dhow?', lang: 'so', answer: 'Is there a Somali market near here?' },
          { source: 'Waxaa jira maqaayad badan oo Soomaali ah xarunta magaalada.', lang: 'so', answer: 'There are many Somali restaurants in the city centre.' },
          { source: 'Masjidku wuxuu la soo horjeeda dugsiga.', lang: 'so', answer: 'The mosque is opposite the school.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Sharax xaafaddaada', en: 'Describe your neighbourhood' },
        prompts: [
          { prompt: 'Write three sentences describing your neighbourhood using adjectives.', hint: 'My neighbourhood is... There is a... It is...' },
          { prompt: 'What is near your home? Write two sentences using "next to" or "near".', hint: 'There is a mosque next to my house. The market is near...' },
          { prompt: 'Is your neighbourhood busy or quiet? Why?', hint: 'My neighbourhood is busy because...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida loo sharaxo meelaha. Xasuuso: "There is" (keli) + "There are" (badan). Sifooyin meelaha: busy, quiet, crowded, peaceful. Xagga: next to, near, opposite, far from.',
      en: 'Today you learned how to describe places. Remember: "There is" (one) + "There are" (many). Place adjectives: busy, quiet, crowded, peaceful. Prepositions: next to, near, opposite, far from.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Jadwallada Maalinlaha ah — sida loo sharaxo maalinkaa oo dhan.',
      en: 'Next lesson: Daily Routines — how to describe your full day.',
    },
  },

  // ─── Lesson 4: Daily Routines ─────────────────────────────────────────────
  {
    level: 2, lessonNumber: 4,
    title: { so: 'Jadwallada Maalinlaha ah', en: 'Daily Routines' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sheego waxaad samaysaa maalin kasta — subaxnimo, galabnimo, iyo habeenkii.',
      en: 'Learn how to describe what you do every day — morning, afternoon, and evening.',
    },
    introduction: {
      so: 'Cabdi wuxuu ku noolaa London muddo shantii sano ah. Maalintiisa waxaa ku jira shaqada, xaafadda Soomaalida ee East London, suuqa, iyo saaxiibkiis. Casharkani wuxuu ku barays sida loo sharaxo jadwalka maalinlaha ah Ingiriisiga si cad oo go\'an.',
      en: 'Cabdi has lived in London for five years. His day includes work, the Somali neighbourhood in East London, the market, and his friends. This lesson teaches you how to clearly describe your daily routine in English.',
    },
    explanation: {
      so: 'Marka aad sharaxayso jadwalka maalinlaha ah, isticmaal: waqtiga (at 7am, in the morning), xidid (then, after that, finally), iyo ficilada present simple. Erayada waqtiga: first, then, after that, next, finally, in the morning/afternoon/evening/at night.',
      en: 'When describing your daily routine, use: time expressions (at 7am, in the morning), sequence words (then, after that, finally), and present simple verbs. Time words: first, then, after that, next, finally, in the morning/afternoon/evening/at night.',
    },
    vocabulary: [
      { en: 'get up', so: 'ka kac', phonetic: 'GET UP', pos: 'verb' },
      { en: 'get dressed', so: 'is u dhaq', phonetic: 'GET DREST', pos: 'verb' },
      { en: 'have breakfast', so: 'quraac cun', phonetic: 'HAV BREK-fast', pos: 'phrase' },
      { en: 'commute', so: 'u socd shaqada', phonetic: 'keh-MYOOT', pos: 'verb' },
      { en: 'have lunch', so: 'qado cun', phonetic: 'HAV LUNCH', pos: 'phrase' },
      { en: 'finish work', so: 'shaqada dhami', phonetic: 'FIN-ish WURK', pos: 'phrase' },
      { en: 'have dinner', so: 'casho cun', phonetic: 'HAV DIN-er', pos: 'phrase' },
      { en: 'call family', so: 'qoyska wac', phonetic: 'KAWL FAM-i-lee', pos: 'phrase' },
      { en: 'in the morning', so: 'subaxnimo', phonetic: 'in the MOR-ning', pos: 'phrase' },
      { en: 'in the afternoon', so: 'galabnimo', phonetic: 'in the AF-ter-noon', pos: 'phrase' },
      { en: 'at night', so: 'habeenkii', phonetic: 'at NYTE', pos: 'phrase' },
      { en: 'after that', so: 'ka dib', phonetic: 'AF-ter THAT', pos: 'phrase' },
    ],
    sentences: [
      { en: 'First, I wake up at five am and pray Fajr.', so: 'Marka hore, waxaan ka toosaa shan subaxnimo oo Fajr tukastaa.' },
      { en: 'Then I have breakfast — usually canjeero with suqaar.', so: 'Ka dib waxaan quraac cunaa — caadi ahaan canjeero iyo suqaar.' },
      { en: 'After that, I commute to work by bus.', so: 'Ka dib, waxaan bas ku wareegaa shaqada.' },
      { en: 'I finish work at five in the afternoon.', so: 'Waxaan shaqada dhamiyaa shan galabnimo.' },
      { en: 'In the evening, I call my family in Hargeisa.', so: 'Fiidkii, waxaan taleefanka ka gaadsiiyaa qoyskaaga Hargeysa.' },
      { en: 'Finally, I have dinner and then I go to sleep.', so: 'Ugu dambayntii, waxaan casho cunaa ka dib waxaan seexdaa.' },
      { en: 'On Fridays, I go to the mosque for Jumu\'ah.', so: 'Jimco kasta, waxaan masjidka u aadaa Jumu\'adda.' },
      { en: 'On weekends, I visit the Somali community centre.', so: 'Fasaxyada, waxaan booqdaa xarunta bulshada Soomaalida.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Erayada Taxanaha: First, Then, After that, Finally', en: 'Sequence Words: First, Then, After that, Finally' },
        content: {
          so: 'Isticmaal erayada taxanaha si aad u xiddo ficilada maalinkaaga: First (marka hore), Then (ka dib), After that (ka dib), Next (xiga), Finally (ugu dambayntii). Waxay siinayaan hadalkaaga xidhiidh iyo habayni.',
          en: 'Use sequence words to connect your daily activities: First, Then, After that, Next, Finally. They give your speech structure and flow.',
        },
        examples: ['First, I wake up.', 'Then I pray.', 'After that, I eat breakfast.', 'Finally, I go to sleep.'],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi erayga taxanaha saxda ah', en: 'Fill in the correct sequence word' },
        items: [
          { sentence: '___, I wake up and pray.', answer: 'First', options: ['First', 'Finally', 'After that', 'Then'] },
          { sentence: 'I have breakfast. ___, I go to work.', answer: 'After that', options: ['After that', 'First', 'Never', 'Final'] },
          { sentence: '___, I eat dinner and go to sleep.', answer: 'Finally', options: ['Finally', 'First', 'Then', 'Next'] },
          { sentence: 'I call my family. ___, I watch a video.', answer: 'Then', options: ['Then', 'First', 'Finally', 'Before'] },
        ],
      },
      {
        type: 'match',
        instruction: { so: 'Ku wadar ficilka macnehiisa Soomaaliga', en: 'Match the phrase to its Somali meaning' },
        pairs: [
          { en: 'get up', so: 'ka kac' },
          { en: 'have breakfast', so: 'quraac cun' },
          { en: 'commute', so: 'u socd shaqada' },
          { en: 'finish work', so: 'shaqada dhami' },
          { en: 'have dinner', so: 'casho cun' },
          { en: 'call family', so: 'qoyska wac' },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro erayga waqtiga saxda ah', en: 'Choose the correct time expression' },
        items: [
          {
            sentence: 'Axmed wakes up at five ___.',
            options: ['am', 'pm', 'afternoon', 'evening'],
            correct: 0,
            explanation: '5am is early morning. AM = subaxnimo (before noon).',
          },
          {
            sentence: 'She calls her family ___ the evening.',
            options: ['in', 'at', 'on', 'by'],
            correct: 0,
            explanation: '"In the evening" is the correct preposition. "At night" is also correct.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum jadwalkan maalinlaha ah', en: 'Translate this daily routine' },
        items: [
          { source: 'Marka hore waxaan toosaa oo Fajr tukastaa.', lang: 'so', answer: 'First I wake up and pray Fajr.' },
          { source: 'Ka dib waxaan canjeero iyo shaah cunaa.', lang: 'so', answer: 'Then I eat canjeero and drink tea.' },
          { source: 'Fiidkii waxaan qoyskaaga London ka wacaa.', lang: 'so', answer: 'In the evening I call my family from London.' },
          { source: 'Ugu dambayntii waxaan seexdaa siddeed habeenkii.', lang: 'so', answer: 'Finally I sleep at eight at night.' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor jadwalkaada maalinlaha ah', en: 'Write your daily routine' },
        prompts: [
          { prompt: 'Write your morning routine in 3–4 sentences using First, Then, After that.', hint: 'First I wake up at... Then I...' },
          { prompt: 'What do you do in the evening? Write two sentences.', hint: 'In the evening, I... Then I...' },
          { prompt: 'Write one special thing you do on Fridays.', hint: 'On Fridays, I go to...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sida loo sharaxo jadwalka maalinlaha ah. Xasuuso: isticmaal erayada taxanaha (First, Then, After that, Finally) iyo waqtiga (in the morning, at night). Ficilada: get up, have breakfast, commute, finish work.',
      en: 'Today you learned how to describe a daily routine. Remember: use sequence words (First, Then, After that, Finally) and time expressions (in the morning, at night). Key phrases: get up, have breakfast, commute, finish work.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Waqtiga la Sheego — dhammaan qaababka sida 3:15, 4:45, iyo 12:00.',
      en: 'Next lesson: Telling Time — all formats including 3:15, 4:45, and 12:00.',
    },
  },

  // ─── Lesson 5: Telling Time — All Formats ────────────────────────────────
  {
    level: 2, lessonNumber: 5,
    title: { so: 'Waqtiga la Sheego — Dhammaan Qaababka', en: 'Telling Time — All Formats' },
    goal: {
      so: 'Waxaad baranaysaa dhammaan qaababka waqtiga Ingiriisiga — 12-saacad, 24-saacad, iyo qaababka maalinlaha ah.',
      en: 'Learn all formats for telling the time in English — 12-hour, 24-hour, and everyday expressions.',
    },
    introduction: {
      so: 'Waqtiga saxda ah ee la sheego waa xirfad aad u muhiim ah. Xamdi waxay shaqo u baahan tahay inay waqtiyada la socoto: "The bus leaves at quarter to eight." "My shift starts at half past seven." Casharkani wuxuu ku barays dhammaan qaababka.',
      en: 'Telling the time correctly is a very important skill. Xamdi needs to know time for work: "The bus leaves at quarter to eight." "My shift starts at half past seven." This lesson teaches you all formats.',
    },
    explanation: {
      so: 'Laba qaab: 1) Qaabka British: half past three (3:30), quarter past six (6:15), quarter to nine (8:45). 2) Qaabka numbers-ka toos: three thirty (3:30), six fifteen (6:15), eight forty-five (8:45). 24-saacad: isticmaal shaqada iyo gaadiidka: 15:30, 19:00.',
      en: 'Two main formats: 1) British style: half past three (3:30), quarter past six (6:15), quarter to nine (8:45). 2) Direct numbers: three thirty (3:30), six fifteen (6:15), eight forty-five (8:45). 24-hour format is used in work and transport: 15:30, 19:00.',
    },
    vocabulary: [
      { en: 'o\'clock', so: 'saacad meel gaar ah', phonetic: 'oh-KLOK', pos: 'phrase' },
      { en: 'half past', so: 'bar iyo saacad', phonetic: 'HAHF PAHST', pos: 'phrase' },
      { en: 'quarter past', so: 'rubuc ka dib saacadda', phonetic: 'KWOR-ter PAHST', pos: 'phrase' },
      { en: 'quarter to', so: 'rubuc ka hor saacadda', phonetic: 'KWOR-ter TOO', pos: 'phrase' },
      { en: 'noon', so: 'dhuhur', phonetic: 'NOON', pos: 'noun' },
      { en: 'midnight', so: 'bar habeennimo', phonetic: 'MID-nyte', pos: 'noun' },
      { en: 'sharp / exactly', so: 'si sax ah', phonetic: 'SHARP', pos: 'adverb' },
      { en: 'around / about', so: 'ku dhow', phonetic: 'eh-ROWND', pos: 'preposition' },
      { en: 'just after', so: 'ka dib yar', phonetic: 'JUST AF-ter', pos: 'phrase' },
      { en: 'nearly', so: 'ku dhow', phonetic: 'NEER-lee', pos: 'adverb' },
      { en: 'What time does it start?', so: 'Goorma ayay bilaabantaa?', phonetic: 'WUT TYM DUZ IT START', pos: 'question' },
      { en: 'It starts at ...', so: 'Waxay bilaabantaa ...', phonetic: 'IT STARTS AT', pos: 'phrase' },
    ],
    sentences: [
      { en: 'The Jumu\'ah prayer starts at half past one.', so: 'Salaadda Jumu\'addu waxay bilaabantaa bar iyo kow.' },
      { en: 'Xamdi\'s shift starts at seven o\'clock sharp.', so: 'Shiftiga Xamdi wuxuu bilaabmaa toddoba saacadood si sax ah.' },
      { en: 'The last bus leaves at quarter to midnight.', so: 'Baska ugu dambeeya wuxuu kaa baxaa rubuc habeennimo ka hor.' },
      { en: 'The community Eid event starts at around ten am.', so: 'Munaasabadda Ciidda bulshadu waxay bilaabantaa ku dhow toban subaxnimo.' },
      { en: 'We eat dinner at about seven thirty.', so: 'Waxaan casho cunaa ku dhow toddoba iyo bar.' },
      { en: 'The flight to Dubai departs at 23:45.', so: 'Duulimaadka Dubai wuxuu kaa baxaa 23:45.' },
      { en: 'What time does the Somali shop close?', so: 'Suuqa Soomaalidu goorma ayuu xidmaa?' },
      { en: 'It closes at nine o\'clock in the evening.', so: 'Sagaal fiidnimo ayuu xidmaa.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Waqtiga: "At" iyo "Around"', en: 'Time Prepositions: "At" and "Around"' },
        content: {
          so: '"At" waxaa la isticmaalaa waqti gaar ah: "at seven o\'clock", "at noon". "Around" ama "about" waxaa la isticmaalaa waqti ku dhow: "around seven", "about half past three." "Sharp" = si sax ah: "at eight o\'clock sharp."',
          en: '"At" is used for exact times: "at seven o\'clock", "at noon". "Around" or "about" is used for approximate time: "around seven", "about half past three." "Sharp" = exactly: "at eight o\'clock sharp."',
        },
        examples: ['The event starts at eight o\'clock sharp.', 'She arrives at around half past nine.', 'We eat at about seven.'],
      },
    ],
    exercises: [
      {
        type: 'match',
        instruction: { so: 'Ku wadar waqtiga qaabkiisa Ingiriisiga', en: 'Match the clock time to its English expression' },
        pairs: [
          { en: 'half past two', so: '2:30' },
          { en: 'quarter to seven', so: '6:45' },
          { en: 'quarter past eleven', so: '11:15' },
          { en: 'eight o\'clock', so: '8:00' },
          { en: 'noon', so: '12:00 pm' },
          { en: 'midnight', so: '12:00 am' },
        ],
      },
      {
        type: 'fill-blank',
        instruction: { so: 'Buuxi waqtiga saxda ah', en: 'Fill in the correct time expression' },
        items: [
          { sentence: 'The prayer starts ___ half past one.', answer: 'at', options: ['at', 'in', 'on', 'by'] },
          { sentence: 'She arrived ___ seven — not exactly.', answer: 'around', options: ['around', 'at', 'in', 'on'] },
          { sentence: 'The bus leaves at eight o\'clock ___. Do not be late!', answer: 'sharp', options: ['sharp', 'around', 'about', 'nearly'] },
          { sentence: 'It is ___ past five. (5:30)', answer: 'half', options: ['half', 'quarter', 'three', 'two'] },
        ],
      },
      {
        type: 'choose',
        instruction: { so: 'Dooro waqtiga saxda ah', en: 'Choose the correct time' },
        items: [
          {
            sentence: 'How do you say 9:45 in British English?',
            options: ['quarter to ten', 'quarter past nine', 'nine forty-five past', 'half past nine'],
            correct: 0,
            explanation: '9:45 = 15 minutes before 10 = quarter to ten.',
          },
          {
            sentence: 'The prayer is at 13:30 in 12-hour format — what is that?',
            options: ['half past one pm', 'half past one am', 'quarter past one', 'one o\'clock'],
            correct: 0,
            explanation: '13:30 = 1:30pm = half past one pm.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: { so: 'Turjum waqtiyadaan', en: 'Translate these times into English' },
        items: [
          { source: 'Jimco salaaddu waxay bilaabantaa bar iyo kow.', lang: 'so', answer: 'Friday prayer starts at half past one.' },
          { source: 'Basku wuxuu kaa baxaa saddex rubuc ka hor.', lang: 'so', answer: 'The bus leaves at quarter to three.' },
          { source: 'Munaasabadda Ciiddu waxay bilaabantaa toban si sax ah.', lang: 'so', answer: 'The Eid event starts at ten o\'clock sharp.' },
          { source: 'Goorma ayay biyaha kulul dhammaanayaan?', lang: 'so', answer: 'What time does the hot water finish?' },
        ],
      },
      {
        type: 'write',
        instruction: { so: 'Qor waqtiyada muhiimsan ee maalinkaaga', en: 'Write the important times in your day' },
        prompts: [
          { prompt: 'Write what time you wake up, pray, and eat breakfast.', hint: 'I wake up at... I pray at... I eat breakfast at...' },
          { prompt: 'Write when your favourite Friday activity starts.', hint: 'Jumu\'ah prayer starts at...' },
          { prompt: 'Write the time of a bus or train you often take.', hint: 'The bus leaves at...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay dhammaan qaababka waqtiga. Xasuuso: British style (half past, quarter to/past) iyo numbers (3:30 = three thirty). "At" = waqti gaar ah. "Around/about" = waqti ku dhow. "Sharp" = si sax ah.',
      en: 'Today you learned all time formats. Remember: British style (half past, quarter to/past) and number style (3:30 = three thirty). "At" = exact time. "Around/about" = approximate time. "Sharp" = exactly.',
    },
    nextLessonPreview: {
      so: 'Casharrada xigta: Iibsashada — sida looga iibsado suuqa Soomaalida iyo dukaamada.',
      en: 'Next lesson: Shopping — how to buy from Somali markets and shops.',
    },
  },
]
