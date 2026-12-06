window.SYLLABUS = (() => {
  const deutschModules = [
    {
      id: 'd1', level: 'A1.1', title: 'Sapaan, Perkenalan & Kata Kerja "sein"',
      summary: 'Fondasi percakapan hari pertama dalam bahasa Jerman.',
      yt: 'https://www.youtube.com/results?search_query=Easy+German+A1+greetings+introduction',
      web: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      notepad: `CATATAN MATERI: SAPAAN & PERKENALAN (A1.1)
=========================================

1. SAPAAN FORMAL vs INFORMAL
Di Jerman, sangat penting membedakan "du" (kamu - teman/sebaya) dan "Sie" (Anda - orang baru/lebih tua/profesional).
• Informal: Hallo! (Halo), Hi!, Tschüss! (Dadah), Bis bald! (Sampai ketemu lagi)
• Formal: Guten Morgen (Selamat pagi), Guten Tag (Selamat siang), Guten Abend (Selamat malam), Auf Wiedersehen (Sampai jumpa).

2. MEMPERKENALKAN DIRI
• Ich heiße [Nama]. (Nama saya...)
• Ich bin [Nama]. (Saya adalah...)
• Ich komme aus Indonesien. (Saya berasal dari Indonesia.)
• Ich wohne in [Kota]. (Saya tinggal di...)

3. KATA KERJA "SEIN" (TO BE)
Kata kerja "sein" adalah kata kerja paling penting dan bentuknya tidak beraturan (irregular):
• ich bin      (saya)
• du bist      (kamu)
• er/sie/es ist (dia lk/pr/netral)
• wir sind     (kami/kita)
• ihr seid     (kalian)
• sie/Sie sind (mereka / Anda)

4. ATURAN EMAS POSISI KATA KERJA
Dalam kalimat pernyataan bahasa Jerman, kata kerja (verb) SELALU berada di POSISI KE-2.
Contoh: "Ich bin Student." (1: Ich, 2: bin, 3: Student).`,
      cards: [
        { front: 'Guten Morgen', back: 'Selamat pagi' },
        { front: 'Entschuldigung', back: 'Permisi / Maaf' },
        { front: 'Vielen Dank', back: 'Terima kasih banyak' },
        { front: 'Auf Wiedersehen', back: 'Sampai jumpa (formal)' },
        { front: 'heißen', back: 'Bernama' },
        { front: 'wohnen', back: 'Tinggal (menetap)' }
      ],
      quiz: [
        { q: 'Konjugasi yang benar untuk "ich ___ Student":', opts: ['bist', 'bin', 'ist'], ans: 'bin' },
        { q: 'Sapaan formal untuk "Sampai jumpa" adalah:', opts: ['Tschüss', 'Auf Wiedersehen', 'Guten Morgen'], ans: 'Auf Wiedersehen' }
      ]
    },
    {
      id: 'd2', level: 'A1.1', title: 'Artikel (der, die, das) & Kata Benda',
      summary: 'Mengenal 3 gender kata benda bahasa Jerman dan pola akhirannya.',
      yt: 'https://www.youtube.com/results?search_query=Learn+German+der+die+das+rules',
      web: 'https://www.deutsch-lernen.com/learn-german-online/beginners/lesson_2.php',
      notepad: `CATATAN MATERI: ARTIKEL DER, DIE, DAS (A1.1)
============================================

1. ATURAN HURUF KAPITAL
Semua kata benda (Nomen) dalam bahasa Jerman WAJIB diawali huruf kapital di mana pun posisinya dalam kalimat.
Contoh: "Ich lese das Buch." (Buku = das Buch, huruf B wajib besar).

2. TIGA GENDER KATA BENDA
Setiap kata benda punya gender yang harus dihafal sepaket dengan artikelnya:
• der (Maskulin) → biasanya berakhiran -er, -ig, -ling, serta nama hari, bulan, dan musim.
• die (Feminin)  → hampir 100% berakhiran -e, -ung, -heit, -keit, -schaft, -tion. Semua bentuk JAMAK (Plural) juga memakai "die".
• das (Netral)   → biasanya berakhiran -chen, -lein, -ment, -um.

3. ARTIKEL TAK TENTU (SEBUAH) & NEGASI
• Maskulin: ein / kein  (der Tisch → ein Tisch / kein Tisch)
• Feminin:  eine / keine (die Lampe → eine Lampe / keine Lampe)
• Netral:   ein / kein  (das Buch → ein Buch / kein Buch)`,
      cards: [
        { front: 'der Tisch', back: 'Meja (maskulin)' },
        { front: 'die Sprache', back: 'Bahasa (feminin)' },
        { front: 'das Buch', back: 'Buku (netral)' },
        { front: 'die Wohnung', back: 'Apartemen / tempat tinggal' },
        { front: 'das Wasser', back: 'Air' },
        { front: 'die Zeitung', back: 'Koran' }
      ],
      quiz: [
        { q: 'Kata benda berakhiran "-ung" (seperti Zeitung) selalu memakai artikel:', opts: ['der', 'die', 'das'], ans: 'die' },
        { q: 'Semua kata benda dalam bahasa Jerman ditulis dengan:', opts: ['Huruf kecil semua', 'Huruf kapital di awal', 'Garis bawah'], ans: 'Huruf kapital di awal' }
      ]
    },
    {
      id: 'd3', level: 'A1.2', title: 'Konjugasi Reguler & Kasus Akkusativ',
      summary: 'Pola akhiran kata kerja (Präsens) dan objek langsung (Akkusativ).',
      yt: 'https://www.youtube.com/results?search_query=German+Akkusativ+explained+A1',
      web: 'https://www.germanveryeasy.com/accusative',
      notepad: `CATATAN MATERI: KONJUGASI & AKKUSATIV (A1.2)
============================================

1. RUMUS KONJUGASI REGULER (EST-TEN)
Ambil kata dasar (hilangkan -en), lalu tambahkan akhiran sesuai subjek:
• ich       → -e   (ich lerne)
• du        → -st  (du lernst)
• er/sie/es → -t   (er lernt)
• wir       → -en  (wir lernen)
• ihr       → -t   (ihr lernt)
• sie/Sie   → -en  (sie lernen)

2. KASUS AKKUSATIV (OBJEK LANGSUNG)
Dipakai saat kata benda menjadi objek yang dikenai pekerjaan (contoh: Saya membeli SEBUAH kopi).
Kabar baik: HANYA MASKULIN (der) yang berubah!
• der → den | ein → einen | kein → keinen
• die → tetap die
• das → tetap das

3. PREPOSISI WAJIB AKKUSATIV (FUDGO)
für (untuk), um (sekitar), durch (melalui), gegen (melawan), ohne (tanpa).`,
      cards: [
        { front: 'kaufen', back: 'Membeli' },
        { front: 'suchen', back: 'Mencari' },
        { front: 'verstehen', back: 'Mengerti' },
        { front: 'der Schlüssel', back: 'Kunci' },
        { front: 'ohne', back: 'Tanpa (+ Akkusativ)' },
        { front: 'bezahlen', back: 'Membayar' }
      ],
      quiz: [
        { q: 'Lengkapi: "Ich trinke ___ (der) Kaffee."', opts: ['der', 'den', 'dem'], ans: 'den' },
        { q: 'Akhiran reguler untuk subjek "du" adalah:', opts: ['-e', '-st', '-en'], ans: '-st' }
      ]
    },
    {
      id: 'd4', level: 'A2.1', title: 'Perfekt (Lampau) & Dativ',
      summary: 'Menceritakan kejadian masa lalu dan menggunakan objek tidak langsung.',
      yt: 'https://www.youtube.com/results?search_query=German+Perfekt+tense+A2',
      web: 'https://www.germanveryeasy.com/perfekt',
      notepad: `CATATAN MATERI: PERFEKT & DATIV (A2.1)
======================================

1. PERFEKT (BENTUK LAMPAU PERCAKAPAN)
Rumus: haben / sein (posisi 2) + Partizip II (PALING AKHIR kalimat).
• Pakai "sein" HANYA untuk perpindahan tempat (gehen, fahren, fliegen) atau perubahan kondisi (aufwachen).
• Mayoritas kata kerja lain pakai "haben".
Contoh: "Gestern habe ich Pizza gegessen." / "Ich bin nach Berlin gefahren."

2. KASUS DATIV (KEPADA SIAPA?)
Perubahan artikel di Dativ:
• der → dem | die → der | das → dem | Plural → den (+n)
Preposisi wajib Dativ: aus, bei, mit, nach, seit, von, zu.
Contoh: "Ich fahre mit dem Bus." (der Bus → dem Bus).`,
      cards: [
        { front: 'gestern', back: 'Kemarin' },
        { front: 'gefahren', back: 'Telah pergi/berkendara' },
        { front: 'gegessen', back: 'Telah makan' },
        { front: 'seit', back: 'Sejak (+ Dativ)' },
        { front: 'gefallen', back: 'Menyukai (+ Dativ)' },
        { front: 'schenken', back: 'Menghadiahi' }
      ],
      quiz: [
        { q: 'Pilih kata bantu yang benar: "Ich ___ nach München geflogen."', opts: ['habe', 'bin', 'war'], ans: 'bin' },
        { q: 'Artikel feminin "die" berubah menjadi apa di Dativ?', opts: ['dem', 'der', 'den'], ans: 'der' }
      ]
    }
  ];

  const ieltsModules = [
    {
      id: 'i1', level: 'Reading', title: 'Skimming, Scanning & True/False/Not Given',
      summary: 'Strategi membaca cepat dan membedakan FALSE vs NOT GIVEN.',
      yt: 'https://www.youtube.com/results?search_query=IELTS+Reading+True+False+Not+Given+E2',
      web: 'https://ieltsliz.com/ielts-reading-lessons-information-and-tips/',
      notepad: `STUDY NOTEPAD: IELTS READING (T/F/NG)
=====================================

1. JANGAN BACA SEMUA KATA!
Kamu hanya punya 60 menit untuk 40 soal (3 teks panjang).
• Skimming (2 menit): Baca judul, subjudul, dan kalimat pertama tiap paragraf untuk tahu peta teks.
• Scanning: Cari kata kunci (nama, tahun, istilah unik) dari soal langsung ke paragraf yang relevan.

2. BEDAKAN TRUE, FALSE, NOT GIVEN
• TRUE: Makna di soal SAMA dengan teks (hampir selalu diparafrase dengan sinonim).
• FALSE: Teks secara langsung MENYANGKAL pernyataan di soal.
• NOT GIVEN: Tidak ada bukti yang mendukung maupun menyangkal. JANGAN pakai pengetahuan pribadimu di luar teks!

3. WASPADAI KATA PEMBATAS (QUALIFIERS)
Kata seperti "always, only, all, never, exclusively" sering membuat pernyataan jadi FALSE jika teksnya bilang "some" atau "mostly".`,
      cards: [
        { front: 'ubiquitous', back: 'Ada di mana-mana' },
        { front: 'contradict', back: 'Bertentangan dengan' },
        { front: 'scarce', back: 'Langka / terbatas' },
        { front: 'predominantly', back: 'Sebagian besar / dominan' },
        { front: 'plausible', back: 'Masuk akal' },
        { front: 'arduous', back: 'Sulit dan melelahkan' }
      ],
      quiz: [
        { q: 'Jika teks tidak menyebut sama sekali apakah sesuatu benar atau salah, jawabannya:', opts: ['FALSE', 'NOT GIVEN', 'TRUE'], ans: 'NOT GIVEN' },
        { q: 'Kata "only" atau "always" di soal T/F/NG sering menjadi jebakan karena:', opts: ['Mengubah makna jadi terlalu ekstrem', 'Tidak ada artinya', 'Selalu benar'], ans: 'Mengubah makna jadi terlalu ekstrem' }
      ]
    },
    {
      id: 'i2', level: 'Writing', title: 'Task 1 Overview & Task 2 PEEL Structure',
      summary: 'Kerangka menulis akademis untuk menembus Band 7.0+.',
      yt: 'https://www.youtube.com/results?search_query=IELTS+Writing+Task+2+Band+7+structure',
      web: 'https://ieltsliz.com/ielts-writing-task-2/',
      notepad: `STUDY NOTEPAD: IELTS WRITING BAND 7+
====================================

1. TASK 1 (MINIMAL 150 KATA - 20 MENIT)
• Paragraf 1: Paraphrase soal.
• Paragraf 2: OVERVIEW (tren utama/tertinggi/terendah TANPA angka detail). Tanpa Overview, skor mentok di Band 5–6!
• Paragraf 3 & 4: Detail data dengan perbandingan angka. Jangan masukkan opini pribadi.

2. TASK 2 (MINIMAL 250 KATA - 40 MENIT)
• Intro: Paraphrase topik + Thesis Statement (posisi/opini kamu harus jelas).
• Body 1 & 2 (Rumus PEEL):
  - Point: Kalimat ide utama.
  - Explain: Jelaskan mengapa itu terjadi.
  - Example: Berikan contoh nyata/spesifik.
  - Link: Hubungkan kembali ke pertanyaan soal.
• Conclusion: Rangkum ulang poin utama. DILARANG menambah ide baru di kesimpulan.`,
      cards: [
        { front: 'mitigate', back: 'Mengurangi dampak buruk' },
        { front: 'exacerbate', back: 'Memperparah' },
        { front: 'detrimental', back: 'Merugikan / berbahaya' },
        { front: 'plummet', back: 'Anjlok drastis' },
        { front: 'viable', back: 'Layak / dapat dijalankan' },
        { front: 'consequently', back: 'Akibatnya / oleh karena itu' }
      ],
      quiz: [
        { q: 'Apakah boleh memasukkan argumen baru di paragraf Conclusion?', opts: ['Boleh banget', 'Tidak boleh, cukup rangkum ulang', 'Wajib minimal 2 ide baru'], ans: 'Tidak boleh, cukup rangkum ulang' },
        { q: 'Kata "exacerbate" berarti:', opts: ['Memperbaiki', 'Memperparah', 'Menghilangkan'], ans: 'Memperparah' }
      ]
    },
    {
      id: 'i3', level: 'Listening & Speaking', title: 'Distractors & Fluency Strategies',
      summary: 'Menghindari jebakan audio Listening dan berbicara natural di Speaking.',
      yt: 'https://www.youtube.com/results?search_query=IELTS+Speaking+Band+7+tips+Part+2+3',
      web: 'https://ieltsliz.com/ielts-speaking-free-lessons-essential-tips/',
      notepad: `STUDY NOTEPAD: LISTENING & SPEAKING
===================================

1. LISTENING DISTRACTORS
Pembicara sering menyebut jawaban A, lalu meralatnya ("Oh wait, actually...", "Sorry, I meant..."). Jangan langsung berhenti mendengarkan setelah mendengar angka/nama pertama!
Selalu cek batas kata (misal: NO MORE THAN TWO WORDS) dan ejaan jamak (-s).

2. SPEAKING PART 1, 2, 3
• Part 1: Jawab langsung + alasan + contoh singkat (2–4 kalimat).
• Part 2 (Cue Card): Pakai 1 menit persiapan untuk menulis kata kunci (Past → Present → Future/Feeling) agar lancar bicara 2 menit.
• Part 3: Gunakan struktur AREA (Answer → Reason → Example → Alternative).
• Jika salah grammar, perbaiki cepat (self-correction) dan terus bicara dengan tenang.`,
      cards: [
        { front: 'itinerary', back: 'Rencana perjalanan' },
        { front: 'reimburse', back: 'Mengganti uang' },
        { front: 'mandatory', back: 'Wajib' },
        { front: 'unwind', back: 'Bersantai melepas penat' },
        { front: 'second to none', back: 'Tiada duanya / terbaik' },
        { front: 'a double-edged sword', back: 'Pedang bermata dua (plus & minus)' }
      ],
      quiz: [
        { q: 'Berapa lama waktu persiapan untuk Cue Card di Speaking Part 2?', opts: ['30 detik', '1 menit', '3 menit'], ans: '1 menit' },
        { q: 'Pembicara berkata: "The fee is £40... oh sorry, £45." Jawabannya:', opts: ['£40', '£45', '£85'], ans: '£45' }
      ]
    }
  ];

  function getLesson(type, id) {
    const arr = type === 'deutsch' ? deutschModules : ieltsModules;
    return arr.find(m => m.id === id) || arr[0];
  }

  function getDayPlan(day) {
    const dMod = deutschModules[(day - 1) % deutschModules.length];
    const iMod = ieltsModules[(day - 1) % ieltsModules.length];
    return [
      { text: `Deutsch (${dMod.level}): ${dMod.title}`, done: false, track: 'd', desk: 'deutsch', lessonType: 'deutsch', lessonId: dMod.id },
      { text: `IELTS (${iMod.level}): ${iMod.title}`, done: false, track: 'i', desk: 'ielts', lessonType: 'ielts', lessonId: iMod.id },
      { text: `Vocab Review: Hafalkan kosakata hari ini`, done: false, track: 'd', desk: 'vocab' }
    ];
  }

  return { deutschModules, ieltsModules, getLesson, getDayPlan };
})();
