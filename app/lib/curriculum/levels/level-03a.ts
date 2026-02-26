import type { Lesson } from '../types'

export const lessonsA: Lesson[] = [
  // ─── Lesson 1: Past Tense Verbs in Depth ─────────────────────────────────
  {
    level: 3, lessonNumber: 1,
    title: { so: 'Feylasha Waqtiga Hore', en: 'Past Tense Verbs in Depth' },
    goal: {
      so: 'Waxaad baranaysaa sida loo isticmaalo feylasha waqtiga hore — kuwa caadiga ah iyo kuwa aan caadiga ahayn — si aad u sheegtid waxa dhacay.',
      en: 'Learn how to use past tense verbs — both regular and irregular — to talk about things that already happened.',
    },
    introduction: {
      so: 'Saciid wuxuu ku nool yahay Mogadishu. Todobaadkii la soo dhaafay, wuxuu u soo wacay ina-adeerka ee ku nool Garoowe. Wuxuu u sheegay waxa uu sameeyay: wuxuu taagtay Suuqa Bakaara, asxaab booqday, bariis iyo sambuus iibsaday, oo qoysihiisa wax cunay. Maanta waxaan baranaa feylasha uu isticmaalay si aad u sheegi karto adiga sidoo kale.',
      en: 'Saciid lives in Mogadishu. Last weekend, he called his cousin in Garoowe. He told him what he did: he went to Bakara Market, visited friends, bought rice and sambuus, and ate with his family. Today we learn the verbs he used so you can tell your own stories.',
    },
    explanation: {
      so: 'Feylasha caadiga ah waqtiga hore waxaad ku dartaa "-ed": walk → walked, cook → cooked, call → called. Feylasha aan caadiga ahayn waxay leeyihiin qaab gaar ah oo aad xifdiyo: go → went, eat → ate, buy → bought. Su\'aalaha waxaad isticmaashaa "Did": "Did he go?" — "Yes, he did." "No, he didn\'t." Xarfaha diidmada waa "did not" ama "didn\'t": "He didn\'t buy sambuus."',
      en: 'Regular verbs form the past tense by adding "-ed": walk → walked, cook → cooked, call → called. Irregular verbs have their own special forms that you memorise: go → went, eat → ate, buy → bought. For questions use "Did": "Did he go?" — "Yes, he did." "No, he didn\'t." Negatives use "did not" or "didn\'t": "He didn\'t buy sambuus."',
    },
    vocabulary: [
      { en: 'went', so: 'tegay', phonetic: 'WENT', pos: 'verb' },
      { en: 'ate', so: 'cunay', phonetic: 'AYT', pos: 'verb' },
      { en: 'bought', so: 'iibsaday', phonetic: 'BAWT', pos: 'verb' },
      { en: 'saw', so: 'arkay', phonetic: 'SAW', pos: 'verb' },
      { en: 'took', so: 'qaaday', phonetic: 'TOOK', pos: 'verb' },
      { en: 'told', so: 'sheegay', phonetic: 'TOHLD', pos: 'verb' },
      { en: 'made', so: 'sameeyay', phonetic: 'MAYD', pos: 'verb' },
      { en: 'visited', so: 'booqday', phonetic: 'VIZ-it-id', pos: 'verb' },
      { en: 'happened', so: 'dhacay', phonetic: 'HAP-end', pos: 'verb' },
      { en: 'received', so: 'helay', phonetic: 'reh-SEEVD', pos: 'verb' },
      { en: 'sent', so: 'diray', phonetic: 'SENT', pos: 'verb' },
      { en: 'arrived', so: 'yimid', phonetic: 'ah-RYVD', pos: 'verb' },
    ],
    sentences: [
      { en: 'Saciid went to Bakara Market last Saturday.', so: 'Saciid wuxuu taagtay Suuqa Bakaara Sabti-kii la soo dhaafay.' },
      { en: 'He bought rice, sambuus, and xalwo for the family.', so: 'Wuxuu iibsaday bariis, sambuus, iyo xalwo qoyskaaga.' },
      { en: 'He visited his friends in the afternoon.', so: 'Galabnimadii wuxuu booqday asxaabtiisa.' },
      { en: 'They ate together and told old stories.', so: 'Waxay wadajir cuneen oo sheekooyin hore sheegeen.' },
      { en: 'He called his cousin in Garoowe after dinner.', so: 'Kadib cuntada wuxuu wacay ina-adeerka ku nool Garoowe.' },
      { en: 'His mother made suqaar and canjeero for breakfast.', so: 'Hooyadiis waxay sameysay suqaar iyo canjeero quraacda.' },
      { en: 'Did Saciid go to the mosque on Friday? Yes, he did.', so: 'Ma taagtay Saciid masaajidka Jimcaha? Haa, wuu taagtay.' },
      { en: 'He didn\'t send money home — he gave it in person.', so: 'Uusan lacag guriga u dirin — wuxuu gacantiisa ku siiyay.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Feylasha Caadiga ah: Ku dar "-ed"', en: 'Regular Verbs: Add "-ed"' },
        content: {
          so: 'Feylasha caadiga ah waqtiga hore waxaad ku dartaa "-ed". Haddii feylasku ku dhammaado "-e", ku dar "-d" kaliya. Haddii ku dhammaado "consonant + y", beddel "y" → "ied". Tusaale: walk → walked, cook → cooked, call → called, visit → visited, play → played, study → studied, carry → carried.',
          en: 'Regular verbs add "-ed" for past tense. If the verb ends in "-e", just add "-d". If it ends in "consonant + y", change y → ied. Examples: walk → walked, cook → cooked, call → called, visit → visited, play → played, study → studied, carry → carried.',
        },
        examples: [
          'He walked to the market. (walk → walked)',
          'She cooked bariis for the family. (cook → cooked)',
          'They studied English every evening. (study → studied)',
          'Saciid carried the bags home. (carry → carried)',
        ],
      },
      {
        title: { so: 'Feylasha Aan Caadiga Ahayn: Qaabka Gaar ah', en: 'Irregular Verbs: Special Forms' },
        content: {
          so: 'Feylasha aan caadiga ahayn waxay leeyihiin qaab gaar ah oo xifdiyo: go → went, eat → ate, buy → bought, see → saw, take → took, give → gave, make → made, have → had, come → came, tell → told, say → said. Xididka waa inaad xifdiyo — ma jirto qaacido gaar ah.',
          en: 'Irregular verbs have special forms you must memorise: go → went, eat → ate, buy → bought, see → saw, take → took, give → gave, make → made, have → had, come → came, tell → told, say → said. There is no rule — you must learn each one.',
        },
        examples: [
          'He went to Bakara Market. (go → went)',
          'She ate sambuus with her family. (eat → ate)',
          'They bought xalwo as a gift. (buy → bought)',
          'I saw my old friend at the tea house. (see → saw)',
        ],
      },
      {
        title: { so: 'Su\'aalaha iyo Diidmada Waqtiga Hore', en: 'Past Questions and Negatives' },
        content: {
          so: 'Su\'aalaha isticmaal "Did + subject + base verb": "Did he go?" "Did she buy sambuus?" Jawaabaha: "Yes, he did." / "No, he didn\'t." Diidmada isticmaal "didn\'t + base verb": "He didn\'t buy sambuus." — XA\'ALAAD: "didn\'t" + feylaška saldhiga ah, ma aha qaabka hore. KHALAD: "He didn\'t went." SAX: "He didn\'t go."',
          en: 'For questions use "Did + subject + base verb": "Did he go?" "Did she buy sambuus?" Answers: "Yes, he did." / "No, he didn\'t." For negatives use "didn\'t + base verb": "He didn\'t buy sambuus." — WARNING: "didn\'t" takes the base verb, not the past form. WRONG: "He didn\'t went." CORRECT: "He didn\'t go."',
        },
        examples: [
          'Did Saciid go to the market? Yes, he did.',
          'Did they eat together? Yes, they did.',
          'She didn\'t come to the tea house.',
          'We didn\'t arrive late.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meeshaas banaan feylaška saxda ah ee waqtiga hore.',
          en: 'Fill in the blank with the correct past tense verb.',
        },
        items: [
          { sentence: 'Saciid ___ to Bakara Market last Saturday.', answer: 'went', options: ['go', 'went', 'goes', 'going'] },
          { sentence: 'He ___ bariis and sambuus for the family.', answer: 'bought', options: ['buy', 'buyed', 'bought', 'buying'] },
          { sentence: 'They ___ together and told old stories.', answer: 'ate', options: ['eat', 'eaten', 'eated', 'ate'] },
          { sentence: 'His mother ___ suqaar and canjeero for breakfast.', answer: 'made', options: ['make', 'maked', 'made', 'making'] },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Ku wadar feylaška Ingiriisiga macnaheeda Soomaaliga.',
          en: 'Match the English verb with its Somali meaning.',
        },
        pairs: [
          { en: 'went', so: 'tegay' },
          { en: 'bought', so: 'iibsaday' },
          { en: 'told', so: 'sheegay' },
          { en: 'visited', so: 'booqday' },
          { en: 'arrived', so: 'yimid' },
          { en: 'received', so: 'helay' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro feylaška saxda ah.',
          en: 'Choose the correct verb form.',
        },
        items: [
          {
            sentence: 'He ___ his cousin in Garoowe after dinner.',
            options: ['call', 'called', 'calling', 'calls'],
            correct: 1,
            explanation: 'Regular past tense: call + ed = called.',
          },
          {
            sentence: 'She didn\'t ___ to the market yesterday.',
            options: ['went', 'go', 'going', 'gone'],
            correct: 1,
            explanation: 'After "didn\'t" always use the base form: didn\'t go, not didn\'t went.',
          },
          {
            sentence: '___ Saciid eat suqaar for breakfast?',
            options: ['Did', 'Do', 'Does', 'Was'],
            correct: 0,
            explanation: 'Past questions begin with "Did" for all subjects.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaaliga ah Ingiriisiga.',
          en: 'Translate these Somali sentences into English.',
        },
        items: [
          { source: 'Saciid wuxuu taagtay Suuqa Bakaara Sabtidii.', lang: 'so', answer: 'Saciid went to Bakara Market on Saturday.' },
          { source: 'Ma iibsaday sambuus? Haa, wuu iibsaday.', lang: 'so', answer: 'Did he buy sambuus? Yes, he did.' },
          { source: 'Hooyadiis waxay sameysay canjeero iyo suqaar.', lang: 'so', answer: 'His mother made canjeero and suqaar.' },
          { source: 'Uusan lacag guriga u dirin — wuxuu gacantiisa ku siiyay.', lang: 'so', answer: 'He didn\'t send money home — he gave it in person.' },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor saddex jumla oo ku saabsan waxa aad sabtidii ama axadii sameysay. Isticmaal waqtiga hore.',
          en: 'Write three sentences about what you did last Saturday or Sunday. Use the past tense.',
        },
        prompts: [
          { prompt: 'Where did you go last weekend?', hint: 'I went to ... / I visited ...' },
          { prompt: 'What did you eat or cook?', hint: 'I ate ... / I cooked ... / My mother made ...' },
          { prompt: 'Who did you call or see?', hint: 'I called ... / I saw ... / I visited ...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay feylasha caadiga ah ee waqtiga hore ("-ed") iyo feylasha aan caadiga ahayn (went, ate, bought, saw, took, told, made). Waxaad sidoo kale baratay sida loo sameeyo su\'aalaha ("Did he go?") iyo diidmada ("He didn\'t go.") ee waqtiga hore. Waad fiican tahay!',
      en: 'Today you learned regular past tense verbs ("-ed") and irregular past tense verbs (went, ate, bought, saw, took, told, made). You also learned how to form past questions ("Did he go?") and negatives ("He didn\'t go."). Excellent work!',
    },
    nextLessonPreview: {
      so: 'Casharka xiga waxaan baranaa waqtiga mustaqbalka — sida loo hadlo waxyaabaha dhici doona, qorshayaasha, iyo ballanqaadyada. Deeqa waxay noo sheegi doontaa safarkeeda Hargeysa.',
      en: 'Next lesson we learn the future tense — how to talk about things that will happen, plans, and promises. Deeqa will tell us about her trip to Hargeisa.',
    },
  },

  // ─── Lesson 2: Future Tense in Depth ─────────────────────────────────────
  {
    level: 3, lessonNumber: 2,
    title: { so: 'Waqtiga Mustaqbalka', en: 'Future Tense in Depth' },
    goal: {
      so: 'Waxaad baranaysaa sida loo isticmaalo "will", "going to", iyo present continuous si aad u sheegtid qorshayaasha, saadaalaha, iyo ballanqaadyada mustaqbalka.',
      en: 'Learn how to use "will", "going to", and present continuous to talk about future plans, predictions, and promises.',
    },
    introduction: {
      so: 'Deeqa waxay ku nool tahay Ottawa, Kanada. Xagaaga sanadkan waxay qorsheysaa inay booqato Hargeysa — hooyadeed iyo dhiblaadeeda ayay arki doontaa. Sidoo kale waxay qorsheysaa xafladda Ciida ee bulshada Soomaaliyeed ee Ottawa. Maanta waxaan ku darsanaa sida loo hadlo mustaqbalka sida Deeqa.',
      en: 'Deeqa lives in Ottawa, Canada. This summer she is planning to visit Hargeisa — she will see her grandmother and cousins. She is also planning an Eid celebration with the Somali community in Ottawa. Today we learn how to talk about the future just like Deeqa.',
    },
    explanation: {
      so: '"Will" waxaad isticmaashaa saadaalaha ("It will rain tomorrow"), go\'doon-ka isla markiis ("I will help you"), iyo ballanqaadyada ("I will call you"). "Going to" waxaad isticmaashaa qorshayaasha la sameeyay ("I am going to visit my grandmother") iyo waxyaabaha muuqata inay dhici doonaan. Present continuous ee mustaqbalka waxaad isticmaashaa wakhtiga la xilsaaray ("I am flying to Hargeisa next Tuesday").',
      en: '"Will" is used for predictions ("It will rain tomorrow"), spontaneous decisions ("I will help you"), and promises ("I will call you"). "Going to" is used for pre-made plans ("I am going to visit my grandmother") and things that seem certain to happen. Present continuous is used for definite scheduled events ("I am flying to Hargeisa next Tuesday").',
    },
    vocabulary: [
      { en: 'will', so: 'doonaa', phonetic: 'WIL', pos: 'verb' },
      { en: 'going to', so: 'aadi doonaa', phonetic: 'GOH-ing too', pos: 'phrase' },
      { en: 'plan', so: 'qorshe', phonetic: 'PLAN', pos: 'noun' },
      { en: 'intend', so: 'ula jeedo', phonetic: 'in-TEND', pos: 'verb' },
      { en: 'predict', so: 'saadaal', phonetic: 'preh-DIKT', pos: 'verb' },
      { en: 'promise', so: 'ballanqaad', phonetic: 'PROM-iss', pos: 'noun' },
      { en: 'offer', so: 'u soo bandhig', phonetic: 'OF-er', pos: 'verb' },
      { en: 'definitely', so: 'hubaal', phonetic: 'DEF-in-it-lee', pos: 'adverb' },
      { en: 'probably', so: 'laga yaabee', phonetic: 'PROB-ab-lee', pos: 'adverb' },
      { en: 'soon', so: 'dhaqso', phonetic: 'SOON', pos: 'adverb' },
      { en: 'next week', so: 'todobaadka xiga', phonetic: 'NEKST WEEK', pos: 'phrase' },
      { en: 'next year', so: 'sanadka xiga', phonetic: 'NEKST YEER', pos: 'phrase' },
    ],
    sentences: [
      { en: 'Deeqa is going to visit her grandmother in Hargeisa this summer.', so: 'Deeqa waxay aadi doontaa inay booqato hooyadeed ee Hargeysa xagaagan.' },
      { en: 'She will probably fly from Ottawa to Djibouti first.', so: 'Laga yaabee waxay diyaarad ka furaysa Ottawa si ay u gaarsiiso Jabuuti marka hore.' },
      { en: 'The Somali community in Ottawa will celebrate Eid together.', so: 'Bulshada Soomaaliyeed ee Ottawa waxay xafadda u wada dabaaldegi doonaan Ciida.' },
      { en: 'Deeqa promises she will call her cousin Hodan every day.', so: 'Deeqa waxay ballanqaadaysaa inay maalin walba u wacdo ina-adeerkeeda Hodan.' },
      { en: 'I am flying to Hargeisa next Tuesday — I have my ticket.', so: 'Talaadadda xiga ayaan diyaarad u furayaa Hargeysa — tigidhkayga haysataa.' },
      { en: 'It will be warm in Hargeisa — she will need light clothes.', so: 'Hargeysa waa kulul doontaa — waxay u baahan doontaa dhar fudud.' },
      { en: 'She is going to bring xalwo and sambuus as gifts for the family.', so: 'Waxay keeni doontaa xalwo iyo sambuus hadiyad u ah qoyskeeda.' },
      { en: 'Next year, Hodan will come to Ottawa to visit Deeqa.', so: 'Sanadka xiga, Hodan waxay timaad Ottawa si ay u booqato Deeqa.' },
    ],
    grammarNotes: [
      {
        title: { so: '"Will" — Saadaalka, Go\'doonka, iyo Ballanqaadka', en: '"Will" — Predictions, Spontaneous Decisions, and Promises' },
        content: {
          so: '"Will + base verb" waxaad isticmaashaa: (1) Saadaalka: "It will rain tomorrow." (2) Go\'doon isla markiis ah: qof waa ku weydiistaa gargaar, adigu markiisba waxaad tidhi "I will help." (3) Ballanqaadka: "I will call you every week." Diidmada: "will not" ama "won\'t": "She won\'t miss Eid prayer."',
          en: 'Use "will + base verb" for: (1) Predictions: "It will rain tomorrow." (2) Spontaneous decisions: someone asks for help and you instantly say "I will help." (3) Promises: "I will call you every week." Negative: "will not" or "won\'t": "She won\'t miss Eid prayer."',
        },
        examples: [
          'It will be cold in Ottawa this winter. (prediction)',
          'I will carry your bags — don\'t worry. (spontaneous offer)',
          'I will send you money through xawaaladaha. (promise)',
          'She won\'t miss the Eid celebration. (negative)',
        ],
      },
      {
        title: { so: '"Going to" — Qorshayaasha la Sameeyay', en: '"Going to" — Pre-Made Plans and Intentions' },
        content: {
          so: '"Am/Is/Are + going to + base verb" waxaad isticmaashaa qorshayaasha aad horay u samaysay: "I am going to visit my grandmother." Farqiga "will" iyo "going to": "It will rain." (saadaal degdeg ah) vs "I am going to buy a ticket next month." (qorshe hore).',
          en: 'Use "am/is/are + going to + base verb" for plans already made: "I am going to visit my grandmother." Difference from "will": "It will rain." (immediate prediction) vs "I am going to buy a ticket next month." (pre-made plan).',
        },
        examples: [
          'Deeqa is going to fly to Hargeisa in July. (planned)',
          'We are going to cook canjeero for the Eid feast. (planned)',
          'He is going to study English every morning. (intention)',
          'They are going to open a community centre in Ottawa. (plan)',
        ],
      },
      {
        title: { so: 'Present Continuous ee Mustaqbalka', en: 'Present Continuous for Definite Future' },
        content: {
          so: 'Haddii waqti gaar ah la xilsaaray — tigidhku jiraa, buuggii la buukistay — waxaad isticmaashaa present continuous (am/is/are + -ing): "I am flying to Hargeisa next Tuesday." Tani waa ka xoog badan "going to" sababtoo ah waa mid la xilsaaray.',
          en: 'When a specific time is booked and arranged — ticket bought, reservation made — use present continuous (am/is/are + -ing): "I am flying to Hargeisa next Tuesday." This is stronger than "going to" because it is fully arranged.',
        },
        examples: [
          'I am flying to Hargeisa next Tuesday. (ticket booked)',
          'We are meeting at the community centre on Friday. (arranged)',
          'She is arriving in Djibouti at 6am. (scheduled)',
          'They are celebrating Eid at the mosque on Sunday. (planned event)',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meeshaas banaan "will", "going to", ama present continuous erayga saxda ah.',
          en: 'Fill in the blank with "will", "going to", or the present continuous form.',
        },
        items: [
          { sentence: 'Deeqa ___ visit her grandmother in Hargeisa this summer. (plan already made)', answer: 'is going to', options: ['will', 'is going to', 'goes', 'going'] },
          { sentence: 'It ___ probably rain in Ottawa tonight. (prediction)', answer: 'will', options: ['will', 'going to', 'is', 'does'] },
          { sentence: 'I ___ flying to Hargeisa next Tuesday. My ticket is ready. (arranged)', answer: 'am', options: ['am', 'will', 'going', 'is'] },
          { sentence: 'Don\'t worry — I ___ call you every week. (promise)', answer: 'will', options: ['will', 'am going', 'going to', 'shall'] },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Ku wadar ereyga Ingiriisiga macnaheeda Soomaaliga.',
          en: 'Match the English word or phrase with its Somali meaning.',
        },
        pairs: [
          { en: 'plan', so: 'qorshe' },
          { en: 'promise', so: 'ballanqaad' },
          { en: 'definitely', so: 'hubaal' },
          { en: 'probably', so: 'laga yaabee' },
          { en: 'next year', so: 'sanadka xiga' },
          { en: 'soon', so: 'dhaqso' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro qaabka saxda ah ee mustaqbalka.',
          en: 'Choose the correct future form.',
        },
        items: [
          {
            sentence: 'You are in a shop. The assistant drops something. You spontaneously say: "I ___ pick that up!"',
            options: ['am going to', 'will', 'am picking', 'pick'],
            correct: 1,
            explanation: '"Will" is used for spontaneous decisions made at the moment of speaking.',
          },
          {
            sentence: 'Deeqa already has her plane ticket. She says: "I ___ flying to Hargeisa next Tuesday."',
            options: ['will', 'going to be', 'am', 'shall be'],
            correct: 2,
            explanation: 'Present continuous (am + flying) is used when a future event is fully arranged.',
          },
          {
            sentence: 'Hodan intends to study medicine in Canada next year. She says: "I ___ study medicine in Canada."',
            options: ['will', 'am going to', 'going to', 'am'],
            correct: 1,
            explanation: '"Going to" is used for pre-made plans and intentions.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaaliga ah Ingiriisiga.',
          en: 'Translate these Somali sentences into English.',
        },
        items: [
          { source: 'Deeqa waxay aadi doontaa inay booqato hooyadeed ee Hargeysa xagaagan.', lang: 'so', answer: 'Deeqa is going to visit her grandmother in Hargeisa this summer.' },
          { source: 'Waxay ballanqaadaysaa inay maalin walba u wacdo ina-adeerkeeda Hodan.', lang: 'so', answer: 'She promises she will call her cousin Hodan every day.' },
          { source: 'Bulshada Soomaaliyeed ee Ottawa waxay wada dabaaldegi doonaan Ciida.', lang: 'so', answer: 'The Somali community in Ottawa will celebrate Eid together.' },
          { source: 'Talaadadda xiga ayaan diyaarad u furayaa Hargeysa — tigidhkayga haysataa.', lang: 'so', answer: 'I am flying to Hargeisa next Tuesday — I have my ticket.' },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor saddex jumla oo ku saabsan qorshayaashaaga mustaqbalka — toddobaadka xiga, xagaaga, ama sanadka xiga. Isticmaal "will", "going to", ama present continuous.',
          en: 'Write three sentences about your future plans — next week, this summer, or next year. Use "will", "going to", or present continuous.',
        },
        prompts: [
          { prompt: 'What is one thing you are definitely going to do next week?', hint: 'I am going to ... / I am ... -ing next ...' },
          { prompt: 'What do you promise to do for your family or friends?', hint: 'I will ... / I won\'t ...' },
          { prompt: 'What do you predict will happen in your life this year?', hint: 'I will probably ... / I think I will ...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay saddex qaab oo mustaqbalka ah: "will" (saadaalka, go\'doonka degdegga ah, ballanqaadyada), "going to" (qorshayaasha la sameeyay, hadafyada), iyo present continuous (waqtiyada la xilsaaray). Waad fiican tahay!',
      en: 'Today you learned three ways to talk about the future: "will" (predictions, spontaneous decisions, promises), "going to" (pre-made plans, intentions), and present continuous (scheduled events). Great work!',
    },
    nextLessonPreview: {
      so: 'Casharka xiga waxaan baranaa sida loo sameeyo su\'aalaha kala duwan — WH su\'aalaha, su\'aalaha haa/maya, iyo su\'aalaha dambiga. Mukhtar oo da Jarmaliya ku soo dagay ayaa noo tusaali doona.',
      en: 'Next lesson we learn how to form different types of questions — WH questions, yes/no questions, and question tags. Mukhtar who just arrived in Melbourne will show us how.',
    },
  },

  // ─── Lesson 3: Asking Questions in Depth ─────────────────────────────────
  {
    level: 3, lessonNumber: 3,
    title: { so: 'Su\'aalaha Xooggan', en: 'Asking Questions in Depth' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sameeyo su\'aalaha WH, su\'aalaha haa/maya, iyo su\'aalaha dambiga si aad u barato xaalado kala duwan oo nolosha ah.',
      en: 'Learn how to form WH questions, yes/no questions, and question tags for different real-life situations.',
    },
    introduction: {
      so: 'Mukhtar wuxuu ka yimid Jabuuti oo ka soo degay Melbourne, Australia. Meel kastoo uu aado waa su\'aalo is weydiinaya — garoonka diyaaradaha, xarunta bulshada Soomaalida, dukaannada, iyo qoysaska Soomaalida ee uu la kulmay. Su\'aalaha waa furayaasha nolosha cusub. Maanta waxaan baranaa sida loo sameeyo su\'aalo fiican sida Mukhtar.',
      en: 'Mukhtar arrived in Melbourne, Australia from Djibouti. Everywhere he goes he needs to ask questions — at the airport, Somali community centre, shops, and with Somali families he meets. Questions are the keys to a new life. Today we learn how to ask great questions just like Mukhtar.',
    },
    explanation: {
      so: 'Su\'aalaha Ingiriisiga waxaa jira saddex nooc: (1) Su\'aalaha WH — waxay ku bilowdaan ereyga su\'aasha (what, who, where, when, why, how, how much, how many, how long, how often). (2) Su\'aalaha haa/maya — waxay ku bilowdaan "do/does/did/will/is/are": "Is this the right bus?" (3) Su\'aalaha dambiga — waxay ku dhammaadaan "isn\'t it?", "didn\'t you?": "It\'s cold, isn\'t it?"',
      en: 'English questions have three types: (1) WH questions — begin with a question word (what, who, where, when, why, how, how much, how many, how long, how often). (2) Yes/No questions — begin with do/does/did/will/is/are: "Is this the right bus?" (3) Question tags — end with "isn\'t it?", "didn\'t you?": "It\'s cold, isn\'t it?"',
    },
    vocabulary: [
      { en: 'what', so: 'maxay', phonetic: 'WUT', pos: 'question' },
      { en: 'who', so: 'cidda', phonetic: 'HOO', pos: 'question' },
      { en: 'where', so: 'xagee', phonetic: 'WAIR', pos: 'question' },
      { en: 'when', so: 'goorma', phonetic: 'WEN', pos: 'question' },
      { en: 'why', so: 'maxaa u', phonetic: 'WY', pos: 'question' },
      { en: 'how', so: 'sidee', phonetic: 'HOW', pos: 'question' },
      { en: 'how much', so: 'meeqa', phonetic: 'HOW much', pos: 'question' },
      { en: 'how many', so: 'imisa', phonetic: 'HOW MEN-ee', pos: 'question' },
      { en: 'how long', so: 'mudada', phonetic: 'HOW LONG', pos: 'question' },
      { en: 'how often', so: 'inta jeer', phonetic: 'HOW OF-en', pos: 'question' },
      { en: 'question tag', so: 'su\'aal dambisa', phonetic: 'KWES-chun TAG', pos: 'phrase' },
      { en: 'auxiliary verb', so: 'caawin ficil', phonetic: 'awg-ZIL-yah-ree VERB', pos: 'noun' },
    ],
    sentences: [
      { en: 'Excuse me, where is the Somali community centre?', so: 'Raalli noqo, xarunta bulshada Soomaalida xageey tahay?' },
      { en: 'How long does it take to get to the city centre by bus?', so: 'Mudada baaska ayay qaadanaysaa in la gaaro xarunta magaalada?' },
      { en: 'How much does a weekly bus pass cost?', so: 'Meeqa ayuu kharashka doonaa kaardhka baaska toddobaadliga ah?' },
      { en: 'Who is the imam at the local mosque?', so: 'Cidda ah imaamka masaajidka xaafadda?' },
      { en: 'When does the community centre open on Fridays?', so: 'Goorma ayaa xarunta bulshadu furaysaa Jimcaha?' },
      { en: 'Why did you choose Melbourne, didn\'t you say Toronto before?', so: 'Maxaad u doortay Melbourne, miyaanad Toronto sheegin ka hor?' },
      { en: 'How often do you send money home through xawaaladaha?', so: 'Inta jeer ayaad lacag guriga ugu dirtaa xawaaladaha?' },
      { en: 'The tea here is good, isn\'t it?', so: 'Shaahu halkan waa wanaagsan yahay, miyaan sax ahayn?' },
    ],
    grammarNotes: [
      {
        title: { so: 'Su\'aalaha WH — Erayada Su\'aasha', en: 'WH Questions — Question Words' },
        content: {
          so: 'Su\'aalaha WH waxay ku bilowdaan ereyga su\'aasha ka dibna caawin ficil: "Where is the bus stop?" "What did you buy?" "How long does it take?" Xaaladaha gaar ah: "How much" (wax la tiriyaa lacag ama xajmi), "How many" (wax la tiriyaa tiro), "How long" (muddada), "How often" (inta jeer).',
          en: 'WH questions start with the question word then an auxiliary verb: "Where is the bus stop?" "What did you buy?" "How long does it take?" Special cases: "How much" (uncountable amounts), "How many" (countable numbers), "How long" (duration), "How often" (frequency).',
        },
        examples: [
          'Where is the nearest mosque? (location)',
          'What time does the community centre close? (time)',
          'How many people came to the Eid celebration? (countable)',
          'How often do you call your family in Garoowe? (frequency)',
        ],
      },
      {
        title: { so: 'Su\'aalaha Haa/Maya — Do/Does/Did/Will/Is/Are', en: 'Yes/No Questions — Auxiliary Verbs' },
        content: {
          so: 'Su\'aalaha haa/maya waxay ku bilowdaan caawin ficil. Waqtiga hadda: "Do you speak Somali?" / "Does he live here?" Waqtiga hore: "Did Mukhtar arrive yesterday?" Mustaqbalka: "Will they open a new centre?" To be: "Is this the right bus?" "Are you from Djibouti?"',
          en: 'Yes/No questions begin with an auxiliary verb. Present: "Do you speak Somali?" / "Does he live here?" Past: "Did Mukhtar arrive yesterday?" Future: "Will they open a new centre?" To be: "Is this the right bus?" "Are you from Djibouti?"',
        },
        examples: [
          'Do you know the Somali community centre? — Yes, I do.',
          'Does this bus go to the city centre? — No, it doesn\'t.',
          'Did Mukhtar come from Djibouti? — Yes, he did.',
          'Will there be halal food at the event? — I hope so.',
        ],
      },
      {
        title: { so: 'Su\'aalaha Dambiga — Ku dar Dambiga', en: 'Question Tags — Adding a Tag at the End' },
        content: {
          so: 'Su\'aalaha dambiga waxaad ku dartaa dambiga jumla si aad u xaqiijiso ama raadiso xaqiiqo. Haddii jumladda tahay togan, dambiga waa diidmo: "It\'s cold, isn\'t it?" Haddii jumladda tahay diidmo, dambiga waa togan: "She didn\'t come, did she?" Caawin ficilka dambiga waa isku mid.',
          en: 'Question tags are added at the end of a sentence to confirm or check something. If the sentence is positive, the tag is negative: "It\'s cold, isn\'t it?" If the sentence is negative, the tag is positive: "She didn\'t come, did she?" The auxiliary verb in the tag matches the main verb.',
        },
        examples: [
          'It\'s warm in Melbourne, isn\'t it?',
          'You\'re from Djibouti, aren\'t you?',
          'She didn\'t arrive yet, did she?',
          'They will open the community centre soon, won\'t they?',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meeshaas banaan erayga su\'aasha saxda ah.',
          en: 'Fill in the blank with the correct question word.',
        },
        items: [
          { sentence: '___ is the nearest halal butcher in Melbourne?', answer: 'Where', options: ['Where', 'When', 'Why', 'How'] },
          { sentence: '___ does the community centre open on Saturdays?', answer: 'When', options: ['When', 'Where', 'Who', 'What'] },
          { sentence: '___ much does this cost?', answer: 'How', options: ['How', 'What', 'Which', 'Why'] },
          { sentence: '___ often do you send money home through xawaaladaha?', answer: 'How', options: ['How', 'When', 'What', 'Where'] },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Ku wadar ereyga su\'aasha Ingiriisiga macnaheeda Soomaaliga.',
          en: 'Match the English question word with its Somali meaning.',
        },
        pairs: [
          { en: 'where', so: 'xagee' },
          { en: 'when', so: 'goorma' },
          { en: 'who', so: 'cidda' },
          { en: 'why', so: 'maxaa u' },
          { en: 'how many', so: 'imisa' },
          { en: 'how long', so: 'mudada' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro su\'aal dambiga saxda ah.',
          en: 'Choose the correct question tag.',
        },
        items: [
          {
            sentence: 'It\'s cold in Melbourne today, ___?',
            options: ['is it', 'isn\'t it', 'wasn\'t it', 'doesn\'t it'],
            correct: 1,
            explanation: 'Positive sentence (It\'s) → negative tag (isn\'t it).',
          },
          {
            sentence: 'Mukhtar arrived from Djibouti yesterday, ___?',
            options: ['didn\'t he', 'did he', 'wasn\'t he', 'isn\'t he'],
            correct: 0,
            explanation: 'Positive past sentence (arrived) → negative past tag (didn\'t he).',
          },
          {
            sentence: 'She didn\'t call the community centre, ___?',
            options: ['didn\'t she', 'did she', 'does she', 'has she'],
            correct: 1,
            explanation: 'Negative sentence (didn\'t) → positive tag (did she).',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum su\'aalahan Soomaaliga ah Ingiriisiga.',
          en: 'Translate these Somali questions into English.',
        },
        items: [
          { source: 'Xarunta bulshada Soomaalida xageey tahay?', lang: 'so', answer: 'Where is the Somali community centre?' },
          { source: 'Goorma ayaa xaruntu furaysaa Jimcaha?', lang: 'so', answer: 'When does the community centre open on Fridays?' },
          { source: 'Inta jeer ayaad lacag guriga ugu dirtaa xawaaladaha?', lang: 'so', answer: 'How often do you send money home through xawaaladaha?' },
          { source: 'Shaahu halkan waa wanaagsan yahay, miyaan sax ahayn?', lang: 'so', answer: 'The tea here is good, isn\'t it?' },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor saddex su\'aalood oo aad xarunta bulshada Soomaalida ama dukaanka uga weydiisan lahayd marka aad magaalo cusub ku soo dhaadho.',
          en: 'Write three questions you would ask at a Somali community centre or shop when arriving in a new city.',
        },
        prompts: [
          { prompt: 'Ask where something is.', hint: 'Where is ... / Where can I find ...' },
          { prompt: 'Ask when something happens.', hint: 'When does ... open/start/close?' },
          { prompt: 'Ask how much something costs or how long something takes.', hint: 'How much is ... / How long does it take to ...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay saddex nooc oo su\'aaleed: su\'aalaha WH (what, who, where, when, why, how, how much, how many, how long, how often), su\'aalaha haa/maya (Do/Does/Did/Will/Is/Are), iyo su\'aalaha dambiga (isn\'t it?, didn\'t she?). Mukhtar wuu mahadsanayaa!',
      en: 'Today you learned three types of questions: WH questions (what, who, where, when, why, how, how much, how many, how long, how often), yes/no questions (Do/Does/Did/Will/Is/Are), and question tags (isn\'t it?, didn\'t she?). Mukhtar is grateful!',
    },
    nextLessonPreview: {
      so: 'Casharka xiga waxaan baranaa jumlada diidmada — sida loo sameeyo don\'t, doesn\'t, didn\'t, won\'t, can\'t, iyo kuwa kale. Caasha oo London ku nool ayaa noo tusaali doonta.',
      en: 'Next lesson we learn negative sentences — how to form don\'t, doesn\'t, didn\'t, won\'t, can\'t, and more. Caasha who lives in London will show us how.',
    },
  },

  // ─── Lesson 4: Negative Sentences ────────────────────────────────────────
  {
    level: 3, lessonNumber: 4,
    title: { so: 'Jumlada Diidmada', en: 'Negative Sentences' },
    goal: {
      so: 'Waxaad baranaysaa sida loo sameeyo diidmada waqtiyada kala duwan — hadda, hore, iyo mustaqbalka — oo ay ku jiraan caawin ficilka moodeelka ah.',
      en: 'Learn how to form negatives in different tenses — present, past, and future — including modal negatives.',
    },
    introduction: {
      so: 'Caasha waxay ku nool tahay London, Ingiriiska. Waxay sharxaysaa nolosheedda iyo xaaladda bulshada Soomaaliyeed ee London — waxa ay samaynayaan iyo waxa aanay samayn. Waxay caddeynaysaa caqiideheeda iyo dhaqankeeda si xushmad leh. Maanta waxaan ku baranaynaa sida loo isticmaalo jumlada diidmada si fiican sida Caasha.',
      en: 'Caasha lives in London, England. She is explaining her lifestyle and her Somali community — what they do and what they don\'t do. She is sharing her values and culture with respect. Today we learn how to use negative sentences clearly just like Caasha.',
    },
    explanation: {
      so: 'Waqtiga hadda: "don\'t" (I/you/we/they) ama "doesn\'t" (he/she/it): "I don\'t eat pork." "She doesn\'t drink alcohol." Waqtiga hore: "didn\'t + base verb": "She didn\'t go out last night." KHALAD: "She didn\'t went." Mustaqbalka: "won\'t" ama "am not going to": "She won\'t miss Eid prayer." Moodeelka: "can\'t, shouldn\'t, wouldn\'t, mustn\'t": "We mustn\'t eat haram food."',
      en: 'Present tense: "don\'t" (I/you/we/they) or "doesn\'t" (he/she/it): "I don\'t eat pork." "She doesn\'t drink alcohol." Past tense: "didn\'t + base verb": "She didn\'t go out last night." WRONG: "She didn\'t went." Future: "won\'t" or "am not going to": "She won\'t miss Eid prayer." Modals: "can\'t, shouldn\'t, wouldn\'t, mustn\'t": "We mustn\'t eat haram food."',
    },
    vocabulary: [
      { en: 'don\'t', so: 'ma (waqti hadda, aniga/adiga/annaga)', phonetic: 'DOHNT', pos: 'verb' },
      { en: 'doesn\'t', so: 'ma (waqti hadda, isaga/iyada)', phonetic: 'DUZ-ent', pos: 'verb' },
      { en: 'didn\'t', so: 'ma (waqti hore)', phonetic: 'DID-ent', pos: 'verb' },
      { en: 'won\'t', so: 'dooni maysid', phonetic: 'WOHNT', pos: 'verb' },
      { en: 'can\'t', so: 'kari mayso', phonetic: 'KANT', pos: 'verb' },
      { en: 'shouldn\'t', so: 'ma aha in aad', phonetic: 'SHOOD-ent', pos: 'verb' },
      { en: 'mustn\'t', so: 'laguma ogola', phonetic: 'MUS-ent', pos: 'verb' },
      { en: 'never', so: 'abadan', phonetic: 'NEV-er', pos: 'adverb' },
      { en: 'hardly ever', so: 'nadir', phonetic: 'HARD-lee EV-er', pos: 'adverb' },
      { en: 'not at all', so: 'haa beentii', phonetic: 'NOT at AWL', pos: 'phrase' },
      { en: 'rarely', so: 'nadir aad', phonetic: 'RAIR-lee', pos: 'adverb' },
      { en: 'neither', so: 'labadaba ma', phonetic: 'NEE-ther', pos: 'conjunction' },
    ],
    sentences: [
      { en: 'Caasha doesn\'t eat pork — it is not allowed in her faith.', so: 'Caasha ma cuneyso hilib doofaar — diinteeda kuma ogola.' },
      { en: 'She doesn\'t drink alcohol and she never has.', so: 'Khamri ma cabto oo abadaan cabban.' },
      { en: 'She didn\'t go out last night — she stayed home with her children.', so: 'Shaley habeen kuma bixin — guriga ayay ku joogtay carruurteeda.' },
      { en: 'She won\'t miss the Eid prayer at the mosque in East London.', so: 'Salaadda Ciida masaajidka Bariga London kama maarmi doonto.' },
      { en: 'She can\'t drive yet — she is taking lessons on weekends.', so: 'Weli kari mayso inay wajato — casharradu waxay noqdaan dhamaadka usbuuca.' },
      { en: 'The community shouldn\'t forget their language and traditions.', so: 'Bulshadu ma aha inay illoobaan luuqadooda iyo dhaqankooda.' },
      { en: 'Caasha\'s children don\'t eat at fast food restaurants — they prefer their mother\'s canjeero and suqaar.', so: 'Carruurta Caasha kuma cunaan maqaayadaha cuntada degdegga ah — waxay jeclaan karaan canjeero iyo suqaar hooyadood.' },
      { en: 'She hardly ever misses Friday prayers — it is the most important day of her week.', so: 'Nadir ayay ka maarmataa salaadda Jimcaha — waa maalinta ugu muhiimsan usbuucyadeeda.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Diidmada Waqtiga Hadda: don\'t / doesn\'t', en: 'Present Negative: don\'t / doesn\'t' },
        content: {
          so: 'Waqtiga hadda: isticmaal "don\'t" marka la hadlayo I, you, we, they. Isticmaal "doesn\'t" marka la hadlayo he, she, it. Ka dib "don\'t/doesn\'t" isticmaal saldhiga feylaška (base verb): "She doesn\'t eat pork." — KHALAD: "She doesn\'t eats pork." SAX: "She doesn\'t eat pork."',
          en: 'Present tense: use "don\'t" with I, you, we, they. Use "doesn\'t" with he, she, it. After "don\'t/doesn\'t" use the base verb: "She doesn\'t eat pork." — WRONG: "She doesn\'t eats pork." CORRECT: "She doesn\'t eat pork."',
        },
        examples: [
          'I don\'t eat pork. (I → don\'t)',
          'She doesn\'t drink alcohol. (she → doesn\'t)',
          'They don\'t miss Eid prayers. (they → don\'t)',
          'He doesn\'t go out at night. (he → doesn\'t)',
        ],
      },
      {
        title: { so: 'Diidmada Waqtiga Hore: didn\'t + base verb', en: 'Past Negative: didn\'t + base verb' },
        content: {
          so: '"Didn\'t + saldhiga feylaška" — xaaladda ugu muhiimsan: "didn\'t" waxay qaadataa saldhiga feylaška, MAHA qaabka hore. KHALAD: "She didn\'t went." SAX: "She didn\'t go." KHALAD: "He didn\'t ate." SAX: "He didn\'t eat." Feylaška waqtiga hore waa ku jiraa "didn\'t" — ma baahna kala bixinta labadoodaba.',
          en: '"Didn\'t + base verb" — the most important rule: "didn\'t" already carries the past meaning, so the main verb goes back to base form. WRONG: "She didn\'t went." CORRECT: "She didn\'t go." WRONG: "He didn\'t ate." CORRECT: "He didn\'t eat." The past is inside "didn\'t" — never put it in both.',
        },
        examples: [
          'She didn\'t go out last night. (NOT didn\'t went)',
          'He didn\'t eat the food. (NOT didn\'t ate)',
          'They didn\'t come to the community meeting. (NOT didn\'t came)',
          'Caasha didn\'t miss Eid prayer. (NOT didn\'t missed)',
        ],
      },
      {
        title: { so: 'Diidmada Moodeelka: can\'t, shouldn\'t, won\'t, mustn\'t', en: 'Modal Negatives: can\'t, shouldn\'t, won\'t, mustn\'t' },
        content: {
          so: 'Feylasha moodeelka diidmadooda: can → can\'t (awood la\'aan), should → shouldn\'t (laguma talinayo), will → won\'t (doonin), must → mustn\'t (mamnuuc). Dhammaankooda ka dib isticmaal saldhiga feylaška: "She can\'t drive yet." "We mustn\'t eat haram food." "You shouldn\'t forget your language."',
          en: 'Modal verb negatives: can → can\'t (inability), should → shouldn\'t (not advised), will → won\'t (refusal/future negative), must → mustn\'t (prohibition). All are followed by the base verb: "She can\'t drive yet." "We mustn\'t eat haram food." "You shouldn\'t forget your language."',
        },
        examples: [
          'She can\'t drive yet — she is still learning. (inability)',
          'You shouldn\'t skip Friday prayers. (not advised)',
          'I won\'t miss the Eid celebration. (refusal/promise)',
          'We mustn\'t eat food that is not halal. (prohibition)',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meeshaas banaan qaabka diidmada saxda ah.',
          en: 'Fill in the blank with the correct negative form.',
        },
        items: [
          { sentence: 'Caasha ___ eat pork — it is not halal.', answer: 'doesn\'t', options: ['don\'t', 'doesn\'t', 'didn\'t', 'won\'t'] },
          { sentence: 'She ___ go out last night — she stayed with her children.', answer: 'didn\'t', options: ['don\'t', 'doesn\'t', 'didn\'t', 'won\'t'] },
          { sentence: 'She ___ miss the Eid prayer — she never does.', answer: 'won\'t', options: ['don\'t', 'doesn\'t', 'didn\'t', 'won\'t'] },
          { sentence: 'She ___ drive yet — she is taking lessons.', answer: 'can\'t', options: ['mustn\'t', 'shouldn\'t', 'can\'t', 'wouldn\'t'] },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Ku wadar ereyga diidmada Ingiriisiga macnaheeda Soomaaliga.',
          en: 'Match the English negative word with its Somali meaning.',
        },
        pairs: [
          { en: 'can\'t', so: 'kari mayso' },
          { en: 'won\'t', so: 'dooni maysid' },
          { en: 'mustn\'t', so: 'laguma ogola' },
          { en: 'never', so: 'abadan' },
          { en: 'rarely', so: 'nadir aad' },
          { en: 'neither', so: 'labadaba ma' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro qaabka diidmada saxda ah.',
          en: 'Choose the correct negative form.',
        },
        items: [
          {
            sentence: 'She ___ come to the mosque last Friday — she was sick.',
            options: ['doesn\'t', 'didn\'t', 'won\'t', 'can\'t'],
            correct: 1,
            explanation: 'Past negative uses "didn\'t" + base verb for a specific event that already happened.',
          },
          {
            sentence: 'CORRECT sentence — which one is right?',
            options: ['She didn\'t went to the market.', 'She didn\'t go to the market.', 'She didn\'t goes to the market.', 'She didn\'t gone to the market.'],
            correct: 1,
            explanation: 'After "didn\'t" always use the base verb: didn\'t go. Never use the past form after didn\'t.',
          },
          {
            sentence: 'Children ___ play outside at night — it is not safe.',
            options: ['don\'t', 'mustn\'t', 'didn\'t', 'won\'t'],
            correct: 1,
            explanation: '"Mustn\'t" expresses prohibition — something that is not allowed.',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaaliga ah Ingiriisiga.',
          en: 'Translate these Somali sentences into English.',
        },
        items: [
          { source: 'Caasha ma cuneyso hilib doofaar — diinteeda kuma ogola.', lang: 'so', answer: 'Caasha doesn\'t eat pork — it is not allowed in her faith.' },
          { source: 'Shaley habeen kuma bixin — guriga ayay ku joogtay carruurteeda.', lang: 'so', answer: 'She didn\'t go out last night — she stayed home with her children.' },
          { source: 'Weli kari mayso inay wajato — casharradu waxay noqdaan dhamaadka usbuuca.', lang: 'so', answer: 'She can\'t drive yet — she is taking lessons on weekends.' },
          { source: 'Bulshadu ma aha inay illoobaan luuqadooda iyo dhaqankooda.', lang: 'so', answer: 'The community shouldn\'t forget their language and traditions.' },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor saddex jumla oo ku saabsan waxa aanad samayneynin ama waxa aanad jeclaneynin. Isticmaal diidmada waqtiyada kala duwan.',
          en: 'Write three sentences about things you don\'t do or don\'t like. Use different negative tenses.',
        },
        prompts: [
          { prompt: 'Something you never eat or drink (present negative).', hint: 'I don\'t eat ... / I never drink ...' },
          { prompt: 'Something you didn\'t do yesterday (past negative).', hint: 'I didn\'t ... yesterday / Last night I didn\'t ...' },
          { prompt: 'Something you won\'t do or can\'t do yet (future/modal negative).', hint: 'I won\'t ... / I can\'t ... yet' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay noocyada diidmada: hadda (don\'t/doesn\'t), hore (didn\'t + base verb), mustaqbalka (won\'t/am not going to), iyo moodeelka (can\'t, shouldn\'t, mustn\'t). Xaaladda ugu muhiimsan: "didn\'t" waxay qaadataa saldhiga feylaška — "didn\'t go", MAHA "didn\'t went". Waad fiican tahay Caasha!',
      en: 'Today you learned negative forms: present (don\'t/doesn\'t), past (didn\'t + base verb), future (won\'t/am not going to), and modals (can\'t, shouldn\'t, mustn\'t). The most important rule: "didn\'t" takes the base verb — "didn\'t go", NOT "didn\'t went". Great work!',
    },
    nextLessonPreview: {
      so: 'Casharka xiga waxaan baranaa sifooyinka (adjectives) iyo xaaladaha (adverbs) — sida loo tilmaamo wax si qoto dheer. Axmed ayaa noo sheegi doona farqiga u dhexeeya suuqa Garoowe iyo suuqa Bariga London.',
      en: 'Next lesson we learn adjectives and adverbs — how to describe things in detail. Axmed will tell us the difference between the market in Garoowe and the market in East London.',
    },
  },

  // ─── Lesson 5: Adjectives and Adverbs ────────────────────────────────────
  {
    level: 3, lessonNumber: 5,
    title: { so: 'Sifooyinka iyo Xaaladaha', en: 'Adjectives and Adverbs' },
    goal: {
      so: 'Waxaad baranaysaa sida loo isticmaalo sifooyinka (adjectives) iyo xaaladaha (adverbs) si aad u tilmaanto waxyaabaha si qoto dheer.',
      en: 'Learn how to use adjectives and adverbs to describe things in detail and with precision.',
    },
    introduction: {
      so: 'Axmed wuxuu ku nool yahay London. Dhawaan wuxuu booqday Garoowe, halkaas oo qoyskagiisa ku nool yahay. Hadda wuxuu u sheegayaa saxiibkiis Nafisa, oo ku nool Seattle, kala duwanaanshaha u dhexeeya suuqa Garoowe iyo suuqa Bariga London. Wuxuu isticmaalayaa sifooyinka iyo xaaladaha si uu u muujin karo muuqaalka labadaba. Maanta waxaan ku baranaynaa qaababkaan.',
      en: 'Axmed lives in London. He recently visited Garoowe where his family lives. Now he is telling his friend Nafisa, who lives in Seattle, about the differences between the market in Garoowe and the market in East London. He uses adjectives and adverbs to paint a picture of both. Today we learn these tools.',
    },
    explanation: {
      so: 'Sifooyinka (adjectives) waxay tilmaamaan magacyada (nouns). Waxay yimaadaan ka horta magaca ("a busy market") ama ka dib "to be" ("The market is busy"). Xaaladaha (adverbs) waxay tilmaamaan feylasha — intooda badan waxaa ku dartaa "-ly": quickly, slowly, carefully, loudly, beautifully. Xaaladaha xooggeeyaha: very, quite, really, extremely, too, absolutely. Xaaladaha aan caadiga ahayn: well (ma aha "goodly"), hard (ma aha "hardly" — "hardly" macnaheedu waa "nadir"), fast (ma aha "fastly").',
      en: 'Adjectives describe nouns. They come before the noun ("a busy market") or after "to be" ("The market is busy"). Adverbs describe verbs — most form by adding "-ly": quickly, slowly, carefully, loudly, beautifully. Intensifier adverbs: very, quite, really, extremely, too, absolutely. Irregular adverbs: well (NOT "goodly"), hard (NOT "hardly" — "hardly" means "almost never"), fast (NOT "fastly").',
    },
    vocabulary: [
      { en: 'busy', so: 'mashquul', phonetic: 'BIZ-ee', pos: 'adjective' },
      { en: 'quiet', so: 'xidid', phonetic: 'KWAI-et', pos: 'adjective' },
      { en: 'crowded', so: 'buuxa', phonetic: 'KROW-did', pos: 'adjective' },
      { en: 'colourful', so: 'midabyo badan', phonetic: 'KUL-er-ful', pos: 'adjective' },
      { en: 'delicious', so: 'macaan', phonetic: 'deh-LISH-us', pos: 'adjective' },
      { en: 'traditional', so: 'dhaqameed', phonetic: 'truh-DISH-un-ul', pos: 'adjective' },
      { en: 'quickly', so: 'si dhakhso ah', phonetic: 'KWIK-lee', pos: 'adverb' },
      { en: 'slowly', so: 'si tartiib ah', phonetic: 'SLOH-lee', pos: 'adverb' },
      { en: 'carefully', so: 'si taxaddar ah', phonetic: 'KAIR-ful-ee', pos: 'adverb' },
      { en: 'loudly', so: 'cod weyn', phonetic: 'LOWD-lee', pos: 'adverb' },
      { en: 'beautifully', so: 'si qurux badan', phonetic: 'BYOO-ti-ful-ee', pos: 'adverb' },
      { en: 'really', so: 'xaqiiqadii', phonetic: 'REE-al-ee', pos: 'adverb' },
    ],
    sentences: [
      { en: 'The market in Garoowe is colourful, traditional, and full of life.', so: 'Suuqa Garoowe waa midabyo badan, dhaqameed, oo nolol buuxda.' },
      { en: 'Axmed walked slowly through the market, remembering his childhood.', so: 'Axmed si tartiib ah ayuu uga socdaa suuqa, xusuusanaya carruurnimadiisii.' },
      { en: 'The sambuus seller spoke loudly and laughed really easily.', so: 'Iibiyaha sambuuska cod weyn ayuu ku hadlay oo si fudud ayuu u qoslay.' },
      { en: 'The East London market is extremely busy and quite crowded on Saturdays.', so: 'Suuqa Bariga London Sabtida waa aad uga mashquul badan oo aad uga buuxa badan.' },
      { en: 'The canjeero in Garoowe was absolutely delicious — Nafisa should taste it one day.', so: 'Canjeerta Garoowe waxay ahayd macaan si aad u daran — Nafisa maalinkun ayay dhadhammin lahayd.' },
      { en: 'He drove carefully through the busy streets of Garoowe.', so: 'Wuxuu si taxaddar ah uga dhaqaajiyay waddooyinka mashquulka ah ee Garoowe.' },
      { en: 'Nafisa asked quickly: "Was the xalwo as good as you remembered?"', so: 'Nafisa si degdeg ah ayay weydiisay: "Xalwadu ma ahayd wanaagsan sida aad xifdiday?"' },
      { en: 'Axmed spoke beautifully about the markets — Nafisa felt she was already there.', so: 'Axmed si qurux badan ayuu u hadlay suuqyada — Nafisa waxay dareentay inay halkaas hortooda taal.' },
    ],
    grammarNotes: [
      {
        title: { so: 'Sifooyinka: Goobta Jumlada', en: 'Adjectives: Position in the Sentence' },
        content: {
          so: 'Sifooyinka (adjectives) waxay yimaadaan laba goob: (1) Ka hor magaca: "a busy market", "a colourful dress", "a delicious meal". (2) Ka dib "to be": "The market is busy." "The canjeero was delicious." "The streets are crowded." KHALAD: Ma waxaad dhihi kartid "a busily market" — xaaladaha (adverbs) kuma timaaddo ka hor magacyada.',
          en: 'Adjectives appear in two positions: (1) Before the noun: "a busy market", "a colourful dress", "a delicious meal". (2) After "to be": "The market is busy." "The canjeero was delicious." "The streets are crowded." WRONG: You cannot say "a busily market" — adverbs do not go before nouns.',
        },
        examples: [
          'He visited a traditional market in Garoowe. (before noun)',
          'The market was crowded and colourful. (after to be)',
          'She cooked a delicious meal for the family. (before noun)',
          'The streets were quiet in the early morning. (after to be)',
        ],
      },
      {
        title: { so: 'Xaaladaha: Ku dar "-ly" Feylasha', en: 'Adverbs: Add "-ly" to Describe Verbs' },
        content: {
          so: 'Intooda badan xaaladaha waxaa sameeya sifada + "-ly": quick → quickly, slow → slowly, careful → carefully, loud → loudly, beautiful → beautifully, quiet → quietly. Xaaladaha aan caadiga ahayn ee aad xifdiyo: good → well (MAHA "goodly"), hard → hard (MAHA "hardly" — "hardly" = nadir), fast → fast (MAHA "fastly").',
          en: 'Most adverbs are formed by adding "-ly" to the adjective: quick → quickly, slow → slowly, careful → carefully, loud → loudly, beautiful → beautifully, quiet → quietly. Irregular adverbs to memorise: good → well (NOT "goodly"), hard → hard (NOT "hardly" — "hardly" means almost never), fast → fast (NOT "fastly").',
        },
        examples: [
          'He walked slowly through the market. (slow → slowly)',
          'She sang beautifully at the Eid celebration. (beautiful → beautifully)',
          'She speaks English well. (NOT "goodly")',
          'He works hard every day. (NOT "hardly" — that means almost never)',
        ],
      },
      {
        title: { so: 'Xooggeeyaha: very, quite, really, extremely, too, absolutely', en: 'Intensifiers: very, quite, really, extremely, too, absolutely' },
        content: {
          so: 'Xooggeeyaha waxay xoojiyaan sifooyinka iyo xaaladaha. Darajo: quite (wax yar) < very (waaxid) < really (aad u) < extremely (aad ugu badan) < absolutely (buuxda). "Too" waxay muujisaa in wax ka badan yahay: "The market was too crowded — I couldn\'t move." "Absolutely" waxaad isticmaashaa sifooyinka xoogga leh: "absolutely delicious", "absolutely beautiful."',
          en: 'Intensifiers strengthen adjectives and adverbs. Degree: quite (a little) < very (a lot) < really (a lot, informal) < extremely (very much) < absolutely (completely). "Too" means more than desired: "The market was too crowded — I couldn\'t move." "Absolutely" pairs with strong adjectives: "absolutely delicious", "absolutely beautiful."',
        },
        examples: [
          'The market in Garoowe was quite busy in the morning.',
          'The canjeero was absolutely delicious — the best I ever had.',
          'East London is extremely crowded on Saturdays.',
          'It was too hot in Garoowe — I had to rest inside.',
        ],
      },
    ],
    exercises: [
      {
        type: 'fill-blank',
        instruction: {
          so: 'Buuxi meeshaas banaan sifada ama xaalada saxda ah.',
          en: 'Fill in the blank with the correct adjective or adverb.',
        },
        items: [
          { sentence: 'Axmed walked ___ through the market, looking at everything carefully.', answer: 'slowly', options: ['slow', 'slowly', 'slowful', 'slower'] },
          { sentence: 'The sambuus from Garoowe was absolutely ___.', answer: 'delicious', options: ['deliciously', 'delicious', 'delight', 'delicate'] },
          { sentence: 'She speaks English very ___ now — she practises every day.', answer: 'well', options: ['good', 'goodly', 'well', 'best'] },
          { sentence: 'The streets in East London were extremely ___ on Saturday.', answer: 'crowded', options: ['crowd', 'crowded', 'crowdly', 'crowds'] },
        ],
      },
      {
        type: 'match',
        instruction: {
          so: 'Ku wadar ereyga Ingiriisiga macnaheeda Soomaaliga.',
          en: 'Match the English word with its Somali meaning.',
        },
        pairs: [
          { en: 'busy', so: 'mashquul' },
          { en: 'colourful', so: 'midabyo badan' },
          { en: 'traditional', so: 'dhaqameed' },
          { en: 'quickly', so: 'si dhakhso ah' },
          { en: 'carefully', so: 'si taxaddar ah' },
          { en: 'beautifully', so: 'si qurux badan' },
        ],
      },
      {
        type: 'choose',
        instruction: {
          so: 'Dooro erayga saxda ah — sifada ama xaalada.',
          en: 'Choose the correct word — adjective or adverb.',
        },
        items: [
          {
            sentence: 'Axmed drove ___ through the busy streets of Garoowe.',
            options: ['careful', 'carefully', 'more careful', 'care'],
            correct: 1,
            explanation: 'Adverbs describe verbs: "drove carefully" (not "drove careful").',
          },
          {
            sentence: 'The market in Garoowe is a ___ place — full of colour and noise.',
            options: ['lively', 'live', 'lived', 'livingly'],
            correct: 0,
            explanation: 'Adjectives describe nouns: "a lively place" (before the noun).',
          },
          {
            sentence: 'Nafisa said: "Axmed speaks ___ about Garoowe — I feel like I am there!"',
            options: ['beautiful', 'beautifully', 'beauty', 'beauteous'],
            correct: 1,
            explanation: 'Adverbs describe verbs: "speaks beautifully" (not "speaks beautiful").',
          },
        ],
      },
      {
        type: 'translate',
        instruction: {
          so: 'Turjum jumladan Soomaaliga ah Ingiriisiga.',
          en: 'Translate these Somali sentences into English.',
        },
        items: [
          { source: 'Suuqa Garoowe waa midabyo badan, dhaqameed, oo nolol buuxda.', lang: 'so', answer: 'The market in Garoowe is colourful, traditional, and full of life.' },
          { source: 'Axmed si tartiib ah ayuu uga socdaa suuqa, xusuusanaya carruurnimadiisii.', lang: 'so', answer: 'Axmed walked slowly through the market, remembering his childhood.' },
          { source: 'Canjeerta Garoowe waxay ahayd macaan si aad u daran.', lang: 'so', answer: 'The canjeero in Garoowe was absolutely delicious.' },
          { source: 'Suuqa Bariga London Sabtida waa aad uga mashquul badan oo aad uga buuxa badan.', lang: 'so', answer: 'The East London market is extremely busy and quite crowded on Saturdays.' },
        ],
      },
      {
        type: 'write',
        instruction: {
          so: 'Ku qor saddex jumla oo tilmaanaysa suuq, guri, ama meel aad jeceshahay. Isticmaal sifooyinka iyo xaaladaha.',
          en: 'Write three sentences describing a market, home, or place you love. Use adjectives and adverbs.',
        },
        prompts: [
          { prompt: 'Describe what the place looks like using adjectives.', hint: 'It is ... and ... / The market is very ... / It is an extremely ... place.' },
          { prompt: 'Describe how people move or speak there using adverbs.', hint: 'People talk ... / They walk ... / The sellers shout ...' },
          { prompt: 'Describe one food or thing using an intensifier (very, really, absolutely, extremely).', hint: 'The ... is absolutely ... / It is really ... / The food is extremely ...' },
        ],
      },
    ],
    summary: {
      so: 'Maanta waxaad baratay sifooyinka (adjectives) — oo yimaadda ka hor magaca ama ka dib "to be" — iyo xaaladaha (adverbs) — oo intooda badan lagu sameeyaa "-ly". Waxaad sidoo kale baratay xooggeeyaha (very, quite, really, extremely, absolutely, too) iyo xaaladaha aan caadiga ahayn (well, hard, fast). Waad fiican tahay!',
      en: 'Today you learned adjectives — which come before nouns or after "to be" — and adverbs — which mostly form by adding "-ly". You also learned intensifiers (very, quite, really, extremely, absolutely, too) and irregular adverbs (well, hard, fast). Excellent work!',
    },
    nextLessonPreview: {
      so: 'Casharka xiga waxaan baranaa isbarbardhigga (comparatives and superlatives) — sida loo isticmaalo "more... than", "-er... than", "the most", iyo "the -est". Faadumo iyo Cabdi ayaa noo tusaali doona.',
      en: 'Next lesson we learn comparatives and superlatives — how to use "more... than", "-er... than", "the most", and "the -est". Faadumo and Cabdi will show us how.',
    },
  },
]
