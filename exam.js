window.EXAMS = {
  ielts: {
    name: 'IELTS Academic Simulation',
    durationMin: 165,
    lang: 'en-GB',
    sections: [
      {
        id: 'listening',
        title: 'Listening (30 min)',
        type: 'mcq',
        items: [
          { audio: 'Welcome to the City Library. Our opening hours are 9 AM to 8 PM on weekdays, and 10 AM to 5 PM on Saturdays.', q: 'What time does the library close on Saturday?', opts: ['8 PM', '5 PM', '10 AM'], ans: '5 PM' },
          { audio: 'The registration fee used to be 40 pounds, oh sorry, it increased to 45 pounds this semester.', q: 'How much is the current registration fee?', opts: ['£40', '£45', '£50'], ans: '£45' },
          { audio: 'To reach the Science Building, walk past the cafeteria and turn left at the fountain.', q: 'Where should you turn left?', opts: ['At the cafeteria', 'At the fountain', 'At the gate'], ans: 'At the fountain' },
          { audio: 'Please submit your lab report by Thursday afternoon. No, wait—Professor Lee extended it to Friday morning.', q: 'When is the lab report due?', opts: ['Thursday afternoon', 'Friday morning', 'Monday'], ans: 'Friday morning' },
          { audio: 'Our tour bus departs from Platform 4, not Platform 2 as printed on the old brochure.', q: 'Which platform does the bus depart from?', opts: ['Platform 2', 'Platform 4', 'Platform 6'], ans: 'Platform 4' },
          { audio: 'Students who want to join the photography club need to bring their own camera, though tripods are provided.', q: 'What must students bring themselves?', opts: ['Tripods', 'A camera', 'Lighting'], ans: 'A camera' },
          { audio: 'In our survey of 200 commuters, 65 percent preferred taking the train over driving.', q: 'What percentage preferred the train?', opts: ['35%', '65%', '20%'], ans: '65%' },
          { audio: 'The museum exhibition focuses primarily on maritime history rather than modern art.', q: 'What is the main focus of the exhibition?', opts: ['Modern art', 'Maritime history', 'Ancient pottery'], ans: 'Maritime history' },
          { audio: 'You can book a study room online up to seven days in advance, for a maximum of two hours.', q: 'What is the maximum booking duration?', opts: ['7 hours', '2 hours', '1 hour'], ans: '2 hours' },
          { audio: 'Dr. Evans noted that coral reefs are declining mainly due to rising ocean temperatures.', q: 'What is the main cause of coral reef decline mentioned?', opts: ['Overfishing', 'Rising ocean temperatures', 'Plastic'], ans: 'Rising ocean temperatures' },
          { audio: 'For the internship, applicants must have strong analytical skills; prior office experience is optional.', q: 'Which requirement is mandatory?', opts: ['Office experience', 'Analytical skills', 'A driving license'], ans: 'Analytical skills' },
          { audio: 'The guest lecture has been moved from Room 302 to the Main Auditorium due to high demand.', q: 'Where will the guest lecture take place?', opts: ['Room 302', 'Main Auditorium', 'Library Hall'], ans: 'Main Auditorium' },
          { audio: 'Unlike solar energy, geothermal power can generate electricity continuously regardless of weather.', q: 'What is the advantage of geothermal power?', opts: ['Cheaper panels', 'Continuous generation', 'Zero equipment'], ans: 'Continuous generation' },
          { audio: 'Please remember to spell my surname correctly: it is H-A-R-G-R-E-A-V-E-S.', q: 'How is the surname spelled?', opts: ['Hargreaves', 'Hargroves', 'Hardgreaves'], ans: 'Hargreaves' },
          { audio: 'The university shuttle runs every fifteen minutes during peak hours and every thirty minutes after 7 PM.', q: 'How often does the shuttle run after 7 PM?', opts: ['Every 15 mins', 'Every 30 mins', 'Every hour'], ans: 'Every 30 mins' }
        ]
      },
      {
        id: 'reading',
        title: 'Reading (60 min)',
        type: 'mcq',
        items: [
          { passage: 'Urban vertical farms use up to 95% less water than traditional agriculture and can operate year-round indoors, though high electricity costs for LED lighting remain a major hurdle.', q: 'Vertical farms use more water than traditional farms.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Urban vertical farms use up to 95% less water than traditional agriculture and can operate year-round indoors, though high electricity costs for LED lighting remain a major hurdle.', q: 'LED lighting electricity costs are currently a challenge.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'TRUE' },
          { passage: 'Urban vertical farms use up to 95% less water than traditional agriculture and can operate year-round indoors, though high electricity costs for LED lighting remain a major hurdle.', q: 'Most vertical farms are located in Europe.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'NOT GIVEN' },
          { passage: 'Sleep researchers found that teenagers naturally experience a shift in circadian rhythm, making it harder to fall asleep before 11 PM. Schools that delayed start times saw improved attendance.', q: 'Teenagers stay up late solely because of smartphones.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Sleep researchers found that teenagers naturally experience a shift in circadian rhythm, making it harder to fall asleep before 11 PM. Schools that delayed start times saw improved attendance.', q: 'Later school start times were linked to better attendance.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'TRUE' },
          { passage: 'The printing press, invented by Gutenberg in the 1440s, dramatically lowered the cost of books and accelerated the spread of literacy across Europe.', q: 'What was a direct effect of the printing press?', opts: ['Higher book prices', 'Faster spread of literacy', 'Decline of universities'], ans: 'Faster spread of literacy' },
          { passage: 'Remote work has reduced daily commuting stress for many employees, yet managers often report difficulties in maintaining team cohesion and onboarding new hires.', q: 'What problem do managers report with remote work?', opts: ['Higher office rent', 'Maintaining team cohesion', 'Longer commutes'], ans: 'Maintaining team cohesion' },
          { passage: 'Bilingual brains constantly switch between two linguistic systems, which neuroscientists suggest may delay the onset of age-related cognitive decline.', q: 'According to the text, bilingualism may:', opts: ['Cause memory loss', 'Delay cognitive decline', 'Reduce vocabulary'], ans: 'Delay cognitive decline' },
          { passage: 'While biodegradable plastics break down faster than conventional ones, many require industrial composting facilities rather than standard home compost bins.', q: 'All biodegradable plastics break down easily in home bins.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'The word "ubiquitous" in "Smartphones have become ubiquitous in modern classrooms" is closest in meaning to:', opts: ['Rare', 'Found everywhere', 'Expensive'], ans: 'Found everywhere' },
          { passage: 'The word "mitigate" in "Trees help mitigate urban heat islands" means:', opts: ['Make less severe', 'Increase rapidly', 'Measure accurately'], ans: 'Make less severe' },
          { passage: 'The word "exacerbate" in "Traffic congestion exacerbates air pollution" means:', opts: ['Solve completely', 'Make worse', 'Hide'], ans: 'Make worse' },
          { passage: 'Public libraries have evolved from silent book repositories into community hubs offering digital literacy workshops, coworking spaces, and free internet.', q: 'What is the main idea of this passage?', opts: ['Libraries are closing down', 'Libraries now serve broader community roles', 'Books are no longer printed'], ans: 'Libraries now serve broader community roles' },
          { passage: 'Electric vehicles produce zero tailpipe emissions, although the environmental footprint of mining lithium for their batteries is still widely debated.', q: 'The environmental impact of battery mining is completely settled.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'FALSE' },
          { passage: 'Electric vehicles produce zero tailpipe emissions, although the environmental footprint of mining lithium for their batteries is still widely debated.', q: 'Electric vehicles emit no exhaust fumes while driving.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 'TRUE' }
        ]
      },
      {
        id: 'writing',
        title: 'Writing (60 min)',
        type: 'mixed',
        items: [
          { kind: 'mcq', q: '[Task 1] Which sentence is best for an Overview paragraph?', opts: ['In 2010, sales were 14.2%.', 'Overall, renewable energy rose steadily while coal declined.', 'I think solar energy is great.'], ans: 'Overall, renewable energy rose steadily while coal declined.' },
          { kind: 'mcq', q: '[Task 1] Choose the most academic phrase for "went down very fast":', opts: ['dropped super fast', 'plummeted sharply', 'went down a lot'], ans: 'plummeted sharply' },
          { kind: 'mcq', q: '[Task 1] "Internet usage stayed at 60% from 2015 to 2020." Best verb:', opts: ['fluctuated', 'remained stable', 'surged'], ans: 'remained stable' },
          { kind: 'mcq', q: '[Task 1] Which preposition is correct? "Sales increased ___ 20% to 45%."', opts: ['from', 'by', 'at'], ans: 'from' },
          { kind: 'mcq', q: '[Task 1] "Men and women spent 3 hours and 4 hours ___."', opts: ['respectively', 'consequently', 'furthermore'], ans: 'respectively' },
          { kind: 'mcq', q: '[Task 2] Which expression is TOO informal for IELTS Academic?', opts: ['A substantial number of', 'Kids nowadays', 'Proponents argue that'], ans: 'Kids nowadays' },
          { kind: 'mcq', q: '[Task 2] Choose the best linker for contrast:', opts: ['Moreover', 'Conversely', 'Therefore'], ans: 'Conversely' },
          { kind: 'mcq', q: '[Task 2] What should NEVER be added in the Conclusion?', opts: ['A summary of main points', 'A completely new argument', 'Restated thesis'], ans: 'A completely new argument' },
          { kind: 'mcq', q: '[Task 2] Fix the error: "Despite it rained, we went out."', opts: ['Despite the rain, we went out.', 'Despite it raining, we went out.', 'Although the rain, we went out.'], ans: 'Despite the rain, we went out.' },
          { kind: 'mcq', q: '[Task 2] Best academic synonym for "a big problem":', opts: ['a pressing issue', 'a huge mess', 'a bad thing'], ans: 'a pressing issue' },
          { kind: 'open', q: '[Task 1 Mini-Practice] Paraphrase this prompt in 1 sentence: "The chart shows the percentage of households with internet access in three countries between 2000 and 2020."', model: 'The graph illustrates the proportion of homes connected to the internet across three nations over a 20-year period from 2000 to 2020.' },
          { kind: 'open', q: '[Task 1 Mini-Practice] Write a 1-sentence Overview: Car use rose from 30% to 70%, while bicycle use fell from 50% to 15%.', model: 'Overall, car usage experienced a dramatic upward trend, whereas cycling saw a substantial decline over the period.' },
          { kind: 'open', q: '[Task 2 Thesis] Topic: "Should governments invest more in public transport than roads?" Write a clear thesis statement.', model: 'In my view, governments should prioritize funding for public transit, as it reduces congestion and lowers carbon emissions more effectively than expanding roads.' },
          { kind: 'open', q: '[Task 2 Body PEEL] Write 2-3 sentences explaining ONE benefit of studying abroad.', model: 'Studying abroad fosters cultural adaptability and independence. By navigating daily life in a foreign environment, students develop problem-solving skills that are highly valued by global employers.' },
          { kind: 'open', q: '[Task 2 Conclusion] Write a 2-sentence conclusion for an essay about balancing AI in education.', model: 'In conclusion, while artificial intelligence can personalize learning, it should not replace human teachers. A balanced approach that combines technology with mentorship is the most viable path forward.' }
        ]
      },
      {
        id: 'speaking',
        title: 'Speaking (15 min)',
        type: 'open',
        items: [
          { kind: 'open', q: '[Part 1] Do you work or are you a student?', model: 'Currently, I am focusing on my studies while preparing for international exams. I find it challenging yet rewarding because it keeps me disciplined.' },
          { kind: 'open', q: '[Part 1] What do you like most about your hometown?', model: 'What I love most is the warm sense of community and the affordable local food, which is honestly second to none.' },
          { kind: 'open', q: '[Part 1] How do you usually unwind after a busy day?', model: 'To unwind, I usually listen to lo-fi music or go for a short evening walk to clear my head.' },
          { kind: 'open', q: '[Part 1] Do you prefer reading physical books or e-books?', model: 'I lean toward physical books because I enjoy the tactile feel of pages, though e-books are undeniably more convenient when traveling.' },
          { kind: 'open', q: '[Part 1] Are you a morning person or a night owl?', model: 'I tend to be more productive in the morning when my mind is fresh and there are fewer distractions.' },
          { kind: 'open', q: '[Part 2 Cue Card] Describe a skill you recently learned (What, How, Why it is useful).', model: 'Use Past -> Present -> Future: Mention learning German/IELTS, daily habits, and how it opens career opportunities in the long run.' },
          { kind: 'open', q: '[Part 2 Cue Card] Describe a place you would like to visit in the future.', model: 'Mention a city in Germany (e.g., Munich/Berlin), its architecture, public transport, and why it inspires you.' },
          { kind: 'open', q: '[Part 2 Cue Card] Describe a person who has inspired you.', model: 'Introduce the person, give a concrete story of their resilience, and explain how they shaped your mindset.' },
          { kind: 'open', q: '[Part 2 Cue Card] Describe a memorable meal you had.', model: 'Set the scene (who, where), describe the flavors vividly, and explain why the moment stayed with you.' },
          { kind: 'open', q: '[Part 2 Cue Card] Describe a piece of technology you find useful.', model: 'Explain the device/app, how it boosts your productivity, and mention one drawback (a double-edged sword).' },
          { kind: 'open', q: '[Part 3] Why do you think learning foreign languages is important today?', model: 'AREA: It broadens career prospects and fosters empathy. In a globalized economy, bilingual professionals can bridge cultural gaps.' },
          { kind: 'open', q: '[Part 3] Has technology made people less social?', model: 'It is a double-edged sword: while social media connects people across distances, excessive screen time can erode face-to-face communication.' },
          { kind: 'open', q: '[Part 3] Should higher education be free for everyone?', model: 'Free tuition promotes equal opportunity, though governments must bear in mind the financial strain on public budgets.' },
          { kind: 'open', q: '[Part 3] How can cities encourage more people to use public transport?', model: 'By making trains and buses punctual, affordable, and safe, commuters will naturally see them as a viable alternative to private cars.' },
          { kind: 'open', q: '[Part 3] Do you think traditional libraries will disappear in the future?', model: 'Unlikely. Even in the digital age, people still value quiet communal spaces for focused study and collaboration.' }
        ]
      }
    ]
  },

  goethe: {
    name: 'Goethe-Zertifikat A2 Simulation',
    durationMin: 105,
    lang: 'de-DE',
    sections: [
      {
        id: 'hoeren',
        title: 'Hören (30 min)',
        type: 'mcq',
        items: [
          { audio: 'Achtung, eine Durchsage: Der Zug nach München fährt heute nicht von Gleis 3, sondern von Gleis 7 ab.', q: 'Von welchem Gleis fährt der Zug nach München ab?', opts: ['Gleis 3', 'Gleis 7', 'Gleis 10'], ans: 'Gleis 7' },
          { audio: 'Hallo Anna, hier ist Lukas. Ich komme heute leider 20 Minuten später, weil der Bus im Stau steht.', q: 'Warum kommt Lukas später?', opts: ['Er ist krank', 'Der Bus steht im Stau', 'Er hat verschlafen'], ans: 'Der Bus steht im Stau' },
          { audio: 'Guten Tag, ich möchte einen Termin beim Zahnarzt vereinbaren. Geht es am Donnerstag um 15 Uhr?', q: 'Wann möchte die Person zum Zahnarzt gehen?', opts: ['Dienstag 15 Uhr', 'Donnerstag 15 Uhr', 'Freitag 14 Uhr'], ans: 'Donnerstag 15 Uhr' },
          { audio: 'Das Wetter am Wochenende: Am Samstag regnet es stark, aber am Sonntag scheint wieder die Sonne bei 22 Grad.', q: 'Wie ist das Wetter am Sonntag?', opts: ['Es regnet stark', 'Sonnig und 22 Grad', 'Es schneit'], ans: 'Sonnig und 22 Grad' },
          { audio: 'Im Supermarkt gibt es heute Äpfel im Angebot: Ein Kilo kostet nur ein Euro fünfzig.', q: 'Was kostet ein Kilo Äpfel heute?', opts: ['1,50 Euro', '2,50 Euro', '5,00 Euro'], ans: '1,50 Euro' },
          { audio: 'Liebe Gäste, das Museum schließt in fünfzehn Minuten. Bitte gehen Sie langsam zum Ausgang.', q: 'Was sollen die Gäste tun?', opts: ['Tickets kaufen', 'Zum Ausgang gehen', 'Fotos machen'], ans: 'Zum Ausgang gehen' },
          { audio: 'Ich habe gestern meine neue Wohnung gestrichen. Jetzt ist das Wohnzimmer hell und freundlich.', q: 'Was hat die Person gestern gemacht?', opts: ['Die Wohnung gestrichen', 'Möbel verkauft', 'Gekocht'], ans: 'Die Wohnung gestrichen' },
          { audio: 'Entschuldigung, wo ist die Apotheke? Gehen Sie geradeaus und dann die zweite Straße rechts.', q: 'Wo ist die Apotheke?', opts: ['Erste Straße links', 'Zweite Straße rechts', 'Gegenüber vom Bahnhof'], ans: 'Zweite Straße rechts' },
          { audio: 'Unser Deutschkurs beginnt nächste Woche am Montag um neun Uhr im Raum zwölf.', q: 'In welchem Raum ist der Deutschkurs?', opts: ['Raum 9', 'Raum 12', 'Raum 20'], ans: 'Raum 12' },
          { audio: 'Ich trinke morgens immer Kaffee ohne Zucker, aber mit ein bisschen Milch.', q: 'Wie trinkt die Person ihren Kaffee?', opts: ['Mit Zucker', 'Schwarz', 'Mit Milch, ohne Zucker'], ans: 'Mit Milch, ohne Zucker' },
          { audio: 'Zum Geburtstag schenke ich meiner Schwester ein Kochbuch, weil sie sehr gern kocht.', q: 'Was schenkt die Person ihrer Schwester?', opts: ['Blumen', 'Ein Kochbuch', 'Eine Tasche'], ans: 'Ein Kochbuch' },
          { audio: 'Wir treffen uns um 18 Uhr vor dem Kino. Der Film fängt um 18 Uhr 30 an.', q: 'Wann treffen sie sich vor dem Kino?', opts: ['18:00 Uhr', '18:30 Uhr', '19:00 Uhr'], ans: '18:00 Uhr' },
          { audio: 'Am liebsten fahre ich mit dem Fahrrad zur Arbeit, denn das ist gesund und billig.', q: 'Wie fährt die Person am liebsten zur Arbeit?', opts: ['Mit dem Auto', 'Mit dem Bus', 'Mit dem Fahrrad'], ans: 'Mit dem Fahrrad' },
          { audio: 'Hallo Paul, kannst du bitte Brot und Käse kaufen? Wir haben nichts mehr für das Abendessen.', q: 'Was soll Paul kaufen?', opts: ['Brot und Käse', 'Obst und Milch', 'Pizza'], ans: 'Brot und Käse' },
          { audio: 'In den Sommerferien bin ich mit meiner Familie nach Italien gefahren. Das Meer war wunderbar.', q: 'Wohin ist die Familie gefahren?', opts: ['Nach Spanien', 'Nach Italien', 'In die Berge'], ans: 'Nach Italien' }
        ]
      },
      {
        id: 'lesen',
        title: 'Lesen (30 min)',
        type: 'mcq',
        items: [
          { passage: 'Schild im Park: "Hunde müssen an der Leine geführt werden. Grillen ist nur auf dem Grillplatz erlaubt."', q: 'Darf man überall im Park grillen?', opts: ['Ja, überall', 'Nein, nur auf dem Grillplatz', 'Grillen ist komplett verboten'], ans: 'Nein, nur auf dem Grillplatz' },
          { passage: 'E-Mail: "Liebe Maria, danke für die Einladung! Ich komme gern am Samstag zu deiner Party und bringe einen Salat mit. Bis bald, Tim"', q: 'Was bringt Tim zur Party mit?', opts: ['Einen Kuchen', 'Einen Salat', 'Getränke'], ans: 'Einen Salat' },
          { passage: 'Anzeige: "Suche Nachhilfe in Mathematik für meinen Sohn (Klasse 8). Zweimal pro Woche nachmittags, 15 Euro pro Stunde."', q: 'Wann soll die Nachhilfe stattfinden?', opts: ['Morgens', 'Nachmittags', 'Am Wochenende'], ans: 'Nachmittags' },
          { passage: 'Öffnungszeiten Bäckerei: Mo-Fr 6:30-18:00 Uhr | Sa 7:00-13:00 Uhr | So geschlossen.', q: 'Kann man am Sonntag dort Brot kaufen?', opts: ['Ja, bis 13 Uhr', 'Nein, sie ist geschlossen', 'Ja, ab 6:30 Uhr'], ans: 'Nein, sie ist geschlossen' },
          { passage: 'Nachricht: "Hallo Lisa, ich habe meinen Schlüssel im Büro vergessen. Kannst du mir heute Abend die Tür aufmachen?"', q: 'Was ist passiert?', opts: ['Lisa hat den Schlüssel verloren', 'Der Schreiber hat den Schlüssel im Büro vergessen', 'Das Büro ist zu'], ans: 'Der Schreiber hat den Schlüssel im Büro vergessen' },
          { passage: 'Im Fitnessstudio: "Bitte tragen Sie saubere Sportschuhe und bringen Sie ein Handtuch mit."', q: 'Was muss man im Fitnessstudio dabei haben?', opts: ['Einen Ausweis', 'Ein Handtuch und saubere Sportschuhe', 'Ein Fahrrad'], ans: 'Ein Handtuch und saubere Sportschuhe' },
          { passage: 'Reisebericht: "Berlin ist sehr interessant, aber im Winter ist es mir dort oft zu kalt. Deshalb reise ich lieber im Mai."', q: 'Wann reist die Person am liebsten nach Berlin?', opts: ['Im Winter', 'Im Mai', 'Im Dezember'], ans: 'Im Mai' },
          { passage: 'Kaufhaus-Info: "2. Stock: Damenmode & Schuhe | 3. Stock: Elektronik & Bücher | 4. Stock: Restaurant."', q: 'Wo findet man ein neues Handy?', opts: ['2. Stock', '3. Stock', '4. Stock'], ans: '3. Stock' },
          { passage: 'Arztpraxis Dr. Klein: "Unsere Praxis macht vom 10. bis 20. August Urlaub. In Notfällen wenden Sie sich bitte an Dr. Weber."', q: 'Wann ist Dr. Klein nicht da?', opts: ['Im Juli', 'Vom 10. bis 20. August', 'Im September'], ans: 'Vom 10. bis 20. August' },
          { passage: 'Wohnungsanzeige: "2-Zimmer-Wohnung, 55 m², Balkon, keine Haustiere erlaubt. Miete: 650 € warm."', q: 'Darf man in dieser Wohnung eine Katze haben?', opts: ['Ja', 'Nein', 'Nur im Sommer'], ans: 'Nein' },
          { passage: 'Kursinfo: "Der Kochkurs kostet 40 Euro. Alle Zutaten sind im Preis inklusive."', q: 'Muss man die Lebensmittel extra bezahlen?', opts: ['Ja', 'Nein, sie sind inklusive', 'Nur das Fleisch'], ans: 'Nein, sie sind inklusive' },
          { passage: 'SMS: "Tut mir leid, ich kann heute nicht mit ins Kino kommen. Ich habe starke Kopfschmerzen."', q: 'Warum geht die Person nicht ins Kino?', opts: ['Keine Zeit', 'Kein Geld', 'Kopfschmerzen'], ans: 'Kopfschmerzen' },
          { passage: 'Bibliothek: "Sie können Bücher vier Wochen lang ausleihen. Danach kostet jeder Tag Verspätung 50 Cent."', q: 'Wie lange darf man Bücher kostenlos ausleihen?', opts: ['2 Wochen', '4 Wochen', '1 Woche'], ans: '4 Wochen' },
          { passage: 'Hotelbewertung: "Das Frühstück war super lecker und das Personal sehr freundlich, aber das Zimmer war leider etwas laut."', q: 'Was hat dem Gast NICHT gefallen?', opts: ['Das Frühstück', 'Das Personal', 'Das laute Zimmer'], ans: 'Das laute Zimmer' },
          { passage: 'Verkehrsmeldung: "Wegen Bauarbeiten ist die Bahnhofstraße bis Freitag gesperrt. Bitte nutzen Sie die Umleitung."', q: 'Warum ist die Bahnhofstraße gesperrt?', opts: ['Wegen eines Unfalls', 'Wegen Bauarbeiten', 'Wegen eines Marktes'], ans: 'Wegen Bauarbeiten' }
        ]
      },
      {
        id: 'schreiben',
        title: 'Schreiben (30 min)',
        type: 'mixed',
        items: [
          { kind: 'mcq', q: 'Ergänzen Sie (Akkusativ): "Ich kaufe ___ (der) Apfel."', opts: ['der', 'den', 'dem'], ans: 'den' },
          { kind: 'mcq', q: 'Ergänzen Sie (Dativ): "Ich fahre mit ___ (die) U-Bahn."', opts: ['die', 'dem', 'der'], ans: 'der' },
          { kind: 'mcq', q: 'Perfekt: "Gestern ___ ich nach Hamburg gefahren."', opts: ['habe', 'bin', 'war'], ans: 'bin' },
          { kind: 'mcq', q: 'Perfekt: "Was hast du am Wochenende ___?"', opts: ['machen', 'gemacht', 'machte'], ans: 'gemacht' },
          { kind: 'mcq', q: 'Nebensatz: "Ich lerne Deutsch, weil ich in Berlin ___."', opts: ['möchte studieren', 'studieren möchte', 'studiere möchte'], ans: 'studieren möchte' },
          { kind: 'mcq', q: 'Modalverb: "Entschuldigung, ___ ich hier das Fenster öffnen?"', opts: ['darf', 'muss', 'bin'], ans: 'darf' },
          { kind: 'mcq', q: 'Dativ-Verb: "Das neue Kleid gefällt ___ sehr gut."', opts: ['mich', 'mir', 'ich'], ans: 'mir' },
          { kind: 'mcq', q: 'Präposition: "Ich wohne ___ drei Jahren in Deutschland."', opts: ['seit', 'vor', 'für'], ans: 'seit' },
          { kind: 'mcq', q: 'Formelle Anrede in einer E-Mail an Herrn Weber:', opts: ['Hallo Weber,', 'Sehr geehrter Herr Weber,', 'Lieber Herr Weber,'], ans: 'Sehr geehrter Herr Weber,' },
          { kind: 'mcq', q: 'Formeller Gruß am Ende einer E-Mail:', opts: ['Tschüss!', 'Mit freundlichen Grüßen', 'Bis morgen'], ans: 'Mit freundlichen Grüßen' },
          { kind: 'open', q: '[Teil 1 SMS] Sie sind krank und können nicht zum Treffen kommen. Schreiben Sie eine kurze SMS an Ihren Freund (Grund + neuer Termin).', model: 'Hallo Max, es tut mir leid, aber ich bin heute krank und kann nicht kommen. Können wir uns am Freitag um 17 Uhr treffen? Liebe Grüße!' },
          { kind: 'open', q: '[Teil 1 SMS] Ihr Zug hat 30 Minuten Verspätung. Schreiben Sie Ihrer Freundin, wo sie warten soll.', model: 'Hi Sarah, mein Zug hat leider 30 Minuten Verspätung. Warte bitte im Café am Bahnhof, ich bezahle deinen Kaffee! Bis gleich!' },
          { kind: 'open', q: '[Teil 2 E-Mail] Ihr Chef lädt Sie zu einer Firmenfeier ein. Bedanken Sie sich, sagen Sie zu und fragen Sie, ob Sie etwas mitbringen sollen.', model: 'Sehr geehrter Herr Müller, vielen Dank für die freundliche Einladung. Ich komme sehr gerne zur Firmenfeier. Soll ich etwas zu essen oder zu trinken mitbringen? Mit freundlichen Grüßen, [Name]' },
          { kind: 'open', q: '[Teil 2 E-Mail] Sie möchten einen Deutschkurs besuchen. Fragen Sie die Sprachschule nach dem Preis und den Uhrzeiten.', model: 'Sehr geehrte Damen und Herren, ich interessiere mich für Ihren A2-Deutschkurs. Wie viel kostet der Kurs und wann findet der Unterricht statt? Mit freundlichen Grüßen, [Name]' },
          { kind: 'open', q: '[Teil 2 E-Mail] Sie müssen Ihren Arzttermin absagen und um einen neuen Termin bitten.', model: 'Sehr geehrte Damen und Herren, leider kann ich meinen Termin am Dienstag nicht wahrnehmen. Könnten wir bitte einen neuen Termin für nächste Woche vereinbaren? Vielen Dank!' }
        ]
      },
      {
        id: 'sprechen',
        title: 'Sprechen (15 min)',
        type: 'open',
        items: [
          { kind: 'open', q: '[Teil 1 Fragen] Stichwort: "Wohnort" — Stellen Sie eine Frage und antworten Sie.', model: 'Frage: Wo wohnen Sie? / Antwort: Ich wohne in einer kleinen Stadt in Indonesien.' },
          { kind: 'open', q: '[Teil 1 Fragen] Stichwort: "Hobbys" — Stellen Sie eine Frage und antworten Sie.', model: 'Frage: Was machen Sie gern in Ihrer Freizeit? / Antwort: Ich lese gern Bücher und lerne Deutsch.' },
          { kind: 'open', q: '[Teil 1 Fragen] Stichwort: "Arbeit / Studium" — Stellen Sie eine Frage.', model: 'Frage: Was sind Sie von Beruf? oder Was studieren Sie?' },
          { kind: 'open', q: '[Teil 1 Fragen] Stichwort: "Sprachen" — Stellen Sie eine Frage.', model: 'Frage: Welche Sprachen sprechen Sie? / Antwort: Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.' },
          { kind: 'open', q: '[Teil 1 Fragen] Stichwort: "Wochenende" — Stellen Sie eine Frage.', model: 'Frage: Was machen Sie normalerweise am Wochenende?' },
          { kind: 'open', q: '[Teil 2 Monolog] Erzählen Sie: Wie sieht Ihr typischer Alltag aus?', model: 'Ich stehe um 6 Uhr auf, frühstücke und lerne am Vormittag. Nachmittags arbeite ich und abends entspanne ich mich.' },
          { kind: 'open', q: '[Teil 2 Monolog] Erzählen Sie: Was machen Sie gern im Urlaub?', model: 'Im Urlaub reise ich gern ans Meer oder in die Berge. Ich fotografiere gern und probiere lokales Essen.' },
          { kind: 'open', q: '[Teil 2 Monolog] Erzählen Sie: Wie lernen Sie Deutsch?', model: 'Ich lerne jeden Tag mit Apps, Videos und Karteikarten, weil ich bald die A2-Prüfung bestehen möchte.' },
          { kind: 'open', q: '[Teil 2 Monolog] Erzählen Sie: Was essen und trinken Sie gern?', model: 'Ich esse sehr gern Reis mit Gemüse und Hähnchen. Morgens trinke ich immer eine Tasse Kaffee.' },
          { kind: 'open', q: '[Teil 2 Monolog] Erzählen Sie: Wie wohnen Sie?', model: 'Ich wohne in einem gemütlichen Zimmer mit einem großen Fenster. Es ist ruhig und perfekt zum Lernen.' },
          { kind: 'open', q: '[Teil 3 Planen] Sie möchten am Samstag zusammen kochen. Machen Sie einen Vorschlag (Wann & Was).', model: 'Hast du am Samstag um 18 Uhr Zeit? Wir könnten zusammen Pasta kochen!' },
          { kind: 'open', q: '[Teil 3 Planen] Ihr Partner schlägt "Kino am Freitag" vor, aber Sie haben keine Zeit. Reagieren Sie höflich.', model: 'Am Freitag kann ich leider nicht, weil ich arbeiten muss. Passt es dir am Samstagabend?' },
          { kind: 'open', q: '[Teil 3 Planen] Planen Sie ein Geschenk für einen gemeinsamen Freund.', model: 'Was hältst du von einem Buch oder einem Gutschein? Er liest doch sehr gern.' },
          { kind: 'open', q: '[Teil 3 Planen] Planen Sie einen Ausflug am Sonntag (Verkehrsmittel & Treffpunkt).', model: 'Sollen wir mit dem Zug fahren? Wir können uns um 9 Uhr am Hauptbahnhof treffen.' },
          { kind: 'open', q: '[Teil 3 Planen] Beenden Sie die Planung höflich und bestätigen Sie den Termin.', model: 'Super, dann ist alles klar! Wir sehen uns am Samstag um 18 Uhr. Ich freue mich!' }
        ]
      }
    ]
  }
};

