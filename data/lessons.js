// Lekcje. `d('nazwa')` wstawia diagram z js/diagrams.js.
const d = (name) => `<figure class="diagram" data-diagram="${name}"></figure>`;
const table = (head, rows) => `<div class="scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const MODULES = [
  { id: 'start', name: 'Zanim zaczniesz', note: 'Praca i egzamin z angielskiego' },
  { id: 'law', name: 'Prawo lotnicze', note: 'LAWB' },
  { id: 'atm', name: 'Zarządzanie ruchem', note: 'ATMB' },
  { id: 'met', name: 'Meteorologia', note: 'METB' },
  { id: 'nav', name: 'Nawigacja', note: 'NAVB' },
  { id: 'acft', name: 'Statki powietrzne', note: 'ACFTB' },
  { id: 'hum', name: 'Czynniki ludzkie', note: 'HUMB' },
  { id: 'eqps', name: 'Urządzenia i systemy', note: 'EQPSB' },
  { id: 'pen', name: 'Środowisko zawodowe', note: 'PENB' },
  { id: 'adc', name: 'Kontrola lotniska', note: 'uprawnienie ADC' },
];

export const LESSONS = [
{ id: 'job1', module: 'start', title: 'Na czym polega ta praca', min: 8, src: ['pazp', 'atco'], body: `
<p>Kontroler pilnuje, żeby samoloty nie zbliżyły się do siebie za bardzo, i układa je w płynną kolejność. Robi to głosem przez radio, patrząc na ekran dozorowania albo przez okna wieży. Decyzje podejmuje co kilka sekund, a każda ma skutki za kilka minut.</p>
<h2>Trzy miejsca pracy</h2>
${table(['Organ', 'Co kontroluje', 'Uprawnienie w licencji', 'Charakter pracy'], [
['TWR, wieża', 'Drogi startowe, drogi kołowania, krąg nadlotniskowy, strefę CTR', 'ADC', 'Obserwacja wzrokowa, szybkie tempo, dużo kontaktu z lotniskiem'],
['APP, zbliżanie', 'Doloty i odloty w TMA, ustawianie kolejki do lądowania', 'APS (z dozorowaniem) lub APP (proceduralne)', 'Wektorowanie, prędkości, gęsty ruch na małej przestrzeni'],
['ACC, obszar', 'Loty w przelocie', 'ACS (z dozorowaniem) lub ACP (proceduralne)', 'Planowanie z wyprzedzeniem, praca w parze w sektorze']])}
<p>Po licencji pracuje się na konkretnych stanowiskach. Prawo do pracy w danym sektorze daje <strong>uprawnienie uzupełniające w jednostce</strong>, które trzeba regularnie odnawiać.</p>
<h2>Jak wygląda dyżur</h2>
<ul><li>Praca zmianowa, także w nocy, w weekendy i święta.</li><li>Krótkie okresy intensywnej pracy przy stanowisku przeplatane przerwami.</li><li>Formalne przejęcie stanowiska: pogoda, urządzenia, ruch, konflikty, uzgodnienia.</li><li>Rozmowy są nagrywane, a zdarzenia zgłasza się, żeby wyciągnąć z nich wnioski.</li></ul>
<h2>Czego będziesz potrzebować na co dzień</h2>
<ul><li><strong>Podzielności uwagi:</strong> słuchasz jednego pilota, planujesz drugiego, zapisujesz trzeciego.</li><li><strong>Pamięci roboczej</strong> i wyobraźni przestrzennej.</li><li><strong>Dyscypliny słownej:</strong> standardowa frazeologia, bez ozdobników.</li><li><strong>Angielskiego</strong> także poza frazeologią, gdy dzieje się coś nietypowego.</li><li><strong>Uczciwości wobec siebie:</strong> gdy nie czujesz się na siłach, zgłaszasz to i nie siadasz do pracy.</li><li><strong>Zdrowia i snu.</strong> Orzeczenie klasy 3 odnawia się przez całą karierę.</li></ul>`,
key: ['TWR = lotnisko, APP = dolot i odlot, ACC = przelot.', 'Licencja to za mało: potrzebne jest uprawnienie w konkretnej jednostce.', 'Wątpliwość co do własnej formy oznacza zgłoszenie, a nie „jakoś to będzie”.'] },

{ id: 'ksej1', module: 'start', title: 'Egzamin z angielskiego KSEJ', min: 7, src: ['ksej', 'ksejproc', 'atco'], body: `
<p>Zanim ULC wyda licencję praktykanta, trzeba wykazać angielski co najmniej na <strong>poziomie 4 ICAO</strong>. Jedną z dróg jest państwowy egzamin KSEJ w siedzibie ULC. To jedyny element tej ścieżki, którego format jest dokładnie opublikowany.</p>
<h2>Część Listening dla kandydatek</h2>
<ul><li>6 nagrań, do każdego <strong>4 pytania</strong> z odpowiedziami a, b, c. Razem 24.</li><li>Pytania widać 30 sekund przed nagraniem i przez cały czas jego trwania.</li><li>Po nagraniu jest 40 sekund na odpowiedzi. W pierwszych 10 sekundach można poprosić o powtórkę.</li><li>Powtórki kosztują. Bez utraty punktów można użyć jednej.</li></ul>
<h2>Ile trzeba mieć punktów</h2>
${table(['Poprawne', '0 powt.', '1', '2', '3', '4', '5'], [['24', '4', '4', '4', '4', '4', '3'], ['23', '4', '4', '4', '4', '3', '3'], ['22', '4', '4', '4', '3', '3', '3'], ['21', '4', '4', '3', '3', '3', '3'], ['20 i mniej', '3', '3', '3', '3', '3', '3']])}
<p class="note"><strong>Źródła się różnią.</strong> Tabela pochodzi z procedury KSEJ ATC (decyzja Prezesa ULC nr 1 z 2018 r.). Strona ULC podaje, że w teście S-ATCL wystarcza 14 z 24 przy najwyżej jednej powtórce. Ta aplikacja liczy według surowszej tabeli. Przed egzaminem zapytaj o próg w ULC.</p>
<h2>Część Speaking</h2>
<p>Trwa około 20 minut i jest nagrywana. Rozgrzewka nie jest oceniana. Potem są trzy zadania: korespondencja rutynowa, sytuacja nietypowa wymagająca wyjścia poza frazeologię oraz opis fotografii z rozmową o lotnictwie. Oceniane jest sześć kryteriów: rozumienie, słownictwo, wymowa, płynność, struktury i interakcja. <strong>O wyniku decyduje najniższa ocena.</strong></p>
<h2>Jak się przygotować</h2>
<ul><li>Codziennie słuchaj angielskiego w różnych akcentach.</li><li>Ćwicz parafrazę: gdy brakuje słowa, opisz je.</li><li>Opisuj na głos zdjęcia z lotniska: co widać, co się mogło stać, co będzie dalej.</li><li>Dopytuj, gdy nie rozumiesz. „Say again” to plus w kryterium interakcji, a nie wpadka.</li></ul>`,
key: ['Listening: 6 nagrań × 4 pytania, trzy odpowiedzi do wyboru.', 'Bezpieczny cel: co najmniej 21 z 24 i najwyżej jedna powtórka.', 'Najsłabsze kryterium wyznacza wynik całego egzaminu.'] },

{ id: 'law1', module: 'law', title: 'Organizacje, przepisy i licencja', min: 12, src: ['atco', 'pl2017'], body: `
<p>Prawo lotnicze ma trzy piętra. Na górze są standardy światowe ICAO, pod nimi rozporządzenia UE, które obowiązują wprost, a na dole przepisy krajowe.</p>
<h2>Kto jest kim</h2>
${table(['Organizacja', 'Rola'], [
['ICAO', 'Agenda ONZ z siedzibą w Montrealu. Powstała na mocy konwencji chicagowskiej z 1944 r. Wydaje załączniki i dokumenty PANS.'],
['EASA', 'Agencja UE w Kolonii. Przygotowuje przepisy, wydaje AMC i GM, nadzoruje ich stosowanie.'],
['EUROCONTROL', 'Organizacja w Brukseli. Menedżer sieci europejskiej, właściciel testów FEAST.'],
['ULC', 'Polski właściwy organ. Prezes ULC wydaje licencje.'],
['PAŻP', 'Zapewnia służby żeglugi powietrznej w FIR Warszawa. Szkoli i zatrudnia kontrolerów.'],
['PKBWL', 'Bada wypadki i poważne incydenty, żeby im zapobiegać. Nie orzeka o winie.']])}
<h2>Dokumenty, które warto kojarzyć po numerze</h2>
<ul><li>Załącznik 1 licencje, 2 przepisy ruchu, 3 meteorologia, 10 łączność, 11 służby ruchu lotniczego, 14 lotniska, 19 bezpieczeństwo.</li><li>Doc 4444 (PANS-ATM): procedury kontrolera, w tym minima separacji i frazeologia.</li><li>UE 923/2012 (SERA): przepisy ruchu. UE 2015/340: licencje ATCO. UE 2017/373: instytucje ATM/ANS. UE 376/2014: zgłaszanie zdarzeń.</li></ul>
<h2>Licencja praktykanta (S-ATCL)</h2>
<p>ATCO.B.001 wymaga: ukończonych 18 lat, szkolenia wstępnego ukończonego w ciągu 12 miesięcy przed wnioskiem, ważnego orzeczenia lekarskiego i odpowiedniego poziomu języka. Polskie przepisy dodają polski na poziomie 4. Egzaminy teoretyczne ze szkolenia zalicza się od <strong>75% punktów</strong>.</p>
<p>Z tą licencją kontrolujesz ruch pod nadzorem instruktora.</p>
<h2>Licencja kontrolera i jej uprawnienia</h2>
<ul><li><strong>ADC:</strong> lotnisko. <strong>APP</strong> i <strong>ACP:</strong> zbliżanie i obszar proceduralnie, bez radaru. <strong>APS</strong> i <strong>ACS:</strong> to samo z użyciem dozorowania.</li><li><strong>Uprawnienie w jednostce</strong> dotyczy konkretnego lotniska lub sektora i jest ważne najwyżej 3 lata. Po zmianie miejsca pracy zdobywa się nowe.</li></ul>
<h2>Terminy ważności</h2>
${table(['Co', 'Jak długo'], [['Orzeczenie klasy 3 przed 40. rokiem życia', '24 miesiące'], ['Orzeczenie klasy 3 po 40. roku życia', '12 miesięcy'], ['Angielski, poziom 4', '3 lata'], ['Angielski, poziom 5', '6 lat'], ['Angielski, poziom 6', '9 lat']])}`,
key: ['PAŻP szkoli, a licencję wydaje Prezes ULC.', 'Próg egzaminu teoretycznego: 75%.', 'Doc 4444 to podstawowa książka kontrolera, SERA to kodeks drogowy nieba.'] },

{ id: 'law2', module: 'law', title: 'Klasy przestrzeni powietrznej', min: 10, src: ['sera', 'fis', 'asm'], body: `
<p>Klasa przestrzeni mówi, kto może w niej latać, czy potrzebuje zezwolenia i od kogo jest separowany. SERA definiuje klasy od A do G. <strong>W Polsce używa się tylko C, D i G.</strong></p>
${d('airspace')}
<h2>Kto od kogo jest separowany</h2>
${table(['Klasa', 'Loty', 'Separacja', 'Zezwolenie ATC'], [
['A', 'tylko IFR', 'wszystkie od wszystkich', 'wszyscy'],
['B', 'IFR i VFR', 'wszystkie od wszystkich', 'wszyscy'],
['<strong>C</strong>', 'IFR i VFR', 'IFR od IFR, IFR od VFR', 'wszyscy'],
['<strong>D</strong>', 'IFR i VFR', 'IFR od IFR', 'wszyscy'],
['E', 'IFR i VFR', 'IFR od IFR', 'tylko IFR'],
['F', 'IFR i VFR', 'służba doradcza dla IFR', 'nikt'],
['<strong>G</strong>', 'IFR i VFR', 'brak, dostępny FIS', 'nikt']])}
<p>W klasach C i D każdy musi mieć łączność radiową. Poniżej 10 000 ft w klasach D–G obowiązuje ograniczenie do 250 kt IAS, a w klasie C dotyczy ono lotów VFR. Powyżej FL195 w całej UE jest klasa C, a w Polsce już powyżej FL095.</p>
<h2>Skróty, które usłyszysz</h2>
<ul><li><strong>CTR:</strong> strefa kontrolowana lotniska, zaczyna się od ziemi.</li><li><strong>TMA:</strong> rejon kontrolowany węzła, zaczyna się powyżej ziemi.</li><li><strong>TSA:</strong> strefa czasowo wydzielona, na wyłączność jednego użytkownika, często wojska.</li><li><strong>TRA:</strong> strefa czasowo rezerwowana, inni mogą przelecieć za zgodą.</li><li><strong>RMZ:</strong> strefa obowiązkowej łączności radiowej.</li><li><strong>TMZ:</strong> strefa obowiązkowego transpondera.</li><li><strong>EP R, EP P, EP D:</strong> strefy ograniczone, zakazane i niebezpieczne.</li></ul>`,
key: ['Polska: C, D i G. Powyżej FL095 wszędzie C.', 'C separuje IFR od VFR, a D już nie.', 'CTR sięga ziemi, TMA nie.'] },

{ id: 'law3', module: 'law', title: 'Przepisy ruchu lotniczego', min: 12, src: ['sera'], body: `
<h2>Kiedy wolno lecieć z widocznością</h2>
${table(['Wysokość', 'Klasa', 'Widzialność', 'Od chmur'], [
['10 000 ft AMSL i wyżej', 'wszystkie', '8 km', '1500 m poziomo, 1000 ft pionowo'],
['Poniżej 10 000 ft', 'wszystkie', '5 km', '1500 m poziomo, 1000 ft pionowo'],
['Do 3000 ft AMSL lub 1000 ft nad terenem', 'F i G', '5 km*', 'z dala od chmur, z widocznością ziemi']])}
<p>* Państwo może dopuścić mniej, np. 1500 m przy prędkości do 140 kt. Minima w klasie A są tylko wskazówką, bo loty VFR nie są tam dozwolone.</p>
<p>Żeby wystartować lub wylądować VFR w CTR, potrzeba pułapu 1500 ft i widzialności 5 km. Poniżej tych wartości zostaje lot specjalny VFR.</p>
<h2>Lot specjalny VFR</h2>
<p>Gdy w CTR nie ma VMC, kontroler może wydać zezwolenie specjalne VFR. Warunki: widzialność przy ziemi co najmniej 1500 m (800 m dla śmigłowców), pułap co najmniej 600 ft, z dala od chmur, zasadniczo w dzień.</p>
<h2>Pierwszeństwo</h2>
<ul><li>Z przeciwka: <strong>obaj w prawo</strong>.</li><li>Kursy zbieżne: ustępuje ten, kto ma drugiego <strong>po swojej prawej</strong>.</li><li>Wyprzedzanie: wyprzedzający omija z prawej.</li><li>Napęd silnikowy ustępuje sterowcom, szybowcom i balonom.</li><li>Lądujący ma pierwszeństwo przed lecącymi i kołującymi, a niżej lecący na podejściu przed wyżej lecącym.</li></ul>
<h2>Poziomy przelotu</h2>
${table(['Magnetyczna linia drogi', 'IFR', 'VFR'], [['000°–179°', 'nieparzyste: FL070, 090, 110…', 'nieparzyste + 500: FL075, 095…'], ['180°–359°', 'parzyste: FL080, 100, 120…', 'parzyste + 500: FL085, 105…']])}
<h2>Wysokości minimalne</h2>
<p>VFR nad miastem: 1000 ft nad najwyższą przeszkodą w promieniu 600 m. Poza nim: 500 ft. IFR: 1000 ft nad przeszkodami w promieniu 8 km, a w górach 2000 ft.</p>
<h2>Plan lotu</h2>
<p>Składa się go m.in. przed lotem kontrolowanym, przed nocnym lotem poza sąsiedztwo lotniska i przed przekroczeniem granicy, o ile państwa nie ustaliły inaczej.</p>
<ul><li>Najwcześniej 120 godzin przed odblokowaniem.</li><li>Co najmniej 3 godziny wcześniej, gdy lot może podlegać regulacji przepływu, a 60 minut w pozostałych przypadkach.</li><li>W powietrzu: tak, by ATS dostał go co najmniej 10 minut przed wlotem do przestrzeni kontrolowanej.</li></ul>
<h2>Kto o czym decyduje</h2>
<p>Ostateczna decyzja w sprawach samolotu należy do pilota dowódcy. Także przejście z IFR na VFR zaczyna pilot słowami „Cancelling my IFR flight”. Kontroler go nie proponuje.</p>`,
key: ['5 km poniżej 10 000 ft, 8 km od 10 000 ft w górę.', 'Na wschód nieparzyście, na zachód parzyście. VFR dodaje 500 ft.', 'Specjalny VFR: 1500 m i 600 ft.'] },

{ id: 'atm1', module: 'atm', title: 'Służby ruchu lotniczego', min: 9, src: ['sera', 'icao', 'slot', 'atfcm', 'atfcmum', 'lssip', 'nop'], body: `
<p>Służby ruchu lotniczego (ATS) to trzy różne usługi. Ważne, żeby ich nie mylić, bo różnią się odpowiedzialnością.</p>
${table(['Służba', 'Co daje', 'Czego nie daje'], [
['Kontrola ruchu (ATC)', 'Zezwolenia, instrukcje, separację', '–'],
['Informacja powietrzna (FIS)', 'Pogodę, ostrzeżenia, stan lotnisk, informację o ruchu', 'Separacji i zezwoleń'],
['Służba alarmowa', 'Powiadomienie i wsparcie ratownictwa', 'Prowadzenia akcji ratowniczej']])}
<h2>Pięć celów ATS</h2>
<ol><li>Zapobiegać kolizjom statków powietrznych.</li><li>Zapobiegać kolizjom z przeszkodami i pojazdami na polu manewrowym.</li><li>Usprawniać ruch i utrzymywać jego uporządkowany przepływ.</li><li>Udzielać wskazówek i informacji.</li><li>Zawiadamiać służby ratownicze i im pomagać.</li></ol>
<h2>Fazy alarmowe</h2>
<ul><li><strong>INCERFA</strong> – niepewność: brak meldunku lub przylotu w oczekiwanym czasie, zwykle 30 minut.</li><li><strong>ALERFA</strong> – alarm: obawa o bezpieczeństwo, np. dalsze próby łączności zawiodły, samolot ze zgodą na lądowanie nie wylądował w 5 minut od przewidywanego czasu i nie ma z nim łączności albo doszło do bezprawnej ingerencji.</li><li><strong>DETRESFA</strong> – niebezpieczeństwo: uzasadniona pewność, że potrzebna jest natychmiastowa pomoc, np. samolotowi musiało skończyć się paliwo.</li></ul>
<h2>Przepustowość</h2>
<p>Każdy sektor ma granicę lotów, które można bezpiecznie obsłużyć. Gdy prognoza ją przekracza, menedżer sieci w EUROCONTROL przydziela czasy startu (CTOT) albo proponuje inne trasy. Samolot czeka wtedy na ziemi, a nie w powietrzu.</p>
<p>Start powinien nastąpić od 5 minut przed CTOT do 10 minut po nim. Ten zapas jest dla kontrolera, żeby mógł ułożyć kolejkę odlotów. Gdy kolejki nie ma, samolot ma wystartować dokładnie o CTOT. Przy dużych utrudnieniach na lotnisku menedżer sieci może czasowo poszerzyć okno.</p>
<h2>Gdy samolot nie zdąży na slot</h2>
<p>Slot można przedłużyć raz, najwyżej o 10 minut. Menedżer sieci odmówi, jeśli przeciążyłoby to sektor. To, kto może poprosić, zależy od lotniska:</p>
<ul><li><strong>Zwykłe lotnisko:</strong> przewoźnik, w ciągu 20 minut przed planowanym odblokowaniem (COBT), albo wieża lub FMP, czyli stanowisko zarządzania przepływem w ośrodku kontroli. Od COBT już tylko wieża lub FMP.</li><li><strong>Advanced ATC Tower:</strong> podobnie. Gdy samolot ruszy ze stanowiska albo minie COBT, zależnie od tego, co nastąpi wcześniej, prosi już tylko wieża lub FMP.</li><li><strong>Lotnisko A-CDM:</strong> tylko wieża lub FMP, i dopiero po zgodzie na uruchomienie. Pilot prosi wtedy wieżę na częstotliwości. Przed tą zgodą przewoźnik aktualizuje TOBT, czyli godzinę gotowości.</li></ul>
<p>A-CDM to wspólne planowanie odlotu przez lotnisko, przewoźników i kontrolę. W Polsce ma je Lotnisko Chopina. Według raportu za 2025 rok działało tam tylko lokalnie, bez pełnej wymiany danych z menedżerem sieci, więc aktualne zasady sprawdź w AIP.</p>
<p>Advanced ATC Tower to prostsze połączenie z menedżerem sieci, dla lotnisk bez A-CDM. Gdy samolot opuści stanowisko, wieża wysyła przewidywany czas startu (TTOT), czas kołowania i SID. Plan sieci na 2026 rok wymieniał Gdańsk, Kraków, Katowice i Wrocław.</p>`,
key: ['FIS informuje, ATC separuje.', 'INCERFA → ALERFA → DETRESFA.', 'Slot CTOT chroni sektor przed przeciążeniem.'] },

{ id: 'atm2', module: 'atm', title: 'Wysokościomierz i poziomy lotu', min: 10, src: ['fis', 'sera'], body: `
<p>Wysokościomierz to barometr wyskalowany w stopach. Pokazuje wysokość nad miejscem, w którym panuje ustawione ciśnienie. Żeby samoloty były odseparowane pionowo, muszą korzystać z tej samej nastawy.</p>
${d('altimetry')}
${table(['Nastawa', 'Co pokazuje', 'Nazwa'], [['QNH', 'wysokość nad poziomem morza', 'altitude, wysokość bezwzględna'], ['QFE', 'wysokość nad lotniskiem', 'height, wysokość względna'], ['1013,2 hPa', 'poziom w atmosferze standardowej', 'flight level, FL']])}
<h2>Przejście w Polsce</h2>
<p>W FIR Warszawa wysokość przejściowa to <strong>6500 ft</strong>. Podczas wznoszenia pilot zmienia na niej nastawę z QNH na 1013. Podczas zniżania wraca do QNH na poziomie przejściowym: <strong>FL80</strong>, a przy bardzo niskim ciśnieniu <strong>FL90</strong>.</p>
<h2>Policz sama</h2>
<p>1 hPa to około 30 ft. QNH wynosi 983. Różnica do 1013 to 30 hPa, czyli około 900 ft. FL80 leży więc naprawdę na 7100 ft, tylko 600 ft nad wysokością przejściową. To za mało, dlatego poziom przejściowy rośnie do FL90.</p>
<h2>Pułapka</h2>
<p>Samolot leci z wyżu do niżu bez zmiany nastawy. Wysokościomierz pokazuje ciągle to samo, a samolot jest coraz niżej. Dlatego kontroler podaje QNH, a pilot zawsze je powtarza.</p>`,
key: ['Polska: TA 6500 ft, TL FL80 lub FL90.', '1 hPa ≈ 30 ft.', 'Niższe QNH = poziomy lotu leżą niżej.'] },

{ id: 'atm3', module: 'atm', title: 'Separacja', min: 13, src: ['doc4444', 'atsreg', 'icao'], body: `
<p>Separacja to minimalna odległość, której nie wolno naruszyć. Wystarczy jeden jej rodzaj: pionowa <em>albo</em> pozioma. Gdy jedną się traci, druga musi już być zapewniona.</p>
${d('separation')}
<h2>Pionowa</h2>
<ul><li>Do FL290: 1000 ft.</li><li>FL290–FL410 (RVSM): 1000 ft między samolotami zatwierdzonymi, 2000 ft, gdy jeden nie jest zatwierdzony.</li><li>Powyżej FL410: 2000 ft.</li></ul>
<p>Poziom opuszczony przez jeden samolot możesz dać drugiemu, gdy pierwszy zgłosi, że go opuścił. Nie rób tego przy silnej turbulencji ani przy dużej różnicy osiągów: poczekaj, aż minie kolejny bezpieczny poziom.</p>
<h2>Między odlotami</h2>
<ul><li><strong>1 minuta:</strong> trasy rozchodzą się zaraz po starcie o co najmniej 45°.</li><li><strong>2 minuty:</strong> ta sama trasa, a pierwszy jest szybszy o co najmniej 40 kt.</li></ul>
<p>Gdy ślad aerodynamiczny wymaga więcej, liczy się większa wartość.</p>
<h2>Pozioma z dozorowaniem</h2>
<ul><li>5 NM w kontroli obszaru.</li><li>3 NM w rejonie lotnisk, jeżeli pozwala na to system i zatwierdzenie.</li></ul>
<h2>Turbulencja w śladzie</h2>
<p>Każde skrzydło wytwarzające siłę nośną zostawia za sobą dwa wiry. Opadają i dryfują z wiatrem. Najsilniejsze są za samolotem ciężkim, wolnym i lecącym bez klap.</p>
${table(['Leci pierwszy', 'Leci za nim', 'Odległość', 'Start z tego samego miejsca'], [
['SUPER (A380)', 'HEAVY', '5 NM', '2 min'], ['SUPER', 'MEDIUM', '7 NM', '3 min'], ['SUPER', 'LIGHT', '8 NM', '3 min'],
['HEAVY', 'HEAVY', '4 NM', '–'], ['HEAVY', 'MEDIUM', '5 NM', '2 min'], ['HEAVY', 'LIGHT', '6 NM', '2 min'], ['MEDIUM', 'LIGHT', '5 NM', '2 min']])}
<p>Odległość z tabeli obowiązuje, gdy samolot leci dokładnie za cięższym na tej samej wysokości lub mniej niż 1000 ft niżej, a także gdy oba używają tej samej drogi. Gdy minimum radarowe jest inne, liczy się większa wartość. Załoga HEAVY dodaje w pierwszej łączności słowo „heavy”, a załoga A380 „super”.</p>
<p>Przy starcie następnego samolotu ze środkowej części drogi dodaje się minutę. Na niektórych lotniskach działa dokładniejszy podział RECAT-EU, dlatego w pracy zawsze obowiązuje instrukcja operacyjna jednostki.</p>
<h2>Na lotnisku</h2>
<p>Podstawowa zasada brzmi: jedna droga startowa, jeden użytkownik. Zmniejszone minima są możliwe tylko w określonych warunkach.</p>`,
key: ['1000 ft lub 5 NM (3 NM przy lotnisku).', 'HEAVY przed MEDIUM 5 NM, przed LIGHT 6 NM.', 'Najpierw zapewnij nową separację, dopiero potem oddaj starą.'] },

{ id: 'atm4', module: 'atm', title: 'Radiotelefonia', min: 15, src: ['sera', 'doc4444', 'doc4444pl', 'gen17', 'icao'], body: `
<p>Na częstotliwości mówi jedna osoba naraz. Dlatego wiadomości są krótkie, w stałej kolejności i ze stałych słów.</p>
<h2>Budowa wiadomości</h2>
<p class="rt"><span>LOT 3AB</span> <span>descend altitude 4000 feet</span> <span>QNH 1015</span></p>
<p>Kontroler: znak wywoławczy, potem treść. Pilot powtarza treść i kończy swoim znakiem.</p>
<h2>Pętla bezpieczeństwa</h2>
<ol><li>Zezwolenie kontrolera.</li><li>Powtórzenie pilota (readback).</li><li>Sprawdzenie powtórzenia (hearback).</li><li>Natychmiastowa poprawka, jeśli coś się nie zgadza: „Negative, …”.</li></ol>
<h2>Co pilot powtarza zawsze</h2>
<ul><li>zezwolenia na lot,</li><li>zgody dotyczące drogi startowej: zajęcie, start, lądowanie, przecięcie, oczekiwanie przed nią,</li><li>drogę w użyciu, nastawę wysokościomierza, kod SSR, nowy kanał,</li><li>poziom, kurs i prędkość,</li><li>poziom przejściowy.</li></ul>
<h2>Liczby</h2>
${table(['Zapis', 'Jak mówimy'], [['kurs 090', 'heading zero niner zero'], ['FL180', 'flight level one eight zero'], ['FL200', 'flight level two hundred'], ['4000 ft', 'four thousand feet'], ['118,305', 'one one eight decimal three zero five'], ['QNH 1000', 'QNH one thousand'], ['squawk 2647', 'squawk two six four seven'], ['squawk 7000', 'squawk seven thousand']])}
<h2>Zasady, które obowiązują w Polsce</h2>
<p>AIP Polska (GEN 1.7) podaje różnice wobec frazeologii ICAO:</p>
<ul><li>Po angielsku nie mówisz „to” przed liczbą poziomu, wysokości ani prędkości, bo brzmi jak „two”: „climb flight level 180”, „reduce speed 220 knots”. Teksty EASA mają tu „climb to”, więc możesz usłyszeć obie wersje.</li><li>Przed wysokością bezwzględną mówisz „altitude”, także po polsku: „zniżaj altitude cztery tysiące stóp”.</li><li>FL100 to „flight level one hundred”, po polsku „poziom sto”. „One zero zero” łatwo pomylić z „one one zero”.</li><li>„Go around” („drugi krąg”) mówisz tylko wtedy, gdy każesz odejść. Gdy tylko uprzedzasz, mówisz „missed approach” („nieudane podejście”).</li><li>Błędne powtórzenie poprawiasz słowem „negative” („nieprawidłowo”) i od razu podajesz właściwą treść, bez „I say again”.</li></ul>
<h2>Słowa, których nie wolno mylić</h2>
<ul><li><strong>ROGER</strong>: odebrałem. To nie jest zgoda ani odpowiedź „tak”.</li><li><strong>WILCO</strong>: zrozumiałem i wykonam.</li><li><strong>AFFIRM / NEGATIVE</strong>: tak / nie.</li><li><strong>STANDBY</strong>: czekaj.</li><li><strong>APPROVED / UNABLE</strong>: zgoda / nie mogę.</li><li><strong>TAKE-OFF</strong>: tylko przy samej zgodzie na start lub jej odwołaniu. Poza tym „departure”.</li><li><strong>CONTACT / MONITOR</strong>: zmień częstotliwość i zgłoś się / zmień częstotliwość i czekaj, aż Cię wywołają.</li><li><strong>SAY AGAIN / READ BACK</strong>: powtórz swoją wiadomość / powtórz moją wiadomość.</li><li><strong>CORRECTION / DISREGARD</strong>: pomyłka, poprawnie jest… / zignoruj.</li></ul>
<h2>Zatrzymanie startu</h2>
<ul><li>Samolot jeszcze stoi: „hold position, cancel take-off, I say again, cancel take-off”, a potem powód.</li><li>Samolot już się rozpędza: „stop immediately”, powtórzone ze znakiem wywoławczym.</li></ul>
<h2>Pojazdy</h2>
<p>Z kierowcami na polu manewrowym rozmawiasz tymi samymi zwrotami co z pilotami. Jedyna różnica: zamiast „taxi” mówisz „proceed”.</p>
<h2>Czytelność</h2>
<p>Na pytanie „how do you read” odpowiada się w skali od 1 do 5: 1 nieczytelna, 2 czytelna chwilami, 3 czytelna z trudem, 4 czytelna, 5 doskonale czytelna.</p>`,
key: ['Zgoda, readback, hearback, poprawka.', 'Cyfry osobno. Równe setki i tysiące jako hundred i thousand.', 'ROGER nie znaczy „tak”.'] },

{ id: 'atm5', module: 'atm', title: 'Zezwolenia, wektorowanie i koordynacja', min: 11, src: ['sera', 'icao', 'doc4444'], body: `
<h2>Co zawiera zezwolenie</h2>
<ol><li>Znak wywoławczy.</li><li>Granica zezwolenia, zwykle lotnisko docelowe.</li><li>Trasa lub procedura odlotu (SID).</li><li>Poziom.</li><li>Inne instrukcje: kod SSR, slot, łączność.</li></ol>
<p class="rt"><span>LOT 3AB</span> <span>cleared to Gdańsk</span> <span>flight planned route</span> <span>climb altitude 6000 feet</span> <span>squawk 2647</span></p>
<p>Przykład jest uproszczony i służy do nauki kolejności. „Flight planned route” znaczy: trasą z planu lotu. Tego zwrotu nie używa się, gdy zmieniasz wydane już zezwolenie.</p>
<h2>Instrukcja a zezwolenie</h2>
<p>Zezwolenie pozwala lecieć na określonych warunkach. Instrukcja nakazuje konkretne działanie: skręć, zniż się, utrzymaj prędkość. Pilot, który nie może jej wykonać, mówi „unable” i podaje powód. Może też poprosić o inne zezwolenie.</p>
<h2>Wektorowanie</h2>
<ul><li>Podajesz kurs i mówisz, po co go zmieniasz.</li><li>Gdy sprowadzasz lot IFR z trasy, to Ty dbasz o wysokość nad przeszkodami.</li><li>Przy separacji 5 NM nie zbliżasz samolotu do granicy sektora bardziej niż na 2,5 NM, chyba że uzgodniono inaczej.</li><li>Do przestrzeni niekontrolowanej kierujesz tylko w sytuacji awaryjnej, przy omijaniu pogody lub na prośbę pilota.</li><li>Na koniec: „resume own navigation”, z podaniem pozycji.</li></ul>
<h2>Koordynacja</h2>
<p>Przestrzeń jest podzielona na sektory i jednostki. Zanim samolot przekroczy granicę, obie strony muszą znać warunki przekazania: punkt, poziom, czas i ograniczenia. Robi się to systemowo (OLDI), przez telefon albo na podstawie stałego porozumienia (LoA).</p>
<ul><li><strong>Transfer of communication:</strong> pilot przechodzi na nową częstotliwość.</li><li><strong>Transfer of control:</strong> odpowiedzialność przechodzi na następnego kontrolera.</li></ul>
<p>Te momenty mogą się różnić. Dopóki nie masz kontroli, nie zmieniasz lotu bez zgody poprzedniego kontrolera („released for climb”, „released for descent”).</p>`,
key: ['Znak, granica, trasa, poziom, reszta.', 'Najpierw koordynacja, potem przekazanie.', 'Łączność i odpowiedzialność przechodzą osobno.'] },

{ id: 'atm6', module: 'atm', title: 'Sieci bezpieczeństwa', min: 8, src: ['doc4444', 'icao', 'sera', 'apw'], body: `
<p>Sieć bezpieczeństwa to ostatnia bariera. Nie służy do codziennej separacji, tylko ostrzega, gdy rośnie ryzyko.</p>
${table(['System', 'Gdzie', 'Przed czym ostrzega'], [
['STCA', 'u kontrolera', 'przed naruszeniem separacji, które grozi lub już trwa'], ['MSAW', 'u kontrolera', 'przed zejściem poniżej bezpiecznej wysokości'], ['APW', 'u kontrolera', 'przed wlotem bez zgody w chronioną przestrzeń'], ['ACAS / TCAS II', 'na pokładzie', 'przed zderzeniem z innym samolotem'], ['TAWS / GPWS', 'na pokładzie', 'przed niebezpiecznym zbliżeniem do ziemi']])}
<p>GPWS ostrzega między innymi przed zbyt szybkim zniżaniem, utratą wysokości po starcie i lotem poniżej ścieżki. TAWS to GPWS, który patrzy też na teren przed samolotem.</p>
<h2>Gdy alarm włączy się u Ciebie</h2>
<ul><li><strong>STCA i APW:</strong> od razu oceniasz sytuację i w razie potrzeby działasz, żeby utrzymać lub przywrócić odstęp.</li><li><strong>MSAW, samolot wektorowany:</strong> każesz natychmiast się wznosić do bezpiecznej wysokości, a jeśli trzeba, dajesz nowy kurs.</li><li><strong>MSAW, inny samolot:</strong> ostrzegasz załogę i każesz sprawdzić wysokość: „low altitude warning, check your altitude immediately”, i podajesz QNH.</li></ul>
<h2>TCAS krok po kroku</h2>
<ul><li><strong>TA</strong> (traffic advisory): załoga szuka ruchu i przygotowuje się na RA. Z powodu samego TA nie wykonuje manewru.</li><li><strong>RA</strong> (resolution advisory): pilot natychmiast wykonuje polecenie pionowe, np. „climb”, nawet wbrew instrukcji kontrolera. RA może też tylko czegoś zabronić, np. zniżania. Wyjątek: gdy wykonanie RA zagroziłoby samolotowi. Ostrzeżenia o ziemi, przeciągnięciu i uskoku wiatru są ważniejsze niż TCAS.</li><li>Po zakończeniu: „Clear of conflict”, a samolot wraca do zezwolenia.</li></ul>
<h2>Twoja rola podczas RA</h2>
<p>Pilot mówi „TCAS RA”. Odpowiadasz „Roger” i <strong>nie wydajesz temu samolotowi instrukcji zmieniających lot</strong>, dopóki nie zgłosi „Clear of conflict”. Jeśli Twoje polecenie jest sprzeczne z RA, usłyszysz „unable, TCAS RA”. Za separację odpowiadasz znowu, gdy potwierdzisz meldunek, że samolot wrócił do zezwolenia, albo gdy pilot potwierdzi nowe zezwolenie. Nad Überlingen w 2002 r. jedna załoga posłuchała kontrolera, a druga TCAS. Samoloty się zderzyły.</p>
<p>TCAS nie zmienia zwykłych zasad. Samolotom, które go mają, dajesz taką samą separację jak innym.</p>`,
key: ['RA ma pierwszeństwo przed kontrolerem.', 'STCA: samoloty. MSAW: teren. APW: strefy.', 'Alarm: od razu oceń sytuację i w razie potrzeby działaj.'] },

{ id: 'met1', module: 'met', title: 'Atmosfera, ciśnienie i fronty', min: 9, src: ['atco'], body: `
<h2>Atmosfera wzorcowa (ISA)</h2>
<ul><li>Na poziomie morza 15°C i 1013,25 hPa.</li><li>Temperatura spada o około 2°C na 1000 ft.</li><li>Tropopauza leży na około 36 000 ft, gdzie jest −56,5°C.</li></ul>
<p>Prawie cała pogoda dzieje się pod tropopauzą, w troposferze.</p>
<h2>Wyż i niż</h2>
<p>Na półkuli północnej powietrze krąży wokół niżu przeciwnie do wskazówek zegara, a wokół wyżu zgodnie z nimi. Gdy stoisz tyłem do wiatru, niż masz po lewej.</p>
<h2>Fronty</h2>
${table(['', 'Ciepły', 'Chłodny'], [['Chmury', 'warstwowe, coraz niższe: Ci, Cs, As, Ns', 'kłębiaste: TCU, CB'], ['Opad', 'długi, jednostajny', 'krótki, intensywny'], ['Problem dla ATC', 'niski pułap, mgła, oblodzenie', 'burze, porywy, zmiana kierunku drogi'], ['Po przejściu', 'cieplej', 'chłodniej, wiatr skręca w prawo, ciśnienie rośnie']])}
<h2>Mgła</h2>
<ul><li><strong>Radiacyjna:</strong> pogodna noc, słaby wiatr, wilgoć. Znika po wschodzie słońca.</li><li><strong>Adwekcyjna:</strong> ciepłe, wilgotne powietrze nad zimnym podłożem. Może trwać całą dobę i przychodzić z wiatrem.</li></ul>
<h2>Po co to kontrolerowi</h2>
<p>Zmiana wiatru to zmiana drogi startowej i przebudowa całej kolejki. Spadek widzialności to większe odstępy i mniejsza przepustowość. Dobry kontroler planuje to przed pierwszą prośbą pilota.</p>`,
key: ['ISA: 15°C, 1013 hPa, −2°C na 1000 ft.', 'Front chłodny: CB, porywy, wiatr skręca w prawo.', 'Z wysokiego w niskie: wysokościomierz zawyża.'] },

{ id: 'met2', module: 'met', title: 'Zagrożenia pogodowe', min: 8, src: ['sera'], body: `
${table(['Zjawisko', 'Dlaczego groźne', 'Co robi kontroler'], [
['Burza (CB)', 'turbulencja, grad, oblodzenie, piorun', 'daje miejsce na omijanie, przekazuje meldunki innych załóg, ostrzega sąsiedni sektor'],
['Uskok wiatru, microburst', 'nagła utrata prędkości przy ziemi', 'natychmiast ostrzega o zgłoszonym uskoku'],
['Oblodzenie', 'gorszy profil skrzydła, większa masa', 'umożliwia zmianę poziomu'],
['Turbulencja', 'urazy, trudności w utrzymaniu poziomu', 'zbiera meldunki, daje inny poziom'],
['Pył wulkaniczny', 'gaśnięcie silników', 'prowadzi z dala od chmury pyłu'],
['Mgła, niski pułap', 'nie widać drogi startowej', 'procedury przy małej widzialności, większe odstępy']])}
<h2>Oblodzenie</h2>
<p>Najgroźniejsza jest przechłodzona woda, zwykle od 0 do −20°C. Duże krople (marznący deszcz) tworzą przezroczysty lód na dużej powierzchni skrzydła.</p>
<h2>Microburst</h2>
<p>Prąd zstępujący uderza w ziemię i rozchodzi się na boki. Samolot najpierw dostaje wiatr czołowy i zyskuje siłę nośną, a kilka sekund później wiatr tylny odbiera mu prędkość.</p>
<h2>Kiedy pilot prosi o ominięcie</h2>
<p>Pytasz o potrzebny kurs i odległość, sprawdzasz ruch i sąsiedni sektor, a potem wydajesz zgodę: „Deviation left approved, report clear of weather”. Jeśli nie możesz, proponujesz inną możliwość. Pilot widzi chmurę na radarze pogodowym, a Ty możesz jej nie widzieć.</p>`,
key: ['CB oznacza wszystkie zagrożenia naraz.', 'Uskok wiatru przekazujesz natychmiast.', 'Oblodzenie: od 0 do −20°C w chmurze.'] },

{ id: 'met3', module: 'met', title: 'METAR, TAF i SIGMET', min: 11, src: ['atco', 'pansmet'], body: `
<h2>Rozkodujmy razem</h2>
<p class="code">EPWA 311200Z 24012G25KT 4000 -SNRA BKN008 OVC015 01/M00 Q0998</p>
${table(['Grupa', 'Znaczenie'], [
['EPWA', 'Warszawa, Lotnisko Chopina'], ['311200Z', '31. dzień miesiąca, 12:00 UTC'], ['24012G25KT', 'wiatr z 240°, 12 węzłów, w porywach 25'], ['4000', 'widzialność 4000 m'], ['-SNRA', 'słaby śnieg z deszczem'], ['BKN008', '5–7 oktantów na 800 ft'], ['OVC015', 'pełne pokrycie na 1500 ft'], ['01/M00', 'temperatura 1°C, punkt rosy nieco poniżej zera'], ['Q0998', 'QNH 998 hPa']])}
<h2>Kody do zapamiętania</h2>
<ul><li>FEW 1–2, SCT 3–4, BKN 5–7, OVC 8 oktantów.</li><li>FG mgła: widzialność poniżej 1000 m. BR zamglenie: od 1000 do 5000 m włącznie. HZ zmętnienie: 5000 m lub mniej, z cząstek stałych, a nie z kropel wody.</li><li>Wyjątek: MIFG (cienka, przy ziemi), BCFG (płaty), PRFG (na części lotniska) i VCFG (w pobliżu) można podać także przy widzialności 1000 m i większej.</li><li>RA deszcz, SN śnieg, DZ mżawka, GR grad, TS burza, SH przelotny, FZ marznący.</li><li>Minus słabe, plus silne, brak znaku umiarkowane.</li><li>VRB: wiatr zmienny. Przy wietrze poniżej 3 kt wystarczy zmiana kierunku o 60°, przy silniejszym o 180°.</li><li>R29/0600: RVR na drodze 29 wynosi 600 m.</li><li>NOSIG: przez dwie godziny bez istotnych zmian.</li><li>CAVOK: co najmniej 10 km, bez istotnych chmur i pogody.</li></ul>
<p>Pułap to najniższa warstwa BKN lub OVC. W przykładzie wynosi 800 ft.</p>
<h2>Trzy depesze, trzy zadania</h2>
<ul><li><strong>METAR / SPECI:</strong> co jest teraz.</li><li><strong>TAF:</strong> co będzie na lotnisku. BECMG to trwała zmiana, TEMPO przejściowa, za każdym razem krótsza niż godzina. PROB30 i PROB40 to prawdopodobieństwo w procentach.</li><li><strong>SIGMET:</strong> groźne zjawiska w całym FIR. Jest ważny najwyżej 4 godziny, a dla pyłu wulkanicznego i cyklonów do 6.</li></ul>
<p>Czas w TAF zapisuje się jako dzień i godzinę UTC: „BECMG 1514/1516” to 15. dzień miesiąca, między 14:00 a 16:00.</p>
<p class="note">Wiatr w METAR podaje się względem północy geograficznej. Wieża podaje go względem magnetycznej, tak jak oznaczenia dróg startowych.</p>`,
key: ['Wiatr: skąd wieje, w węzłach.', 'Wysokość chmur w setkach stóp.', 'METAR to teraźniejszość, TAF to prognoza.'] },

{ id: 'nav1', module: 'nav', title: 'Kurs, wiatr i rachunek w głowie', min: 11, src: ['atco'], body: `
<h2>Jednostki</h2>
<ul><li>1 NM = 1852 m, czyli jedna minuta szerokości geograficznej.</li><li>1 węzeł (kt) = 1 NM na godzinę.</li><li>1 ft = 0,3048 m.</li></ul>
<h2>Cztery prędkości</h2>
<p><strong>IAS</strong> widzi pilot na przyrządzie. <strong>TAS</strong> to prędkość względem powietrza, rośnie z wysokością przy stałej IAS. <strong>GS</strong> to prędkość względem ziemi, czyli TAS z wiatrem, i to ją widzisz na radarze. <strong>Mach</strong> to ułamek prędkości dźwięku, używany wysoko.</p>
<h2>Rachunek kontrolera</h2>
${table(['GS', 'Mil na minutę'], [['120 kt', '2'], ['180 kt', '3'], ['240 kt', '4'], ['300 kt', '5'], ['360 kt', '6'], ['420 kt', '7'], ['480 kt', '8']])}
<p>Samolot z GS 420 ma 35 NM do punktu: 35 ÷ 7 = 5 minut. Ćwicz to codziennie. Pojawia się i w selekcji, i przy pracy.</p>
<ul><li><strong>Doganianie:</strong> liczy się różnica prędkości. 480 za 420 to 60 kt, czyli 1 NM na minutę.</li><li><strong>Lot na wprost:</strong> prędkości się dodają. 480 i 420 to 900 kt, czyli 15 NM na minutę.</li><li><strong>Wznoszenie:</strong> najpierw minuty (różnica wysokości ÷ ft/min), potem mile (minuty × mile na minutę).</li></ul>
<h2>Wiatr</h2>
<p>Wiatr boczny znosi samolot. Pilot skręca nos <strong>pod wiatr</strong>, żeby utrzymać linię drogi. Dlatego heading (gdzie patrzy nos) i track (gdzie samolot naprawdę leci) to różne wartości.</p>
<h2>Kursy</h2>
<ul><li>Przeciwny: do 180° dodaj 180, powyżej odejmij.</li><li>Północ geograficzna i magnetyczna różnią się o deklinację. Wschodnią odejmujesz od kursu geograficznego, żeby dostać magnetyczny, a zachodnią dodajesz.</li></ul>
<h2>Zegar</h2>
${d('clock')}
<p>Informację o ruchu podajesz względem lotu samolotu: „Traffic, two o’clock, five miles, crossing right to left, flight level one one zero”.</p>`,
key: ['GS ÷ 60 = mile na minutę.', 'Nos pod wiatr.', 'Zegar liczysz od nosa samolotu, a nie od północy.'] },

{ id: 'nav2', module: 'nav', title: 'Pomoce nawigacyjne, ILS i PBN', min: 10, src: ['atco', 'icao', 'doc4444'], body: `
${table(['Pomoc', 'Co daje', 'Zakres'], [['NDB', 'kierunek do stacji (przez ADF)', 'LF/MF'], ['VOR', 'radial, czyli namiar od stacji', 'VHF'], ['DME', 'odległość skośną', 'UHF'], ['ILS', 'prowadzenie do drogi startowej', 'VHF i UHF'], ['GNSS', 'pozycję, prędkość i czas', 'satelity']])}
<p>Radial liczy się od stacji: na radialu 090 samolot jest na wschód od niej, bez względu na kurs. Nad samą stacją DME pokazuje wysokość w milach, a nie zero.</p>
<h2>ILS</h2>
<p><strong>Localizer</strong> prowadzi w osi drogi, <strong>glide path</strong> po ścieżce, zwykle 3°. Kontroler wektoruje tak, żeby samolot przeciął localizer pod kątem do 45° i poniżej ścieżki.</p>
<h2>Dwie reguły na 3°</h2>
<ul><li>Wysokość nad progiem ≈ odległość × 300 ft. Na 8 NM to 2400 ft. Odwrotnie: zniżenie o 12 000 ft wymaga 40 NM.</li><li>Prędkość zniżania ≈ GS × 5. Przy 140 kt to 700 ft/min.</li></ul>
<h2>Kategorie podejścia precyzyjnego</h2>
<p>CAT I: decyzja nie niżej niż 200 ft, RVR co najmniej 550 m. CAT II i III pozwalają lądować przy gorszej widzialności, ale wymagają wyposażenia, przeszkolonej załogi i procedur LVP na lotnisku.</p>
<h2>GNSS i PBN</h2>
<p>Do pozycji trójwymiarowej potrzeba 4 satelitów. Nawigacja oparta na charakterystykach (PBN) mówi, jak dokładnie samolot ma lecieć, a nie z jakiego urządzenia korzysta.</p>
<ul><li><strong>RNAV 5, RNAV 1:</strong> dokładność w milach przez 95% czasu.</li><li><strong>RNP:</strong> to samo, a dodatkowo samolot sam pilnuje dokładności i alarmuje załogę.</li></ul>
<p>Zakłócenia GNSS zdarzają się coraz częściej. Pilot zgłasza „GPS jamming”, a kontroler ma wtedy gotowe wektorowanie lub pomoce naziemne.</p>`,
key: ['VOR: radial. DME: odległość skośna. ILS: oś i ścieżka.', '300 ft na milę i GS × 5.', 'RNP = RNAV z samokontrolą i alarmem.'] },

{ id: 'acft1', module: 'acft', title: 'Jak lata samolot', min: 10, src: ['atco', 'doc4444'], body: `
<h2>Cztery siły</h2>
<p>W locie poziomym siła nośna równoważy ciężar, a ciąg opór. Siła nośna rośnie z kwadratem prędkości i z kątem natarcia, ale tylko do kąta krytycznego. Po jego przekroczeniu skrzydło się <strong>przeciąga</strong>, niezależnie od prędkości.</p>
<h2>Sterowanie</h2>
<ul><li>Lotki: przechylenie, czyli zakręt.</li><li>Ster wysokości: pochylenie.</li><li>Ster kierunku: odchylenie.</li><li>Klapy i sloty: większa siła nośna przy małej prędkości.</li><li>Hamulce aerodynamiczne: szybsze zniżanie lub zwalnianie.</li></ul>
<h2>Czego nie poprosisz</h2>
<ul><li><strong>Zniż się i zwolnij jednocześnie.</strong> Odrzutowiec zwykle zrobi dobrze tylko jedno. Podaj kolejność: „reduce speed, then descend”.</li><li><strong>Zwolnij do 160 kt na 20 NM.</strong> Za wcześnie na klapy i podwozie.</li><li><strong>Wznoś się 3000 ft/min na FL370</strong> pełnym samolotem. Blisko pułapu zapas ciągu jest mały.</li></ul>
<h2>Jak sterować prędkością</h2>
<ul><li>Na FL250 i wyżej podajesz liczbę Macha w krokach po 0,01. Niżej podajesz IAS w krokach po 10 kt.</li><li>„Minimum clean speed” to najmniejsza prędkość bez klap, hamulców aerodynamicznych i podwozia. Dla odrzutowców to zwykle blisko 220 kt.</li><li>Na podejściu pośrednim i końcowym zmieniasz prędkość najwyżej o 20 kt.</li><li>Od 4 NM przed progiem i w holdingu nie sterujesz prędkością.</li><li>Przy tej samej IAS samolot lecący niżej ma mniejszą TAS. Podczas zniżania drugi samolot dogania więc pierwszy.</li></ul>
<h2>Start i lądowanie</h2>
<p>Rozbieg wydłużają: duża masa, wysoka temperatura, wysoko położone lotnisko, wiatr tylny, mokra nawierzchnia i droga pod górę. Pod wiatr samolot osiąga potrzebną prędkość powietrzną szybciej.</p>
<h2>Zakręt standardowy</h2>
<p>3° na sekundę, czyli pełne koło w 2 minuty. Przy dużej prędkości samoloty skręcają wolniej, więc konflikt trzeba rozwiązywać wcześniej.</p>`,
key: ['Przeciągnięcie to kwestia kąta, a nie prędkości.', 'Zwolnij albo zniż się, rzadko jedno i drugie naraz.', 'Zakręt standardowy: 3° na sekundę.'] },

{ id: 'acft2', module: 'acft', title: 'Typy, kategorie i przyrządy', min: 9, src: ['doc4444', 'icao', 'doc8168'], body: `
<h2>Kategorie turbulencji w śladzie</h2>
${table(['Kategoria', 'Masa startowa (MTOW)', 'Przykłady'], [['LIGHT (L)', 'do 7000 kg', 'C172, DA42'], ['MEDIUM (M)', 'ponad 7000 i poniżej 136 000 kg', 'A320, B738, E190, AT76'], ['HEAVY (H)', '136 000 kg i więcej', 'B77W, B788, A333'], ['SUPER (J)', 'według Doc 8643', 'A388']])}
<h2>Kategorie podejścia</h2>
${table(['Kat.', 'Prędkość nad progiem'], [['A', 'poniżej 91 kt'], ['B', '91–120 kt'], ['C', '121–140 kt'], ['D', '141–165 kt'], ['E', '166–210 kt']])}
<p>To dwie niezależne klasyfikacje. Liczy się typ samolotu, a nie jego masa danego dnia. Pierwsza decyduje o odstępach, druga o minimach i promieniach zakrętów w procedurach.</p>
<h2>Napęd a sekwencja</h2>
<ul><li><strong>Tłokowe:</strong> wolne, niskie, często VFR.</li><li><strong>Turbośmigłowe:</strong> np. ATR. Dobrze zwalniają i wznoszą się nisko, ale w przelocie są wolniejsze.</li><li><strong>Turbowentylatorowe:</strong> szybkie, najekonomiczniejsze wysoko, źle znoszą długi lot nisko.</li></ul>
<h2>Przyrządy i ich awarie</h2>
<ul><li>Prędkościomierz: ciśnienie całkowite (Pitot) i statyczne.</li><li>Wysokościomierz i wariometr: tylko statyczne. Gdy otwory statyczne się zatkają, wysokościomierz zamarza, a transponder może nadawać błędną wysokość.</li><li>Zablokowany Pitot oznacza „unreliable airspeed”. Pomagasz, podając GS i dając spokój.</li></ul>
<h2>Dekompresja</h2>
<p>Załoga zniża się szybko, zwykle do około 10 000 ft, czasem z zakrętem. Może nie zdążyć uprzedzić ani ustawić kodu 7700. Zwalniasz przestrzeń pod samolotem, informujesz pozostałych i podajesz minimalną wysokość lotu oraz QNH.</p>
<p>Skąd 10 000 ft? ICAO nie wyznacza poziomu, do którego trzeba się zniżyć. Załącznik 6 wymaga jednak zapasu tlenu na czas, gdy ciśnienie w kabinie jest niższe niż 700 hPa, a to odpowiada około 10 000 ft. Nad górami samolot może zatrzymać się wyżej.</p>`,
key: ['Granice masy: 7 t i 136 t.', 'Kategorie A–E zależą od prędkości nad progiem.', 'Emergency descent: oczyść poziomy poniżej.'] },

{ id: 'hum1', module: 'hum', title: 'Człowiek, błąd i zmęczenie', min: 10, src: ['atco', 'atsreg', 'zdarzenia'], body: `
<h2>Świadomość sytuacyjna</h2>
<ol><li><strong>Widzę:</strong> dwa samoloty na FL340.</li><li><strong>Rozumiem:</strong> ich tory się przecinają.</li><li><strong>Przewiduję:</strong> za 6 minut będą 2 NM od siebie.</li></ol>
<p>Kontrolerzy nazywają to „obrazem”. Gdy czujesz, że go tracisz, powiedz o tym na głos i poproś o pomoc.</p>
<h2>Rodzaje błędów</h2>
<ul><li><strong>Slip:</strong> dobry zamiar, złe wykonanie, np. przejęzyczenie.</li><li><strong>Lapse:</strong> zapomnienie.</li><li><strong>Mistake:</strong> zły plan mimo dobrego wykonania.</li><li><strong>Violation:</strong> świadome złamanie zasady.</li></ul>
<h2>Ser szwajcarski</h2>
<p>Każda bariera ma dziury: procedura, szkolenie, system, człowiek. Wypadek zdarza się, gdy dziury ustawią się w linii. Dlatego dokładasz barier, zamiast liczyć na bezbłędność.</p>
<h2>Just culture</h2>
<p>Za uczciwy błąd zgodny z wyszkoleniem się nie karze, a rażące zaniedbanie pociąga odpowiedzialność. Dzięki temu ludzie zgłaszają zdarzenia. Zdarzenia objęte obowiązkiem zgłasza się w ciągu 72 godzin od chwili, gdy się o nich dowiesz (rozporządzenie 376/2014).</p>
<h2>Stres i zmęczenie</h2>
<ul><li>Wydajność jest najlepsza przy średnim obciążeniu. Nuda też jest groźna.</li><li>Najtrudniejsze godziny to 2–6 rano.</li><li>Sen przed nocną zmianą działa lepiej niż kawa po niej.</li><li>Leki, alkohol, choroba i kryzys osobisty to powody, żeby zgłosić niezdolność.</li></ul>
<p>Wystarczy jakakolwiek wątpliwość co do własnej zdolności: nie pracujesz i od razu powiadamiasz pracodawcę (ATCO.A.015). On z kolei musi ustalić w grafiku najdłuższy czas pracy bez przerwy, liczbę kolejnych nocy i minimalny odpoczynek (ATS.OR.320). Musi też mieć program pomocy po trudnych zdarzeniach.</p>`,
key: ['Widzę, rozumiem, przewiduję.', 'Bariery są ważniejsze niż bezbłędność.', 'Zmęczenie leczy sen.'] },

{ id: 'hum2', module: 'hum', title: 'Zespół i komunikacja', min: 8, src: ['atco'], body: `
<h2>Dlaczego słyszymy to, czego oczekujemy</h2>
<p>Mózg uzupełnia braki. Gdy spodziewasz się „flight level one hundred”, usłyszysz je nawet wtedy, gdy pilot powie „one one zero”. To bias potwierdzenia i najczęstsza przyczyna przeoczonych readbacków. Słuchaj liczb tak, jakbyś ich nie znała.</p>
<h2>Podobne znaki wywoławcze</h2>
<p>LOT 3AB i LOT 3AP na jednej częstotliwości to proszenie się o kłopot. Ostrzeż obie załogi, mów pełne znaki i akcentuj różnicę. ATC może też polecić czasową zmianę znaku.</p>
<h2>Przekazanie stanowiska</h2>
<ol><li>Pogoda i droga w użyciu.</li><li>Urządzenia i awarie.</li><li>Sytuacja: strefy, sektory, ograniczenia.</li><li>Ruch: każdy samolot, jego zezwolenie i konflikty.</li><li>Uzgodnienia z sąsiadami.</li><li>Jasne „przejmuję” i kilka minut wspólnej obserwacji.</li></ol>
<p>Nie przekazuj stanowiska w środku konfliktu. Najpierw go rozwiąż.</p>
<h2>Widzenie tunelowe</h2>
<p>Trudny konflikt przyciąga cały wzrok, a w tym czasie coś innego dzieje się na drugim końcu sektora. Dlatego regularnie przeglądasz cały ekran, także pod presją.</p>
<h2>Zasady TRM</h2>
<ul><li>Zauważ przeciążenie u siebie i u innych.</li><li>Mów konkretnie: „Weź telefony, ja zostaję na radiu”.</li><li>Zgłaszaj wątpliwość, niezależnie od stażu.</li><li>Po trudnej zmianie porozmawiaj. Program CISM istnieje właśnie po to.</li></ul>
<h2>Nauka z instruktorem</h2>
<p>Dobra informacja zwrotna jest konkretna, szybka i dotyczy zachowania. Pytaj: „Co powinnam była zobaczyć wcześniej?”. To pytanie uczy więcej niż „Czy było dobrze?”.</p>`,
key: ['Słuchaj liczb, jakbyś ich nie znała.', 'Stanowisko przekazujesz według listy.', 'O pomoc prosi się wcześnie.'] },

{ id: 'eqps1', module: 'eqps', title: 'Łączność', min: 7, src: ['sera', 'icao'], body: `
<h2>VHF</h2>
<ul><li>Pasmo 118–137 MHz, modulacja AM. Dzięki AM słychać, że dwie osoby nadają naraz.</li><li>Kanały co 8,33 kHz. Podaje się wszystkie sześć cyfr, np. „one three two decimal zero one zero”. Gdy dwie ostatnie to zera, wystarczą cztery cyfry.</li><li>Zasięg to linia widzenia: 1,23 × √wysokości w stopach. Na 10 000 ft około 123 NM.</li><li>121,500 MHz: częstotliwość alarmowa.</li></ul>
<h2>Inne środki</h2>
${table(['Środek', 'Do czego'], [['HF', 'oceany i tereny bez VHF'], ['UHF', 'lotnictwo wojskowe'], ['CPDLC', 'depesze tekstowe między kontrolerem a pilotem, wysoko nad Europą; pilne polecenia wydaje się głosem'], ['Telefon operacyjny', 'koordynacja między stanowiskami, zawsze nagrywana'], ['VDF', 'namiar na nadającą radiostację'], ['ATIS', 'nagrana lub cyfrowa informacja lotniskowa, oznaczana literą']])}
<h2>Dobre nawyki</h2>
<ul><li>Posłuchaj, zanim naciśniesz przycisk. Zacznij mówić chwilę po naciśnięciu.</li><li>Stałe tempo, najwyżej 100 słów na minutę.</li><li>Nie łącz wielu poleceń. Trzy liczby w jednej wiadomości to granica.</li><li>Gdy dwie osoby nadały naraz, powiedz to i poproś o powtórzenie po kolei.</li></ul>
<h2>Nadawanie na ślepo</h2>
<p>Załoga, która nie może nawiązać łączności albo nie słyszy odpowiedzi, mówi „transmitting blind” i podaje, co zamierza zrobić. Ty możesz ją słyszeć, choć ona nie słyszy ciebie.</p>
<h2>Nagrania</h2>
<p>Łączność z pilotami jest nagrywana, a nagrania przechowuje się co najmniej 30 dni.</p>
<h2>Zablokowana częstotliwość</h2>
<p>Ktoś trzyma przycisk nadawania. Próbujesz innej radiostacji lub częstotliwości zapasowej, 121,5 i sąsiednich sektorów, a ruch, którego nie możesz przestawić, chroni separacja zaplanowana wcześniej.</p>`,
key: ['VHF: 118–137 MHz, zasięg wzrokowy.', 'Alarmowa: 121,500.', 'Najwyżej trzy liczby w jednej wiadomości.'] },

{ id: 'eqps2', module: 'eqps', title: 'Dozorowanie: radar, Mode S, ADS-B', min: 11, src: ['sera', 'icao', 'doc4444', 'doc4444pl', 'easafraz'], body: `
${table(['System', 'Jak działa', 'Co wymaga samolot', 'Słabość'], [
['PSR, pierwotny', 'odbicie fali od kadłuba', 'nic', 'brak wysokości i znaku, echa od pogody i ptaków'],
['SSR, wtórny', 'pytanie 1030, odpowiedź 1090 MHz', 'transponder', 'nie widzi samolotu bez transpondera'],
['Mode S', 'pytanie adresowane do jednego samolotu', 'transponder Mode S', 'jak SSR'],
['ADS-B', 'samolot sam nadaje pozycję', 'nadajnik i GNSS', 'wrażliwość na zakłócenia GNSS'],
['MLAT', 'różnica czasu odbioru w wielu stacjach', 'transponder', 'wymaga wielu odbiorników']])}
<h2>Co transponder mówi</h2>
<ul><li><strong>Mode A:</strong> czterocyfrowy kod, cyfry 0–7, razem 4096 kombinacji.</li><li><strong>Mode C:</strong> wysokość ciśnieniowa zawsze względem 1013, bez względu na to, co ustawił pilot.</li><li><strong>Mode S:</strong> stały adres 24-bitowy, znak lotu, a także wybrany poziom, kurs i prędkość.</li></ul>
<h2>Kody specjalne</h2>
${table(['Kod', 'Znaczenie'], [['7500', 'bezprawna ingerencja'], ['7600', 'utrata łączności'], ['7700', 'sytuacja awaryjna'], ['7000', 'brak służb ATS (VFR), o ile państwo nie ustali inaczej'], ['2000', 'brak instrukcji co do kodu']])}
<h2>Zanim użyjesz separacji radarowej</h2>
<p>Musisz <strong>zidentyfikować</strong> samolot: rozpoznać znak w etykiecie, widzieć ustawienie nadanego kodu albo IDENT, albo zmianę kursu na polecenie. Potem mówisz „identified” („zidentyfikowany”) albo „radar contact” („kontakt radarowy”). Weryfikujesz też wskazanie Mode C: w przestrzeni RVSM różnica nie powinna przekraczać 200 ft, w pozostałej 300 ft. Gdy jest większa, prosisz o sprawdzenie nastawy ciśnienia i potwierdzenie poziomu.</p>
<p>„Radar contact” mówi tylko organ, który korzysta z radaru: PSR lub SSR. ICAO usuwa ten zwrot z Doc 4444 od 26.11.2026, ale w tekstach EASA (sierpień 2025) i ULC (listopad 2025) nadal jest. „Identified” pasuje zawsze.</p>
<p>Samolot zwolnił poziom, gdy Mode C pokazuje, że minął go o więcej niż 300 ft.</p>
<h2>Polecenia dla transpondera</h2>
<ul><li><strong>Squawk ident:</strong> naciśnij IDENT, etykieta na chwilę się wyróżni.</li><li><strong>Confirm squawk:</strong> potwierdź ustawiony kod.</li><li><strong>Squawk standby:</strong> na pewien czas wyłącz nadawanie.</li></ul>`,
key: ['PSR odbija, SSR pyta, ADS-B samo nadaje.', '7500, 7600, 7700.', 'Bez identyfikacji nie ma separacji radarowej.'] },

{ id: 'eqps3', module: 'eqps', title: 'Stanowisko pracy i systemy', min: 8, src: ['atco', 'doc4444'], body: `
<h2>Co masz przed sobą</h2>
<ul><li><strong>Ekran sytuacji powietrznej</strong> z etykietami: znak, poziom, prędkość, punkt wyjścia.</li><li><strong>Paski postępu lotu</strong>, papierowe lub elektroniczne: plan i wydane zezwolenia.</li><li><strong>Radio i telefon</strong> z szybkim wybieraniem.</li><li><strong>Pogoda i dane lotniskowe:</strong> wiatr, RVR, QNH, ATIS, NOTAM.</li><li>Na wieży także: okna, lornetka, lampa sygnalizacyjna, panel świateł.</li></ul>
${d('strip')}
<h2>Po co wciąż są paski</h2>
<p>Pasek to pamięć zewnętrzna. Zapisujesz zezwolenie w chwili jego wydania. Ułożenie pasków pokazuje kolejność, a przesunięty pasek przypomina o konflikcie. Zasada brzmi: powiedziałaś, zapisz.</p>
<h2>Systemy w tle</h2>
<ul><li><strong>FDPS:</strong> przetwarza plany lotu.</li><li><strong>SDPS:</strong> łączy dane z wielu radarów w jeden ślad.</li><li><strong>OLDI:</strong> przekazuje dane koordynacyjne sąsiadom.</li><li><strong>AFTN / AMHS:</strong> przesyła plany lotu, NOTAM i depesze.</li><li><strong>A-SMGCS:</strong> pokazuje ruch na ziemi, ważny we mgle.</li><li><strong>STCA</strong> ostrzega o zbliżaniu się dwóch samolotów, a <strong>MSAW</strong> o zbyt małej wysokości nad terenem.</li></ul>
<h2>Gdy coś przestaje działać</h2>
<p>Najpierw bezpieczeństwo: większe odstępy, ograniczenie dopływu ruchu, informacja dla sąsiadów i kierownika. Po awarii radaru przechodzi się na separację pionową i proceduralną. Dlatego uczysz się jej, choć na co dzień używasz ekranu. Po awarii radia od razu zawiadamiasz sąsiednie sektory: mogą przejąć część łączności i zatrzymać dopływ ruchu.</p>`,
key: ['Powiedziałaś, zapisz.', 'OLDI: dane między ośrodkami. AFTN: depesze.', 'Awaria: większe odstępy i mniej ruchu.'] },

{ id: 'pen1', module: 'pen', title: 'Użytkownicy nieba i środowisko', min: 9, src: ['atco', 'fis', 'asm', 'ernip', 'doc4444', 'icao'], body: `
<h2>Kto lata w Twoim sektorze</h2>
<ul><li><strong>Linie lotnicze:</strong> liczy się czas i paliwo.</li><li><strong>Biznes i air taxi:</strong> nietypowe trasy, dużo zmian.</li><li><strong>General aviation:</strong> różne doświadczenie, często VFR. Mów wolniej i prościej.</li><li><strong>Szkoły:</strong> uczeń może nie zrozumieć za pierwszym razem.</li><li><strong>Szybowce i balony:</strong> szybowiec bez silnika nie odejdzie na drugi krąg, a balon nie poleci wskazanym kursem.</li><li><strong>Wojsko:</strong> GAT według zasad cywilnych, OAT według własnych.</li><li><strong>Ratownictwo, policja, loty państwowe:</strong> pierwszeństwo.</li><li><strong>Bezzałogowce:</strong> coraz częściej, w wyznaczonych strefach.</li></ul>
<h2>Elastyczne użytkowanie przestrzeni</h2>
<p>Przestrzeń nie należy na stałe do cywilów ani wojska. Strefy, takie jak TSA i TRA, włącza się na zaplanowany czas.</p>
<ul><li><strong>TRA (rezerwowana):</strong> inny ruch może przelecieć, ale tylko za zezwoleniem. Wyznacza się ją, gdy ćwiczenia nie zawsze wymagają odizolowania.</li><li><strong>TSA (wydzielona):</strong> tylko dla jednego użytkownika. Gdy jest aktywna, trzeba ją ominąć.</li></ul>
<p>Działa to na trzech poziomach. Państwo ustala strefy (poziom 1), komórka zarządzania przestrzenią (AMC) przydziela je z dnia na dzień (poziom 2), a w dniu lotu włącza się je i zwalnia na bieżąco (poziom 3). Plan na dany dzień jest w AUP, a późniejsze zmiany w UUP.</p>
<h2>Środowisko</h2>
<ul><li><strong>CDO i CCO:</strong> ciągłe zniżanie i wznoszenie, mniej paliwa i hałasu.</li><li><strong>Trasy antyhałasowe:</strong> omijają zabudowę.</li><li><strong>Skróty:</strong> „direct” oszczędza paliwo, o ile nie psuje pracy następnemu sektorowi.</li></ul>
<p>Kolejność jest stała: bezpieczeństwo, potem płynność, a dopiero potem paliwo i hałas.</p>
<h2>Kiedy hałas nie decyduje o wyborze drogi startowej</h2>
<ul><li>Na drodze jest śnieg, lód, woda lub inne zanieczyszczenie.</li><li>Wiatr boczny przekracza 15 kt albo tylny 5 kt, razem z porywami.</li><li>Zgłoszono lub prognozuje się uskok wiatru albo burze w pobliżu.</li><li>Widzialność lub pułap są zbyt niskie.</li></ul>
<p>Pilot może też sam odmówić takiej drogi ze względów bezpieczeństwa.</p>
<h2>Lotnisko i klienci</h2>
<ul><li><strong>Zarządzający lotniskiem</strong> odpowiada za stan dróg, odśnieżanie i usuwanie przedmiotów. Ty wstrzymujesz ruch i wpuszczasz pojazdy.</li><li><strong>Linie lotnicze</strong> mogą prosić o informacje o swoich lotach. Załodze krótko podajesz powód i długość opóźnienia.</li><li><strong>Wojsko</strong> dostaje dane o lotach cywilnych, żeby nie musiało ich przechwytywać.</li><li><strong>Media</strong> odsyłasz do rzecznika.</li></ul>`,
key: ['Dopasuj tempo mówienia do pilota.', 'TRA można przeciąć za zgodą, TSA się omija.', 'Bezpieczeństwo, płynność, środowisko, w tej kolejności.'] },

{ id: 'adc1', module: 'adc', title: 'Lotnisko: drogi, światła, znaki', min: 10, src: ['atco', 'icao'], body: `
<p>Od tego miejsca wchodzisz w szkolenie do uprawnienia ADC, czyli kontroli lotniska.</p>
<h2>Obszary</h2>
<ul><li><strong>Pole manewrowe:</strong> drogi startowe i kołowania, bez płyt. Tu wjazd wymaga zgody wieży.</li><li><strong>Pole ruchu naziemnego:</strong> pole manewrowe i płyty.</li></ul>
<h2>Oznaczenia dróg startowych</h2>
<p>Numer to magnetyczny kierunek zaokrąglony do 10° i bez ostatniego zera: 293° daje 29, a 52° daje 05. Drugi koniec różni się o 18, czyli 11. Drogi równoległe mają litery L, C, R.</p>
<h2>Światła</h2>
${table(['Co', 'Kolor'], [['Krawędź drogi startowej', 'białe (na końcu żółte)'], ['Próg', 'zielone'], ['Koniec drogi startowej', 'czerwone'], ['Oś drogi startowej', 'białe, od 900 m przed końcem na przemian z czerwonymi, ostatnie 300 m czerwone'], ['Krawędź drogi kołowania', 'niebieskie'], ['Oś drogi kołowania', 'zielone'], ['Poprzeczka zatrzymania', 'czerwone']])}
<p>Czerwonej poprzeczki nikt nie przejeżdża, nawet po głosowej zgodzie. Kontroler najpierw ją gasi.</p>
<h2>PAPI</h2>
<p>Cztery światła obok drogi. Dwa białe i dwa czerwone: na ścieżce. Cztery czerwone: za nisko. Cztery białe: za wysoko. Trzy białe i jedno czerwone: trochę za wysoko, a odwrotnie: trochę za nisko.</p>
<h2>Znaki</h2>
<ul><li><strong>Czerwone z białym napisem:</strong> nakaz, np. „29–11” przed drogą startową.</li><li><strong>Żółte na czarnym:</strong> gdzie jesteś.</li><li><strong>Czarne na żółtym:</strong> dokąd prowadzi droga.</li><li><strong>Biały X na drodze startowej:</strong> droga zamknięta.</li></ul>
<h2>RVR i mała widzialność</h2>
<p>Zasięg widzenia wzdłuż drogi mierzą transmisometry. Podaje się go, gdy widzialność lub RVR spada poniżej 1500 m. Procedury LVP chronią strefy ILS przed zakłóceniami od samolotów i pojazdów, więc odstępy rosną.</p>`,
key: ['Pole manewrowe nie obejmuje płyt.', 'Drugi koniec drogi: ±18.', 'Czerwona poprzeczka: stop, zawsze.'] },

{ id: 'adc2', module: 'adc', title: 'Praca wieży', min: 13, src: ['doc4444', 'icao'], body: `
<h2>Krąg nadlotniskowy</h2>
${d('circuit')}
<p>Krąg jest standardowo lewy. Meldunki „downwind”, „base” i „final” pozwalają budować kolejkę bez radaru.</p>
<h2>Wybór drogi startowej</h2>
<p>Zwykle ta, która jest najbliżej kierunku wiatru. Liczą się też długość drogi, pomoce do podejścia, hałas, słońce i ruch na lotnisku. Przy wietrze 320/12 lepsza jest 33 (10° różnicy) niż 29 (30°).</p>
<h2>Typowa sekwencja odlotu</h2>
<ol><li>Delivery: zezwolenie na lot.</li><li>Ground: wypychanie i kołowanie do punktu oczekiwania.</li><li>Tower: „line up and wait”, potem „cleared for take-off” z wiatrem.</li><li>Przekazanie do APP.</li></ol>
<p class="rt"><span>LOT 3AB</span> <span>wind 280 degrees 8 knots</span> <span>runway 29</span> <span>cleared for take-off</span></p>
<h2>Kto pierwszy</h2>
<ul><li>Lądujący ma zwykle pierwszeństwo przed startującym.</li><li>Odloty idą w kolejności gotowości. Zmieniasz ją, gdy skraca to łączne opóźnienie.</li><li>Pierwszeństwo do lądowania mają samoloty z awarią, z chorymi na pokładzie i w akcji ratowniczej.</li></ul>
<h2>Kiedy droga jest wolna do startu</h2>
<p>Poprzedni odlatujący minął koniec drogi lub zaczął zakręt, a lądujący ją zwolnił. Samolot zwolnił drogę dopiero wtedy, gdy cały minął miejsce oczekiwania. Osobno sprawdzasz ślad aerodynamiczny.</p>
<h2>Kołowanie</h2>
<p>Gdy trasa przecina drogę startową, mówisz wprost: „cross runway 29” albo „hold short of runway 29”. Na polecenie zatrzymania pilot odpowiada „holding short”. Samo „roger” albo „wilco” nie wystarczy. Pilot, który się zgubił, zatrzymuje się i zgłasza to. Jeśli stoi na drodze startowej, najpierw z niej zjeżdża.</p>
<h2>Zgoda na lądowanie</h2>
<p>Doc 4444 stawia dwa warunki. Poprzedni lądujący przeciął już próg, a Ty masz uzasadnioną pewność, że droga będzie wolna, zanim następny samolot doleci do progu. Instrukcja jednostki może wymagać więcej, np. całkowicie wolnej drogi.</p>
<p>Jeśli nie zdąży: „Go around”. Drugi krąg to normalny manewr, a nie porażka.</p>
<h2>Ślad za lądującym</h2>
<p>Bez pomiaru odległości stosujesz czas. LIGHT ląduje najwcześniej 3 minuty za HEAVY lub MEDIUM, a 4 minuty za SUPER. MEDIUM ląduje 2 minuty za HEAVY i 3 minuty za SUPER, a HEAVY 2 minuty za SUPER.</p>
<p>Wobec lotu VFR nie musisz stosować tych minimów, ale musisz ostrzec: „caution wake turbulence”. Za odstęp odpowiada wtedy pilot. Tak samo jest przy podejściu z widocznością, gdy załoga widzi poprzednika i dostała polecenie utrzymywania własnej separacji.</p>
<h2>Zgoda warunkowa</h2>
<p class="rt"><span>LOT 3AB</span> <span>behind Boeing 737 on short final</span> <span>line up behind</span></p>
<p>Warunek powtarza się na początku i na końcu, a samolot, którego dotyczy, musi być widoczny i dla kontrolera, i dla pilota, który dostaje zgodę. Musi to być też pierwszy samolot, który przed nim przejedzie lub przeleci.</p>
<h2>Skanowanie drogi</h2>
<p>Przed każdą zgodą na start, lądowanie, zajęcie lub przecięcie przebiegasz wzrokiem całą drogę i oba podejścia. Zawsze, nawet gdy „nikogo tam nie ma”.</p>`,
key: ['Skan drogi przed każdą zgodą.', 'Zgoda warunkowa: „behind … behind”.', 'Nie zdąży? Go around.'] },

{ id: 'adc3', module: 'adc', title: 'Sygnały świetlne i lot bez radia', min: 7, src: ['sera', 'icao'], body: `
<p>Lampa sygnalizacyjna to zapasowe radio wieży. Kierujesz wąski promień na konkretny samolot.</p>
${table(['Sygnał', 'Samolot w locie', 'Samolot na ziemi'], [
['Zielone ciągłe', 'możesz lądować', 'możesz startować'], ['Czerwone ciągłe', 'ustąp i krąż dalej', 'zatrzymaj się'], ['Zielone błyski', 'wróć do lądowania', 'możesz kołować'], ['Czerwone błyski', 'lotnisko niebezpieczne, nie ląduj', 'opuść używaną drogę startową'], ['Białe błyski', 'wyląduj tutaj i kołuj na płytę', 'wróć do punktu wyjścia']])}
<p>Zielone błyski nie są zgodą na lądowanie. Po nich dopiero przychodzi zielone ciągłe.</p>
<h2>Pojazdy</h2>
<ul><li>Zielone błyski: możesz przeciąć pole wzlotów lub wjechać na drogę kołowania.</li><li>Czerwone ciągłe: stój.</li><li>Czerwone błyski: zjedź z pola wzlotów lub drogi kołowania i uważaj na samoloty.</li><li>Białe błyski: opuść pole manewrowe zgodnie z lokalnymi zasadami.</li><li>Migają światła drogi startowej lub kołowania: zjedź z drogi startowej i patrz na wieżę.</li></ul>
<h2>Jak pilot potwierdza</h2>
<ul><li>W dzień w locie: przechyla skrzydła. Nie robi tego po trzecim i czwartym zakręcie.</li><li>W dzień na ziemi: rusza lotkami lub sterem kierunku.</li><li>W nocy: dwa razy błyska światłami lądowania, a gdy ich nie ma, nawigacyjnymi.</li></ul>
<h2>Kod 7600</h2>
<p>Sprawdź najpierw, czy pilot Cię słyszy: „If you read, squawk ident” albo „turn left heading…”. Jeśli reaguje, prowadzisz go dalej, bo zepsuty jest tylko nadajnik. Jeśli nie, chronisz jego przewidywaną trasę i uprzedzasz następne organy.</p>`,
key: ['Ciągłe zielone: ląduj lub startuj.', 'Zielone błyski: jeszcze nie teraz.', 'Najpierw sprawdź, czy pilot słyszy.'] },

{ id: 'adc4', module: 'adc', title: 'Sytuacje awaryjne', min: 12, src: ['sera', 'icao', 'assist', 'awarie'], body: `
<h2>Dwa słowa</h2>
<ul><li><strong>MAYDAY</strong> (×3): poważne i bezpośrednie zagrożenie, potrzebna natychmiastowa pomoc.</li><li><strong>PAN PAN</strong> (×3): sytuacja pilna, bez potrzeby natychmiastowej pomocy.</li></ul>
<h2>Reguła ASSIST</h2>
<p>To ściągawka, którą EUROCONTROL proponuje kontrolerom, a nie przepis ICAO. Twoja jednostka może mieć własną listę kontrolną.</p>
${table(['Litera', 'Co robisz'], [
['A – acknowledge', 'potwierdzasz zgłoszenie i upewniasz się, że rozumiesz problem'], ['S – separate', 'separujesz samolot od reszty ruchu i dajesz mu miejsce na manewr'], ['S – silence', 'uciszasz częstotliwość: resztę ruchu przenosisz na inną albo dajesz załodze osobną'], ['I – inform', 'informujesz tych, którzy muszą wiedzieć, i tych, którzy mogą pomóc: kierownika, sąsiadów, służby'], ['S – support', 'pomagasz załodze: inna trasa, lotnisko, pogoda, długość drogi'], ['T – time', 'dajesz załodze czas na myślenie i nie zasypujesz jej pytaniami']])}
<h2>Czego spodziewać się po samolocie</h2>
${table(['Problem', 'Prawdopodobne zachowanie'], [
['Awaria silnika', 'zejście z trasy lub z SID, przerwane wznoszenie, zniżanie, czasem kłopoty z hermetyzacją; załoga jest bardzo zajęta'], ['Dekompresja', 'przerwane wznoszenie, nagłe zniżanie (zwykle do około 10 000 ft), nieraz bez uprzedzenia i bez kodu 7700, możliwy skręt z trasy, słabo zrozumiała mowa w masce'], ['Dym lub pożar', 'najkrótsza droga do najbliższego odpowiedniego lotniska z dużą prędkością, słaba łączność lub jej brak, ewakuacja, zablokowana droga startowa'], ['Hydraulika', 'ograniczone manewry i przechylenie, długa prosta, większa prędkość podejścia (bez klap nawet 220 kt), słabsze hamowanie, możliwe wypadnięcie z drogi lub jej zablokowanie'], ['Zderzenie z ptakami', 'przerwany start, natychmiastowy powrót lub najbliższe odpowiednie lotnisko, gorsza widoczność z kabiny; po starcie sprawdź drogę startową'], ['Mało paliwa', '„minimum fuel” to informacja, „MAYDAY FUEL” to niebezpieczeństwo; dopytaj, który to przypadek'],
['Awaria elektryki', 'awaria nawigacji, także busoli; wyłączony transponder, żeby oszczędzać prąd; skrócone powtórzenia lub utrata łączności; zmiany poziomu, żeby zostać w VMC; ręczne wypuszczanie podwozia. Pomóż wektorami i pozycją'],
['Podwozie', 'odejście na drugi krąg, niski przelot obok wieży do oględzin, ręczne wypuszczanie podwozia, czasem zmniejszanie masy przed lądowaniem'],
['Hamulce', 'prośba o najdłuższą drogę startową, pęknięta opona, zjechanie z drogi w bok lub poza jej koniec, zablokowana droga. Podaj długość i stan nawierzchni'],
['Oblodzenie', 'natychmiastowa zmiana poziomu lub kursu, ograniczone wznoszenie i zniżanie, większa prędkość. Unikaj oczekiwania w holdingu, a po starcie umożliw ciągłe wznoszenie'],
['Alarm bombowy', 'przerwane wznoszenie, prośba o natychmiastową zmianę poziomu, najbliższe odpowiednie lotnisko, wczesna konfiguracja do lądowania. Postój z dala od budynków i innych samolotów']])}
<p class="note">Zachowania według wytycznych EUROCONTROL z 2003 r. Dwa wyjątki: poziom 10 000 ft to praktyka związana z przepisami o tlenie (załącznik 6 ICAO), a zwroty o paliwie są według aktualnego Doc 4444. Listy nie są wyczerpujące.</p>
<p>Przy alarmie bombowym Doc 4444 dodaje dwie zasady. Prośbę o zmianę poziomu, która ma wyrównać ciśnienie w kabinie, zatwierdzasz jak najszybciej. Nie doradzasz załodze, co zrobić z ładunkiem.</p>
<h2>Trzy zasady z Doc 4444</h2>
<ul><li>Po zgłoszeniu „minimum fuel” od razu mówisz załodze, czy spodziewasz się opóźnień.</li><li>Samolotowi z awarią silnika wydajesz tylko niezbędne polecenia manewrowe.</li><li>Częstotliwość i kod samolotu w niebezpieczeństwie zmieniasz tylko wtedy, gdy to mu pomoże.</li></ul>
<h2>Pytania, gdy załoga ma chwilę</h2>
<p>Zamiary, liczba osób na pokładzie, paliwo w minutach, materiały niebezpieczne. Pytasz raz i krótko.</p>
<h2>Bezprawna ingerencja</h2>
<p>Kod 7500 potwierdzasz dyskretnie, słowami z procedur jednostki. Nie rozmawiasz o tym otwarcie i nie nalegasz na odpowiedzi. Lot ma pierwszeństwo: spełniasz jego prośby, podajesz potrzebne informacje, zachowujesz duże odstępy i powiadamiasz właściwe służby. Obowiązuje co najmniej faza ALERFA.</p>
<h2>Wtargnięcie na drogę</h2>
<p>Najpierw usuwasz zagrożenie: „go around” albo „stop immediately”, powtórzone. Dopiero potem ustalasz, co się stało.</p>`,
key: ['ASSIST: potwierdź, separuj, ucisz, informuj, wspieraj, daj czas.', '„Minimum fuel” to nie awaria, „MAYDAY FUEL” tak.', 'Najpierw zagrożenie, potem wyjaśnianie.'] },
];

export const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
