window.EXAMS = (() => {
  const ielts60 = {
    title: 'IELTS Academic Simulation (60 Soal)',
    lang: 'en-GB',
    sections: [
      {
        name: 'Listening (15 Soal)',
        type: 'listening',
        items: [
          { audio: 'Welcome to Westbridge Library. Membership is free for students, but the replacement fee for a lost card is 15 pounds.', q: 'Berapa biaya penggantian kartu perpustakaan yang hilang?', opts: ['Free', '£15', '£50'], ans: '£15' },
          { audio: 'Our gym opens at 6:30 AM on weekdays, though on Sundays we open two hours later at 8:30 AM.', q: 'Jam berapa gym buka pada hari Minggu?', opts: ['6:30 AM', '7:30 AM', '8:30 AM'], ans: '8:30 AM' },
          { audio: 'The train to Manchester was scheduled for platform 4, oh sorry, it has just been moved to platform 9.', q: 'Dari peron mana kereta ke Manchester berangkat?', opts: ['Platform 4', 'Platform 9', 'Platform 14'], ans: 'Platform 9' },
          { audio: 'To register for the workshop, please send your form before Friday, as Saturday is only for equipment setup.', q: 'Kapan batas akhir pendaftaran workshop?', opts: ['Thursday', 'Friday', 'Saturday'], ans: 'Friday' },
          { audio: 'Dr. Evans originally planned to lecture on marine biology, but today she will focus on coastal erosion instead.', q: 'Apa topik kuliah Dr. Evans hari ini?', opts: ['Marine biology', 'Coastal erosion', 'Climate policy'], ans: 'Coastal erosion' },
          { audio: 'Students living on campus must pay a refundable deposit of 200 pounds, excluding utility bills.', q: 'Apakah deposit £200 sudah termasuk tagihan listrik/air?', opts: ['Yes, included', 'No, excluded', 'Only water'], ans: 'No, excluded' },
          { audio: 'The museum audio guide is available in English, French, and German, while Spanish will be added next month.', q: 'Bahasa mana yang BELUM tersedia bulan ini?', opts: ['German', 'French', 'Spanish'], ans: 'Spanish' },
          { audio: 'For the field trip, bring waterproof boots. Trainers are not suitable because the trail is muddy.', q: 'Alas kaki apa yang disarankan untuk field trip?', opts: ['Trainers', 'Waterproof boots', 'Sandals'], ans: 'Waterproof boots' },
          { audio: 'The cafeteria serves hot lunch from 12 to 2 PM, after which only sandwiches and coffee are sold.', q: 'Apa yang bisa dibeli jam 3 sore?', opts: ['Hot lunch', 'Sandwiches and coffee', 'Nothing'], ans: 'Sandwiches and coffee' },
          { audio: 'In our survey of 500 commuters, 60 percent preferred cycling if safer lanes were built.', q: 'Berapa persen responden yang memilih bersepeda jika jalur lebih aman?', opts: ['40%', '50%', '60%'], ans: '60%' },
          { audio: 'The dissertation deadline is May 12th. Late submissions lose five percent per day.', q: 'Berapa pengurangan nilai per hari jika terlambat?', opts: ['5%', '10%', '12%'], ans: '5%' },
          { audio: 'Solar panels have dropped in price by nearly half over the past decade due to mass production.', q: 'Mengapa harga panel surya turun hampir setengahnya?', opts: ['Government ban', 'Mass production', 'Lower demand'], ans: 'Mass production' },
          { audio: 'Please turn off mobile phones inside the archive room. Laptops are permitted only in silent mode.', q: 'Perangkat apa yang boleh digunakan dalam mode senyap?', opts: ['Mobile phones', 'Laptops', 'Cameras'], ans: 'Laptops' },
          { audio: 'The bus ticket costs 3 pounds single, or 5 pounds for a day pass covering unlimited rides.', q: 'Berapa harga tiket day pass?', opts: ['£3', '£5', '£8'], ans: '£5' },
          { audio: 'Professor Lin advises citing peer-reviewed journals rather than personal blogs in academic essays.', q: 'Sumber mana yang disarankan Professor Lin?', opts: ['Personal blogs', 'Peer-reviewed journals', 'Social media'], ans: 'Peer-reviewed journals' }
        ]
      },
      {
        name: 'Reading (15 Soal)',
        type: 'reading',
        items: [
          { passage: 'Urban vertical farms use up to 95% less water than traditional agriculture by recycling moisture in closed loops.', q: 'TRUE/FALSE/NOT GIVEN: Vertical farms use more water than traditional farms.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Although electric vehicles produce zero tailpipe emissions, manufacturing their batteries still requires significant energy.', q: 'Apa kelemahan yang disebutkan tentang kendaraan listrik?', opts: ['High tailpipe emissions', 'Energy-intensive battery manufacturing', 'Short driving range'], ans: 'Energy-intensive battery manufacturing' },
          { passage: 'Sleep deprivation impairs the prefrontal cortex, the brain region responsible for logical decision-making and impulse control.', q: 'Bagian otak mana yang terganggu saat kurang tidur?', opts: ['Prefrontal cortex', 'Cerebellum', 'Brainstem'], ans: 'Prefrontal cortex' },
          { passage: 'Ancient Roman concrete has survived for millennia partly because volcanic ash reacts with seawater to form strengthening minerals.', q: 'TRUE/FALSE/NOT GIVEN: Seawater always weakens Roman concrete.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Bilingual children often show enhanced executive function, allowing them to switch between tasks more efficiently.', q: 'Kata "enhanced" paling dekat artinya dengan:', opts: ['Reduced', 'Improved', 'Delayed'], ans: 'Improved' },
          { passage: 'Coral reefs cover less than 1% of the ocean floor yet support roughly 25% of all marine species.', q: 'Berapa persen spesies laut yang bergantung pada terumbu karang?', opts: ['1%', '25%', '75%'], ans: '25%' },
          { passage: 'The printing press dramatically lowered book prices, accelerating literacy rates across 16th-century Europe.', q: 'Apa dampak langsung mesin cetak menurut teks?', opts: ['Lower book prices & higher literacy', 'Higher paper taxes', 'Fewer schools'], ans: 'Lower book prices & higher literacy' },
          { passage: 'Remote work can boost productivity for independent tasks, but spontaneous team innovation may decline without in-person interaction.', q: 'TRUE/FALSE/NOT GIVEN: Remote work always increases team innovation.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Honeybees communicate the direction and distance of nectar sources through a series of movements known as the waggle dance.', q: 'Bagaimana lebah madu memberi tahu lokasi nektar?', opts: ['By loud buzzing', 'Through the waggle dance', 'By leaving scent trails'], ans: 'Through the waggle dance' },
          { passage: 'Microplastics have been detected in Arctic snow, suggesting that wind currents can transport plastic particles over vast distances.', q: 'Apa bukti bahwa angin membawa mikroplastik jauh?', opts: ['Found in Arctic snow', 'Found in volcanoes', 'Found in deserts'], ans: 'Found in Arctic snow' },
          { passage: 'Caffeine blocks adenosine receptors in the brain, temporarily preventing the onset of drowsiness.', q: 'Kata "onset" berarti:', opts: ['End', 'Beginning', 'Cure'], ans: 'Beginning' },
          { passage: 'While solar energy is abundant, storing excess electricity for nighttime use remains a major engineering challenge.', q: 'Apa tantangan utama energi surya menurut teks?', opts: ['Lack of sunlight', 'Energy storage for nighttime', 'Too many panels'], ans: 'Energy storage for nighttime' },
          { passage: 'Public libraries increasingly serve as digital hubs, offering free internet access and coding classes to underserved communities.', q: 'TRUE/FALSE/NOT GIVEN: All public libraries charge fees for coding classes.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Antibiotic resistance occurs when bacteria evolve to survive drugs designed to kill them, often accelerated by overuse.', q: 'Apa yang mempercepat resistensi antibiotik?', opts: ['Overuse of antibiotics', 'Drinking water', 'Exercise'], ans: 'Overuse of antibiotics' },
          { passage: 'Tree canopies in cities lower street temperatures by providing shade and releasing moisture through transpiration.', q: 'Bagaimana kanopi pohon mendinginkan kota?', opts: ['Shade & transpiration', 'Blocking wind', 'Absorbing rain only'], ans: 'Shade & transpiration' }
        ]
      },
      {
        name: 'Writing (15 Soal)',
        type: 'writing',
        items: [
          { q: 'Pilih kalimat Task 1 Overview yang paling akademis:', opts: ['Overall, online sales rose sharply while store sales declined.', 'I think online sales are super cool and went up a lot.', 'Online sales were 10%, 20%, 30%, and 40%.'], ans: 'Overall, online sales rose sharply while store sales declined.' },
          { q: 'Lengkapi kohesi Task 2: "Public transport is eco-friendly; ___, many commuters still prefer private cars."', opts: ['therefore', 'however', 'moreover'], ans: 'however' },
          { q: 'Sinonim formal untuk "a lot of problems" di IELTS Writing:', opts: ['tons of issues', 'numerous challenges', 'big stuff'], ans: 'numerous challenges' },
          { q: 'Pilih bentuk grammar yang benar untuk Task 1:', opts: ['The number of students increased dramatically.', 'The number of students were increase dramatically.', 'A number of student increasing dramatically.'], ans: 'The number of students increased dramatically.' },
          { q: 'Mana kalimat Thesis Statement yang jelas untuk soal "Agree or Disagree"?', opts: ['This essay will discuss both sides.', 'I strongly agree that renewable energy should be subsidized.', 'Energy is an important topic today.'], ans: 'I strongly agree that renewable energy should be subsidized.' },
          { q: 'Ganti kata informal "kids" menjadi akademis:', opts: ['children / adolescents', 'guys', 'little ones'], ans: 'children / adolescents' },
          { q: 'Lengkapi: "___ the high cost, the metro project was approved."', opts: ['Despite', 'Although', 'Because'], ans: 'Despite' },
          { q: 'Pilih frasa tepat untuk menjelaskan grafik yang mendatar:', opts: ['remained stable', 'plummeted sharply', 'fluctuated wildly'], ans: 'remained stable' },
          { q: 'Mana yang merupakan kalimat kompleks (Band 7+ Grammar)?', opts: ['Cities grow fast. Pollution rises.', 'As cities expand rapidly, air pollution tends to worsen.', 'Cities grow fast and pollution rises and traffic is bad.'], ans: 'As cities expand rapidly, air pollution tends to worsen.' },
          { q: 'Kata penghubung sebab-akibat yang formal:', opts: ['Consequently,', 'So anyway,', 'Plus,'], ans: 'Consequently,' },
          { q: 'Perbaiki kesalahan: "Government should invests in education."', opts: ['Governments should invest in education.', 'Government should investing in education.', 'Governments should to invest in education.'], ans: 'Governments should invest in education.' },
          { q: 'Apa fungsi utama kalimat pertama di Body Paragraph?', opts: ['Topic Sentence (ide utama paragraf)', 'Kesimpulan akhir esai', 'Daftar referensi'], ans: 'Topic Sentence (ide utama paragraf)' },
          { q: 'Pilih kolokasi akademis yang tepat:', opts: ['make a research', 'conduct research', 'do a big study thing'], ans: 'conduct research' },
          { q: 'Ganti "very bad for health" agar bernilai Lexical Resource tinggi:', opts: ['detrimental to health', 'super ugly for health', 'really not good'], ans: 'detrimental to health' },
          { q: 'Apa yang TIDAK boleh ada di paragraf Conclusion Task 2?', opts: ['Ringkasan argumen utama', 'Argumen baru yang belum dibahas', 'Penegasan ulang opini'], ans: 'Argumen baru yang belum dibahas' }
        ]
      },
      {
        name: 'Speaking (15 Soal)',
        type: 'speaking',
        items: [
          { audio: 'Do you work or are you a student?', q: 'Part 1: Pilih respons terbaik (Band 7+):', opts: ['Student.', 'I am currently a university student majoring in engineering, which keeps me quite busy.', 'Yes, I do.'], ans: 'I am currently a university student majoring in engineering, which keeps me quite busy.' },
          { audio: 'What do you like to do in your free time?', q: 'Part 1: Pilih frasa natural untuk bersantai:', opts: ['I like to unwind by reading novels and jogging.', 'I do free time things.', 'Sleep only.'], ans: 'I like to unwind by reading novels and jogging.' },
          { audio: 'Do you prefer living in a big city or the countryside?', q: 'Part 1: Respons dengan alasan jelas:', opts: ['Big city.', 'I lean towards living in a city because of better career prospects and public transport.', 'Both are okay.'], ans: 'I lean towards living in a city because of better career prospects and public transport.' },
          { audio: 'How often do you use public transportation?', q: 'Part 1: Pilih jawaban dengan frekuensi + contoh:', opts: ['Almost every day, especially the commuter train to avoid heavy traffic.', 'Sometimes.', 'Never, I hate it.'], ans: 'Almost every day, especially the commuter train to avoid heavy traffic.' },
          { audio: 'What kind of music do you enjoy?', q: 'Part 1: Respons natural:', opts: ['I am really into indie and acoustic music since it helps me concentrate.', 'All music.', 'Good music.'], ans: 'I am really into indie and acoustic music since it helps me concentrate.' },
          { audio: 'Describe a book you recently read and enjoyed.', q: 'Part 2 Cue Card: Berapa lama waktu persiapan sebelum bicara 2 menit?', opts: ['30 detik', '1 menit', '2 menit'], ans: '1 menit' },
          { audio: 'Describe a place you would like to visit.', q: 'Part 2: Idiom tepat untuk menggambarkan pemandangan luar biasa:', opts: ['It is breathtaking and second to none.', 'It is very nice.', 'It is good enough.'], ans: 'It is breathtaking and second to none.' },
          { audio: 'Describe a skill you learned recently.', q: 'Part 2: Urutan cerita terbaik agar tembus 2 menit:', opts: ['Past (awal belajar) → Present (progres) → Future (manfaat)', 'Sebutkan nama skill lalu diam', 'Ulangi kalimat yang sama'], ans: 'Past (awal belajar) → Present (progres) → Future (manfaat)' },
          { audio: 'Describe a person who inspired you.', q: 'Part 2: Pilih kata sifat deskriptif Band 7+:', opts: ['resilient and articulate', 'good and nice', 'ok person'], ans: 'resilient and articulate' },
          { audio: 'Describe a memorable journey.', q: 'Part 2: Tense utama yang digunakan:', opts: ['Past Simple & Past Continuous', 'Future Simple only', 'Present Simple only'], ans: 'Past Simple & Past Continuous' },
          { audio: 'Why do you think people spend so much time on social media?', q: 'Part 3: Pilih pembuka filler yang natural saat berpikir:', opts: ['Uhhh... I do not know.', 'That is an interesting question; I suppose it largely comes down to instant gratification.', 'Because phone.'], ans: 'That is an interesting question; I suppose it largely comes down to instant gratification.' },
          { audio: 'Should governments invest more in arts or sciences?', q: 'Part 3: Jawaban seimbang (Band 7+):', opts: ['While sciences drive innovation, the arts are equally vital for cultural identity.', 'Sciences only.', 'I have no opinion.'], ans: 'While sciences drive innovation, the arts are equally vital for cultural identity.' },
          { audio: 'How has technology changed education in your country?', q: 'Part 3: Pilih kalimat dengan perbandingan waktu:', opts: ['Compared to a decade ago, digital platforms have made learning far more accessible.', 'Technology is good.', 'Schools have computers.'], ans: 'Compared to a decade ago, digital platforms have made learning far more accessible.' },
          { audio: 'Is it better to learn a language as a child or as an adult?', q: 'Part 3: Pilih struktur AREA (Answer-Reason):', opts: ['Children pick up accents effortlessly, whereas adults often excel at understanding grammar rules.', 'Child is better.', 'Adult is hard.'], ans: 'Children pick up accents effortlessly, whereas adults often excel at understanding grammar rules.' },
          { audio: 'What challenges might cities face in the future?', q: 'Part 3: Pilih prediksi formal:', opts: ['In the long run, urban areas will likely struggle with housing affordability and climate resilience.', 'Cities will be big.', 'Maybe traffic.'], ans: 'In the long run, urban areas will likely struggle with housing affordability and climate resilience.' }
        ]
      }
    ]
  };

  const deutsch60 = {
    title: 'Goethe-Zertifikat A2 Simulation (60 Soal)',
    lang: 'de-DE',
    sections: [
      {
        name: 'Hören / Listening (15 Soal)',
        type: 'listening',
        items: [
          { audio: 'Achtung, der ICE nach Hamburg fährt heute nicht von Gleis 3, sondern von Gleis 7 ab.', q: 'Dari peron (Gleis) mana kereta ke Hamburg berangkat?', opts: ['Gleis 3', 'Gleis 7', 'Gleis 10'], ans: 'Gleis 7' },
          { audio: 'Hallo Anna, hier ist Tom. Ich komme leider zwanzig Minuten später, weil der Bus im Stau steht.', q: 'Mengapa Tom terlambat 20 menit?', opts: ['Bus macet (im Stau)', 'Ketinggalan kereta', 'Sakit'], ans: 'Bus macet (im Stau)' },
          { audio: 'Unsere Arztpraxis ist von Montag bis Freitag von acht bis siebzehn Uhr geöffnet. Am Samstag geschlossen.', q: 'Apakah klinik buka hari Sabtu?', opts: ['Ja, bis 12 Uhr', 'Nein, geschlossen', 'Ja, bis 17 Uhr'], ans: 'Nein, geschlossen' },
          { audio: 'Das Wetter morgen: Am Vormittag scheint die Sonne, aber am Nachmittag regnet es stark.', q: 'Bagaimana cuaca besok sore (Nachmittag)?', opts: ['Cerah', 'Hujan deras', 'Bersalju'], ans: 'Hujan deras' },
          { audio: 'Im Supermarkt gibt es heute Äpfel im Angebot: Ein Kilo kostet nur zwei Euro fünfzig.', q: 'Berapa harga 1 kg apel hari ini?', opts: ['2,50 €', '3,50 €', '5,20 €'], ans: '2,50 €' },
          { audio: 'Entschuldigung, wie komme ich zum Bahnhof? Gehen Sie geradeaus und dann die zweite Straße links.', q: 'Ke mana arah menuju stasiun?', opts: ['Lurus lalu belok kanan', 'Lurus lalu jalan kedua belok kiri', 'Langsung belok kiri'], ans: 'Lurus lalu jalan kedua belok kiri' },
          { audio: 'Ich möchte bitte ein Zimmer für zwei Nächte reservieren, mit Frühstück.', q: 'Untuk berapa malam kamar dipesan?', opts: ['1 malam', '2 malam', '3 malam'], ans: '2 malam' },
          { audio: 'Der Deutschkurs beginnt am 10. September und findet immer dienstags und donnerstags statt.', q: 'Hari apa saja kursus bahasa Jerman berlangsung?', opts: ['Senin & Rabu', 'Selasa & Kamis', 'Jumat & Sabtu'], ans: 'Selasa & Kamis' },
          { audio: 'Hallo Maria, hast du Lust, am Wochenende zusammen ins Kino zu gehen?', q: 'Apa ajakan pembicara untuk akhir pekan?', opts: ['Ke bioskop', 'Ke pantai', 'Belajar bersama'], ans: 'Ke bioskop' },
          { audio: 'Bitte schalten Sie Ihr Handy im Theater aus. Fotografieren ist verboten.', q: 'Apa yang dilarang di dalam teater?', opts: ['Duduk', 'Memotret (Fotografieren)', 'Minum air'], ans: 'Memotret (Fotografieren)' },
          { audio: 'Mein Bruder arbeitet als Koch in einem italienischen Restaurant in München.', q: 'Apa pekerjaan saudara laki-lakinya?', opts: ['Dokter', 'Koki (Koch)', 'Guru'], ans: 'Koki (Koch)' },
          { audio: 'Zum Frühstück trinke ich immer Kaffee ohne Zucker und esse ein Brötchen mit Käse.', q: 'Bagaimana ia minum kopinya?', opts: ['Dengan gula', 'Tanpa gula', 'Dengan susu'], ans: 'Tanpa gula' },
          { audio: 'Die Bibliothek schließt in fünfzehn Minuten. Bitte bringen Sie Ihre Bücher zur Ausleihe.', q: 'Berapa menit lagi perpustakaan tutup?', opts: ['5 menit', '15 menit', '50 menit'], ans: '15 menit' },
          { audio: 'Ich bin gestern mit dem Fahrrad zur Arbeit gefahren, weil das Wetter so schön war.', q: 'Naik apa ia ke kantor kemarin?', opts: ['Sepeda (Fahrrad)', 'Mobil', 'Kereta'], ans: 'Sepeda (Fahrrad)' },
          { audio: 'Für das Konzert am Freitag gibt es leider keine Karten mehr. Es ist ausverkauft.', q: 'Apakah tiket konser hari Jumat masih ada?', opts: ['Masih banyak', 'Habis terjual (ausverkauft)', 'Gratis'], ans: 'Habis terjual (ausverkauft)' }
        ]
      },
      {
        name: 'Lesen / Reading (15 Soal)',
        type: 'reading',
        items: [
          { passage: 'Schild im Park: "Hunde bitte an die Leine! Radfahren ist hier nicht erlaubt."', q: 'Apa yang TIDAK diperbolehkan di taman?', opts: ['Jalan kaki', 'Bersepeda (Radfahren)', 'Membawa anjing bertali'], ans: 'Bersepeda (Radfahren)' },
          { passage: 'E-Mail: "Liebe Lisa, danke für die Einladung! Ich komme gern zu deiner Party und bringe einen Kuchen mit."', q: 'Apa yang akan dibawa pengirim ke pesta?', opts: ['Minuman', 'Kue (Kuchen)', 'Bunga'], ans: 'Kue (Kuchen)' },
          { passage: 'Anzeige: "2-Zimmer-Wohnung im Zentrum, 55 m², Miete 650 € warm, ab 1. Mai frei."', q: 'Kapan apartemen mulai kosong?', opts: ['1 April', '1 Mei', '1 Juni'], ans: '1 Mei' },
          { passage: 'Text: "Markus lernt seit sechs Monaten Deutsch, weil er nächstes Jahr in Berlin studieren möchte."', q: 'Mengapa Markus belajar bahasa Jerman?', opts: ['Ingin kuliah di Berlin', 'Ingin liburan', 'Pekerjaan orang tua'], ans: 'Ingin kuliah di Berlin' },
          { passage: 'Hinweis: "Das Schwimmbad ist wegen Renovierung bis zum 20. August geschlossen."', q: 'Mengapa kolam renang tutup?', opts: ['Cuaca buruk', 'Sedang renovasi', 'Hari libur'], ans: 'Sedang renovasi' },
          { passage: 'SMS: "Schatz, kannst du bitte Milch und Brot kaufen? Ich habe es vergessen."', q: 'Apa yang lupa dibeli?', opts: ['Susu dan roti', 'Kopi dan gula', 'Apel dan keju'], ans: 'Susu dan roti' },
          { passage: 'Text: "Am liebsten reise ich mit dem Zug, denn ich kann dabei lesen und die Landschaft sehen."', q: 'Mengapa ia suka naik kereta?', opts: ['Lebih murah', 'Bisa membaca & melihat pemandangan', 'Lebih cepat dari pesawat'], ans: 'Bisa membaca & melihat pemandangan' },
          { passage: 'Öffnungszeiten Café: Mo–Fr 7:00–19:00, Sa–So 9:00–18:00.', q: 'Jam berapa kafe tutup pada hari Minggu?', opts: ['18:00', '19:00', '20:00'], ans: '18:00' },
          { passage: 'Text: "Sarah hat gestern ihr Handy verloren. Zum Glück hat es ein netter Mann im Bus gefunden."', q: 'Di mana HP Sarah ditemukan?', opts: ['Di sekolah', 'Di dalam bus', 'Di taman'], ans: 'Di dalam bus' },
          { passage: 'Anzeige: "Suche gebrauchte Gitarre für Anfänger, maximal 80 Euro."', q: 'Apa yang dicari pengiklan?', opts: ['Gitar bekas maks €80', 'Gitar baru', 'Guru gitar'], ans: 'Gitar bekas maks €80' },
          { passage: 'Text: "In Deutschland trennt man den Müll sehr genau: Papier, Plastik, Glas und Biomüll."', q: 'Tentang apa teks tersebut?', opts: ['Memilah sampah di Jerman', 'Belanja di pasar', 'Memasak makanan'], ans: 'Memilah sampah di Jerman' },
          { passage: 'E-Mail: "Sehr geehrter Herr Weber, leider bin ich heute krank und kann nicht ins Büro kommen."', q: 'Mengapa pengirim tidak masuk kantor?', opts: ['Cuti', 'Sakit (krank)', 'Terlambat'], ans: 'Sakit (krank)' },
          { passage: 'Text: "Paul steht jeden Morgen um 6 Uhr auf und geht eine halbe Stunde joggen."', q: 'Berapa lama Paul jogging setiap pagi?', opts: ['15 menit', '30 menit (eine halbe Stunde)', '1 jam'], ans: '30 menit (eine halbe Stunde)' },
          { passage: 'Schild: "Kein Eingang! Bitte benutzen Sie die Tür rechts."', q: 'Pintu mana yang harus digunakan?', opts: ['Pintu kiri', 'Pintu kanan (rechts)', 'Pintu belakang'], ans: 'Pintu kanan (rechts)' },
          { passage: 'Text: "Obwohl es kalt war, sind wir am Sonntag wandern gegangen."', q: 'Apa arti kalimat tersebut?', opts: ['Meskipun dingin, kami pergi mendaki hari Minggu', 'Karena dingin, kami di rumah', 'Besok akan panas'], ans: 'Meskipun dingin, kami pergi mendaki hari Minggu' }
        ]
      },
      {
        name: 'Schreiben / Writing (15 Soal)',
        type: 'writing',
        items: [
          { q: 'Salam pembuka surat formal untuk Bapak Müller:', opts: ['Hallo Müller,', 'Sehr geehrter Herr Müller,', 'Liebe Herr Müller,'], ans: 'Sehr geehrter Herr Müller,' },
          { q: 'Lengkapi (Akkusativ): "Ich kaufe ___ (ein) neuen Laptop."', opts: ['ein', 'einen', 'einem'], ans: 'einen' },
          { q: 'Lengkapi (Perfekt): "Gestern ___ ich einen Film gesehen."', opts: ['bin', 'habe', 'war'], ans: 'habe' },
          { q: 'Lengkapi (Perfekt): "Wir ___ nach Frankfurt gefahren."', opts: ['haben', 'sind', 'seid'], ans: 'sind' },
          { q: 'Lengkapi (Dativ): "Ich fahre mit ___ (die) U-Bahn."', opts: ['die', 'der', 'dem'], ans: 'der' },
          { q: 'Urutan kalimat dengan "weil" yang benar:', opts: ['...weil ich habe keine Zeit.', '...weil ich keine Zeit habe.', '...weil keine Zeit ich habe.'], ans: '...weil ich keine Zeit habe.' },
          { q: 'Lengkapi Modalverb: "Er ___ sehr gut Gitarre spielen."', opts: ['kann', 'kannst', 'können'], ans: 'kann' },
          { q: 'Salam penutup email formal yang tepat:', opts: ['Tschüss!', 'Mit freundlichen Grüßen', 'Bis bald!'], ans: 'Mit freundlichen Grüßen' },
          { q: 'Lengkapi: "Ich lerne Deutsch, ___ ich in Deutschland arbeiten will."', opts: ['weil', 'aber', 'oder'], ans: 'weil' },
          { q: 'Lengkapi preposisi waktu: "Der Kurs beginnt ___ Montag."', opts: ['im', 'am', 'um'], ans: 'am' },
          { q: 'Lengkapi preposisi jam: "Wir treffen uns ___ 15 Uhr."', opts: ['am', 'im', 'um'], ans: 'um' },
          { q: 'Bentuk sopan memesan di restoran:', opts: ['Ich will ein Wasser!', 'Ich möchte bitte ein Wasser.', 'Gib mir Wasser!'], ans: 'Ich möchte bitte ein Wasser.' },
          { q: 'Lengkapi (Dativ): "Das Geschenk gefällt ___ (ich) sehr."', opts: ['mich', 'mir', 'ich'], ans: 'mir' },
          { q: 'Pilih kalimat tanya yang benar:', opts: ['Du wohnst wo?', 'Wo wohnst du?', 'Wo du wohnst?'], ans: 'Wo wohnst du?' },
          { q: 'Lengkapi: "Wenn es regnet, ___ ich zu Hause."', opts: ['bleibe', 'ich bleibe', 'bleiben'], ans: 'bleibe' }
        ]
      },
      {
        name: 'Sprechen / Speaking (15 Soal)',
        type: 'speaking',
        items: [
          { audio: 'Wie heißen Sie und woher kommen Sie?', q: 'Teil 1: Jawaban perkenalan yang benar:', opts: ['Ich heiße Budi und komme aus Indonesien.', 'Ich bin Indonesien.', 'Name Budi.'], ans: 'Ich heiße Budi und komme aus Indonesien.' },
          { audio: 'Was sind Ihre Hobbys?', q: 'Teil 1: Jawaban natural:', opts: ['In meiner Freizeit lese ich gern und spiele Fußball.', 'Hobby lesen.', 'Ich habe Fußball.'], ans: 'In meiner Freizeit lese ich gern und spiele Fußball.' },
          { audio: 'Welche Sprachen sprechen Sie?', q: 'Teil 1: Pilih kalimat benar:', opts: ['Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.', 'Ich sprechen Deutsch.', 'Sprache Englisch.'], ans: 'Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.' },
          { audio: 'Was machen Sie beruflich?', q: 'Teil 1: Jawaban pekerjaan/studi:', opts: ['Ich studiere Informatik an der Universität.', 'Ich bin Arbeit.', 'Beruf gut.'], ans: 'Ich studiere Informatik an der Universität.' },
          { audio: 'Wann stehen Sie normalerweise auf?', q: 'Teil 1: Pilih jawaban tepat:', opts: ['Normalerweise stehe ich um sechs Uhr auf.', 'Ich aufstehe um sechs.', 'Sechs Uhr.'], ans: 'Normalerweise stehe ich um sechs Uhr auf.' },
          { audio: 'Erzählen Sie bitte: Was machen Sie am Wochenende?', q: 'Teil 2: Kalimat lengkap A2:', opts: ['Am Wochenende treffe ich meine Freunde und wir kochen zusammen.', 'Wochenende schlafen.', 'Ich gehen Park.'], ans: 'Am Wochenende treffe ich meine Freunde und wir kochen zusammen.' },
          { audio: 'Wie finden Sie das Essen hier?', q: 'Teil 2: Ungkapan pendapat:', opts: ['Ich finde das Essen hier sehr lecker!', 'Essen gut.', 'Mir schmeckt ich.'], ans: 'Ich finde das Essen hier sehr lecker!' },
          { audio: 'Was haben Sie im letzten Urlaub gemacht?', q: 'Teil 2: Gunakan Perfekt yang benar:', opts: ['Im letzten Urlaub bin ich nach Bali geflogen.', 'Ich fliege nach Bali gestern.', 'Ich habe nach Bali geflogen.'], ans: 'Im letzten Urlaub bin ich nach Bali geflogen.' },
          { audio: 'Wie wohnen Sie? In einer Wohnung oder einem Haus?', q: 'Teil 2: Jawaban tepat:', opts: ['Ich wohne in einer kleinen Wohnung im Stadtzentrum.', 'Ich wohne Wohnung.', 'Haus ist klein.'], ans: 'Ich wohne in einer kleinen Wohnung im Stadtzentrum.' },
          { audio: 'Warum lernen Sie Deutsch?', q: 'Teil 2: Gunakan "weil":', opts: ['Ich lerne Deutsch, weil ich in Deutschland studieren möchte.', 'Weil ich möchte studieren.', 'Für Deutschland.'], ans: 'Ich lerne Deutsch, weil ich in Deutschland studieren möchte.' },
          { audio: 'Wollen wir am Samstag zusammen lernen?', q: 'Teil 3 (Merencanakan bersama): Setuju dengan sopan:', opts: ['Ja, das ist eine super Idee! Wann hast du Zeit?', 'Nein, egal.', 'Samstag gut.'], ans: 'Ja, das ist eine super Idee! Wann hast du Zeit?' },
          { audio: 'Passt es dir um 14 Uhr?', q: 'Teil 3: Menolak sopan & beri alternatif:', opts: ['Um 14 Uhr kann ich leider nicht. Geht es um 16 Uhr?', 'Nein, 14 Uhr schlecht.', 'Ich nicht kann.'], ans: 'Um 14 Uhr kann ich leider nicht. Geht es um 16 Uhr?' },
          { audio: 'Wo sollen wir uns treffen?', q: 'Teil 3: Memberi usulan tempat:', opts: ['Wir können uns vor der Bibliothek treffen.', 'Treffen Bibliothek.', 'Ich bin Bibliothek.'], ans: 'Wir können uns vor der Bibliothek treffen.' },
          { audio: 'Was soll ich zur Party mitbringen?', q: 'Teil 3: Memberi saran:', opts: ['Du könntest vielleicht Getränke mitbringen.', 'Bringen Getränke!', 'Ich weiß nicht.'], ans: 'Du könntest vielleicht Getränke mitbringen.' },
          { audio: 'Entschuldigung, können Sie das bitte wiederholen?', q: 'Strategi Speaking: Arti kalimat ini adalah:', opts: ['Maaf, bisakah Anda mengulanginya?', 'Maaf, saya harus pergi.', 'Terima kasih banyak.'], ans: 'Maaf, bisakah Anda mengulanginya?' }
        ]
      }
    ]
  };

  return { ielts60, deutsch60 };
})();
