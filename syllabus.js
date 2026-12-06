window.SYLLABUS = (() => {
  const deutschModules = [
    {
      id: 'd1', level: 'A1', title: 'Greetings, Alphabet & Introductions',
      summary: 'Learn German pronunciation, basic greetings, and how to introduce yourself.',
      points: [
        'Hallo / Guten Morgen / Guten Tag / Tschüss',
        'Ich heiße... (My name is...) / Ich komme aus... (I come from...)',
        'Key sounds: "ei" sounds like "eye" (mein), "ie" sounds like "ee" (wie), "w" sounds like "v".'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+greetings+introductions',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'How do you say "My name is..." in German?', opts: ['Ich heiße...', 'Ich bin aus...', 'Wie geht es...'], ans: 'Ich heiße...' },
        { q: 'How is "ei" pronounced in "mein"?', opts: ['Like "ee"', 'Like "eye"', 'Like "ay"'], ans: 'Like "eye"' }
      ]
    },
    {
      id: 'd2', level: 'A1', title: 'Articles: der, die, das',
      summary: 'Every German noun has a gender. Always learn the article together with the noun.',
      points: [
        'der = masculine (der Tisch, der Mann, der Kaffee)',
        'die = feminine (die Frau, die Sprache, die Lampe) & ALL plurals (die Bücher)',
        'das = neuter (das Buch, das Haus, das Wasser)'
      ],
      yt: 'https://www.youtube.com/results?search_query=Easy+German+der+die+das+rules',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Which article is used for ALL plural nouns in German?', opts: ['der', 'die', 'das'], ans: 'die' },
        { q: 'Which article goes with "Buch" (book)?', opts: ['der', 'die', 'das'], ans: 'das' }
      ]
    },
    {
      id: 'd3', level: 'A1', title: 'Core Verbs: sein (to be) & haben (to have)',
      summary: 'Master the two most important irregular verbs in German.',
      points: [
        'sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind',
        'haben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben',
        'Example: Ich bin Student und ich habe ein Buch.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+sein+und+haben',
      web: 'https://www.vhs-lernportal.de/',
      quiz: [
        { q: 'Fill in: Du ___ sehr nett. (sein)', opts: ['bin', 'bist', 'ist'], ans: 'bist' },
        { q: 'Fill in: Er ___ keine Zeit. (haben)', opts: ['habe', 'hast', 'hat'], ans: 'hat' }
      ]
    },
    {
      id: 'd4', level: 'A1', title: 'Present Tense & Verb Position 2',
      summary: 'Conjugate regular verbs and keep the conjugated verb in position 2.',
      points: [
        'Endings (lernen): ich lerne, du lernst, er/sie lernt, wir lernen, ihr lernt, sie lernen',
        'Golden Rule: In normal statements, the conjugated verb is ALWAYS in Position 2.',
        'Example: Heute lerne ich Deutsch. (Today learn I German.)'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+regular+verbs+present+tense',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Where does the conjugated verb go in "Heute ___ ich Deutsch"?', opts: ['Position 1', 'Position 2', 'At the end'], ans: 'Position 2' },
        { q: 'Fill in: Wir ___ in Berlin. (wohnen)', opts: ['wohne', 'wohnt', 'wohnen'], ans: 'wohnen' }
      ]
    },
    {
      id: 'd5', level: 'A1', title: 'Numbers, Days & Telling Time',
      summary: 'Count 0–100, name days of the week, and ask/tell the time.',
      points: [
        '21 = einundzwanzig (literally "one-and-twenty")',
        'Wie spät ist es? — Es ist acht Uhr dreißig (8:30).',
        'Days use "am": am Montag, am Wochenende.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+numbers+and+time',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Which preposition is used with days of the week (___ Montag)?', opts: ['im', 'am', 'um'], ans: 'am' },
        { q: 'What number is "dreiundzwanzig"?', opts: ['32', '23', '13'], ans: '23' }
      ]
    },
    {
      id: 'd6', level: 'A1', title: 'The Accusative Case (Akkusativ)',
      summary: 'Used for the direct object of a sentence—only masculine articles change!',
      points: [
        'Masculine changes: der → den, ein → einen, kein → keinen',
        'Feminine (die), Neuter (das), Plural (die) stay the same.',
        'Example: Ich trinke den Kaffee. / Ich habe einen Bruder.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Easy+German+accusative+case+A1',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'In Accusative, "der Kaffee" becomes:', opts: ['dem Kaffee', 'den Kaffee', 'des Kaffee'], ans: 'den Kaffee' },
        { q: 'Fill in: Ich kaufe ___ Tisch. (der Tisch)', opts: ['ein', 'eine', 'einen'], ans: 'einen' }
      ]
    },
    {
      id: 'd7', level: 'A1', title: 'Modal Verbs (können, müssen, wollen)',
      summary: 'Express ability, necessity, and desire—push the second verb to the end.',
      points: [
        'Structure: Subject + Modal Verb (Pos 2) + ... + Infinitive (End)',
        'Ich kann gut Deutsch sprechen. (I can speak German well.)',
        'Ich muss heute lernen. (I must study today.)'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+modal+verbs',
      web: 'https://www.vhs-lernportal.de/',
      quiz: [
        { q: 'Where does the main verb go when using a modal verb?', opts: ['Position 2', 'Position 3', 'At the very end'], ans: 'At the very end' },
        { q: 'Fill in: Ich ___ heute arbeiten. (müssen)', opts: ['muss', 'müsst', 'müssen'], ans: 'muss' }
      ]
    },
    {
      id: 'd8', level: 'A1', title: 'Separable Verbs (Trennbare Verben)',
      summary: 'Verbs like aufstehen and einkaufen split in two in the present tense.',
      points: [
        'aufstehen (to get up) → Ich stehe um 7 Uhr auf.',
        'einkaufen (to shop) → Er kauft im Supermarkt ein.',
        'The prefix kicks to the very end of the sentence.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A1+separable+verbs',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Correct sentence with "aufstehen" (to get up):', opts: ['Ich aufstehe um 7.', 'Ich stehe um 7 auf.', 'Ich auf um 7 stehe.'], ans: 'Ich stehe um 7 auf.' },
        { q: 'In "Ich rufe dich an", what is the infinitive verb?', opts: ['anrufen', 'rufenan', 'aufrufen'], ans: 'anrufen' }
      ]
    },
    {
      id: 'd9', level: 'A2', title: 'Perfekt Past Tense (haben + ge-)',
      summary: 'How Germans talk about the past in everyday speech.',
      points: [
        'Formula: haben/sein (Pos 2) + ... + Partizip II (End)',
        'Regular: machen → gemacht | lernen → gelernt (Ich habe Deutsch gelernt.)',
        'Movement/change of state uses "sein": Ich bin nach Berlin gefahren.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Easy+German+Perfekt+past+tense+A2',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Which helper verb is used for "fahren" (to drive/go)?', opts: ['haben', 'sein', 'werden'], ans: 'sein' },
        { q: 'What is the Partizip II of "lernen"?', opts: ['gelernen', 'gelernt', 'lernte'], ans: 'gelernt' }
      ]
    },
    {
      id: 'd10', level: 'A2', title: 'The Dative Case (Dativ)',
      summary: 'Used for indirect objects ("to whom") and after mit, nach, bei, seit, von, zu.',
      points: [
        'der → dem | die → der | das → dem | plural die → den (+n on noun)',
        'Dative prepositions: aus, bei, mit, nach, seit, von, zu',
        'Example: Ich fahre mit dem Bus. / Ich helfe der Frau.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Easy+German+Dative+case+A2',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      quiz: [
        { q: 'Fill in: Ich fahre mit ___ Bus. (der Bus)', opts: ['den', 'dem', 'der'], ans: 'dem' },
        { q: 'In Dative, feminine "die Frau" becomes:', opts: ['dem Frau', 'den Frau', 'der Frau'], ans: 'der Frau' }
      ]
    },
    {
      id: 'd11', level: 'A2', title: 'Subordinate Clauses: weil & dass',
      summary: 'Connect ideas smoothly—watch the verb jump to the very end!',
      points: [
        'weil (because) & dass (that) kick the conjugated verb to the end.',
        'Example: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.',
        'Example: Ich glaube, dass Deutsch logisch ist.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Learn+German+A2+weil+dass+word+order',
      web: 'https://www.vhs-lernportal.de/',
      quiz: [
        { q: 'Correct word order with "weil":', opts: ['...weil ich habe Zeit.', '...weil ich Zeit habe.', '...weil habe ich Zeit.'], ans: '...weil ich Zeit habe.' },
        { q: 'What does "dass" mean?', opts: ['because', 'that', 'when'], ans: 'that' }
      ]
    },
    {
      id: 'd12', level: 'A2', title: 'Reflexive Verbs & Goethe A2 Exam Prep',
      summary: 'Talk about daily feelings/routines and practice official Goethe A2 tasks.',
      points: [
        'sich freuen (to be happy), sich treffen (to meet), sich erinnern (to remember)',
        'Example: Ich freue mich auf das Wochenende.',
        'Exam tip: Practice writing a 40-word email covering all 3 bullet points.'
      ],
      yt: 'https://www.youtube.com/results?search_query=Goethe+Zertifikat+A2+Sprechen+Schreiben+tips',
      web: 'https://www.goethe.de/en/spr/kup/prf/prf/gb2.html',
      quiz: [
        { q: 'Fill in: Ich freue ___ auf den Urlaub.', opts: ['mich', 'dich', 'sich'], ans: 'mich' },
        { q: 'In Goethe A2 Writing, what is the #1 rule?', opts: ['Write 500 words', 'Answer all prompt bullet points', 'Use only past tense'], ans: 'Answer all prompt bullet points' }
      ]
    }
  ];

  const ieltsModules = [
    {
      id: 'i1', level: 'Writing', title: 'Task 2 Essay Blueprint (Band 7+)',
      summary: 'Master the 4-paragraph structure that examiners love.',
      points: [
        'Intro: Paraphrase the prompt + clear thesis statement (2–3 sentences).',
        'Body 1 & Body 2: Topic sentence → Explanation → Specific Example.',
        'Conclusion: Summarize main points + restate your opinion (no new ideas).'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Advantage+Task+2+essay+structure',
      web: 'https://ieltsliz.com/ielts-writing-task-2/',
      quiz: [
        { q: 'How many words minimum should you write for IELTS Task 2?', opts: ['150 words', '250 words', '400 words'], ans: '250 words' },
        { q: 'Should you introduce brand-new arguments in the conclusion?', opts: ['Yes', 'No', 'Only in Opinion essays'], ans: 'No' }
      ]
    },
    {
      id: 'i2', level: 'Reading', title: 'Skimming, Scanning & True/False/Not Given',
      summary: 'Stop reading every word—find answers fast without falling for traps.',
      points: [
        'TRUE = text agrees with statement. FALSE = text directly contradicts it.',
        'NOT GIVEN = information is missing; do NOT use outside knowledge.',
        'Watch out for qualifiers: "all", "never", "mostly", "only".'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Reading+True+False+Not+Given+tips',
      web: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/reading',
      quiz: [
        { q: 'If the passage says "some students" and the question says "all students", the answer is:', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
        { q: 'When is an answer NOT GIVEN?', opts: ['When the text disagrees', 'When the text does not mention it', 'When you are unsure'], ans: 'When the text does not mention it' }
      ]
    },
    {
      id: 'i3', level: 'Listening', title: 'Listening Section 1–2: Distractors & Spelling',
      summary: 'Catch self-corrections and lock in easy points in Parts 1 & 2.',
      points: [
        'Speakers often change their mind: "Let\'s meet Tuesday... actually, make it Thursday."',
        'Check word limits strictly (e.g., "NO MORE THAN TWO WORDS AND/OR A NUMBER").',
        'Spelling counts! Double-check plural "-s" endings.'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Listening+distractors+tips',
      web: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/listening',
      quiz: [
        { q: 'If the limit is "ONE WORD ONLY", is "two books" marked correct?', opts: ['Yes', 'No', 'Sometimes'], ans: 'No' },
        { q: 'What is a "distractor" in IELTS Listening?', opts: ['Background noise', 'Wrong info corrected later by the speaker', 'A difficult accent'], ans: 'Wrong info corrected later by the speaker' }
      ]
    },
    {
      id: 'i4', level: 'Speaking', title: 'Speaking Part 1 & Part 2 (2-Minute Cue Card)',
      summary: 'Extend your answers naturally without memorizing robotic scripts.',
      points: [
        'Part 1: Answer + Reason + Mini-Example (2–4 sentences, not 1 word).',
        'Part 2: Use your 1-minute prep to jot keywords (Past → Present → Feeling).',
        'Natural fillers: "That\'s an interesting question...", "To be honest..."'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Speaking+Part+2+Band+7+tips',
      web: 'https://ieltsliz.com/ielts-speaking-free-lessons-essential-tips/',
      quiz: [
        { q: 'How long do you get to prepare for Speaking Part 2?', opts: ['30 seconds', '1 minute', '2 minutes'], ans: '1 minute' },
        { q: 'Best length for a Speaking Part 1 answer:', opts: ['One word', '2–4 natural sentences', 'A 3-minute speech'], ans: '2–4 natural sentences' }
      ]
    },
    {
      id: 'i5', level: 'Writing', title: 'Task 2: Discuss Both Views & Opinion',
      summary: 'Balance both perspectives fairly while making your own stance crystal clear.',
      points: [
        'Body 1: Explain View A ("Proponents of this view argue that...").',
        'Body 2: Explain View B ("Conversely, others contend that...") + why you lean one way.',
        'State your opinion clearly in BOTH the introduction and conclusion.'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Advantage+discuss+both+views+essay',
      web: 'https://ieltsliz.com/ielts-writing-task-2/',
      quiz: [
        { q: 'Where should your opinion appear in a "Discuss both views and give your opinion" essay?', opts: ['Only in the conclusion', 'In the intro and conclusion', 'Nowhere'], ans: 'In the intro and conclusion' },
        { q: 'Which linker introduces an opposing viewpoint?', opts: ['Furthermore', 'Conversely', 'For instance'], ans: 'Conversely' }
      ]
    },
    {
      id: 'i6', level: 'Reading', title: 'Matching Headings & Paraphrasing',
      summary: 'Match paragraph main ideas—never just match identical words.',
      points: [
        'Read the first and last sentences of the paragraph to find the main idea.',
        'IELTS loves synonyms: "costly" = "expensive", "decline" = "drop".',
        'Cross off headings as you confirm them to narrow down harder ones.'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Reading+matching+headings+strategy',
      web: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/reading',
      quiz: [
        { q: 'In Matching Headings, what should you look for?', opts: ['Exact same word', 'The overall main idea of the paragraph', 'The longest heading'], ans: 'The overall main idea of the paragraph' },
        { q: 'Which is a synonym for "detrimental"?', opts: ['Beneficial', 'Harmful', 'Neutral'], ans: 'Harmful' }
      ]
    },
    {
      id: 'i7', level: 'Writing', title: 'Task 1 Academic: Describing Trends & Charts',
      summary: 'Write a clear Overview paragraph—it is the key to Band 7 in Task 1.',
      points: [
        'Paragraph 1: Paraphrase the chart title.',
        'Paragraph 2 (Overview): Highlight 2–3 major trends (NO specific numbers here).',
        'Useful verbs: surged, rose steadily, plateaued, declined sharply.'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Task+1+Academic+overview+tips',
      web: 'https://ieltsliz.com/ielts-writing-task-1-lessons-and-tips/',
      quiz: [
        { q: 'What is the most important paragraph in IELTS Writing Task 1?', opts: ['The Overview', 'The Conclusion', 'The Title'], ans: 'The Overview' },
        { q: 'Minimum word count for Task 1:', opts: ['100 words', '150 words', '250 words'], ans: '150 words' }
      ]
    },
    {
      id: 'i8', level: 'Speaking', title: 'Speaking Part 3 & Full Mock Strategy',
      summary: 'Answer abstract questions with structure: Point → Explain → Example → Contrast.',
      points: [
        'Part 3 asks about society, not just you ("Why do people...?", "How will... change?").',
        'Use hedging language: "tend to", "in many cases", "it largely depends on".',
        'Mock habit: Always time yourself (40m Task 2, 20m Task 1, 60m Reading).'
      ],
      yt: 'https://www.youtube.com/results?search_query=IELTS+Speaking+Part+3+Band+7+8+strategy',
      web: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests',
      quiz: [
        { q: 'How is Speaking Part 3 different from Part 1?', opts: ['It is about abstract/societal topics', 'It is shorter', 'You get a cue card'], ans: 'It is about abstract/societal topics' },
        { q: 'How much time should you spend on Writing Task 2?', opts: ['20 minutes', '40 minutes', '60 minutes'], ans: '40 minutes' }
      ]
    }
  ];

  function getDayPlan(day) {
    const dMod = deutschModules[(day - 1) % deutschModules.length];
    const iMod = ieltsModules[(day - 1) % ieltsModules.length];
    const cycle = day <= 25 ? 'Learn' : (day <= 50 ? 'Drill' : 'Mastery');
    return [
      { text: `Deutsch (${dMod.level} · ${cycle}): ${dMod.title}`, done: false, track: 'd', lessonType: 'deutsch', lessonId: dMod.id },
      { text: `IELTS (${iMod.level} · ${cycle}): ${iMod.title}`, done: false, track: 'i', lessonType: 'ielts', lessonId: iMod.id },
      { text: `Vocab: Flip & pronounce 10 flashcards`, done: false, track: 'd', desk: 'vocab' }
    ];
  }

  function getLesson(type, id) {
    const pool = type === 'deutsch' ? deutschModules : ieltsModules;
    return pool.find(m => m.id === id) || pool[0];
  }

  return { deutschModules, ieltsModules, getDayPlan, getLesson };
})();
