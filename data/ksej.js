// Autorskie nagrania ćwiczeniowe w formacie KSEJ Listening (S-ATCL): 6 nagrań × 4 pytania × 3 odpowiedzi.
// Głosy: c = kontroler, p = pilot, q = drugi pilot / kierowca, a = ATIS. Pierwsza odpowiedź jest poprawna.
export const LISTENING = [
{ id: 'l1', name: 'Zestaw A', tracks: [
{ title: 'ATIS', lines: [
['a', 'This is Warsaw Chopin arrival information Kilo. Time one two three zero. Expect I L S approach runway three three. Runway three three surface condition wet. Transition level eight zero. Wind three one zero degrees, one four knots, gusting two six. Visibility three thousand metres in light rain. Cloud broken at niner hundred feet. Temperature six, dew point five. Q N H one zero zero four. Taxiway Alfa closed between Echo and Delta due to work in progress. Bird activity reported in the vicinity of the aerodrome. Acknowledge information Kilo on first contact.']],
 q: [
['What is the condition of the runway?', ['It is wet.', 'It is covered with snow.', 'It is dry.']],
['What is the visibility?', ['3,000 metres', '900 metres', '5,000 metres']],
['Why is part of taxiway Alfa closed?', ['Because of construction work', 'Because of bird activity', 'Because of flooding']],
['What does the message ask pilots to do?', ['Say that they have received information Kilo', 'Report birds to the tower', 'Request a different runway']]] },
{ title: 'Odlot', lines: [
['p', 'Gdansk Ground, Baltic two one four, stand one two, information Delta, request start up.'],
['c', 'Baltic two one four, Gdansk Ground, start up approved. Be advised, there is a slot delay. Your calculated take-off time is one four two five.'],
['p', 'Start up approved, take-off time one four two five. We were expecting one four zero five. Is there any chance to improve it?'],
['c', 'I will send a ready message for you. The delay is caused by thunderstorms over southern Germany.'],
['p', 'Thank you. In that case we would prefer to wait on stand with the doors closed, and start in about ten minutes.'],
['c', 'Baltic two one four, approved. Report ready to start.'],
['p', 'Wilco, Baltic two one four.']],
 q: [
['What is the reason for the delay?', ['Storms on the route', 'A technical problem with the aircraft', 'Too many aircraft at Gdansk']],
['How much later is the new take-off time than the pilot expected?', ['20 minutes', '10 minutes', '25 minutes']],
['What does the controller offer to do?', ['Send a message that the flight is ready', 'Change the route', 'Give the aircraft another stand']],
['What does the pilot decide to do?', ['Wait on the stand before starting engines', 'Start the engines immediately', 'Cancel the flight']]] },
{ title: 'Pasażer', lines: [
['p', 'Warszawa Control, Polar seven three three, we have a medical problem on board.'],
['c', 'Polar seven three three, go ahead.'],
['p', 'A male passenger, about sixty years old, has severe chest pain. A doctor on board suspects a heart attack. We would like to divert to Poznan.'],
['c', 'Polar seven three three, roger. Turn left heading two eight zero, descend flight level one two zero. Do you wish to declare an emergency?'],
['p', 'Left two eight zero, descending flight level one two zero. Negative at this time, but we request priority and an ambulance on arrival.'],
['c', 'Priority approved. The ambulance will meet you at the stand. Is the passenger conscious?'],
['p', 'Affirm, he is conscious and receiving oxygen.']],
 q: [
['What is wrong with the passenger?', ['He may be having a heart attack.', 'He has a broken leg.', 'He is unconscious.']],
['What does the pilot want to do?', ['Land at a different airport', 'Return to the departure airport', 'Continue to the destination faster']],
['Does the pilot declare an emergency?', ['No, but the pilot asks for priority.', 'Yes, immediately.', 'Yes, after the controller insists.']],
['What will be waiting for the aircraft?', ['An ambulance', 'A fire engine', 'The police']]] },
{ title: 'Pogoda na trasie', lines: [
['p', 'Control, Skyway four five one, request deviation to the right to avoid weather.'],
['c', 'Skyway four five one, how many miles do you need?'],
['p', 'Two five miles right of track. There is a large build-up ahead, and the tops are above our level.'],
['c', 'Skyway four five one, I can approve one five miles to the right due to a military area. Alternatively, three zero miles to the left is available.'],
['p', 'Fifteen will not be enough. We will take the left side, then.'],
['c', 'Skyway four five one, deviation left of track approved, up to three zero miles. Report clear of weather.'],
['p', 'Left deviation up to three zero miles, wilco. And for your information, we have moderate turbulence at flight level three six zero.']],
 q: [
['Why can the controller not approve the first request?', ['There is a military area on the right.', 'There is other traffic on the right.', 'The radar is not working.']],
['Which way will the aircraft go?', ['To the left of the track', 'To the right of the track', 'Straight ahead']],
['What does the pilot say about the cloud?', ['Its top is higher than the aircraft.', 'It is getting smaller.', 'It is below the aircraft.']],
['What extra information does the pilot give?', ['There is turbulence at their level.', 'There is ice on the wings.', 'They have seen lightning.']]] },
{ title: 'Pojazd na lotnisku', lines: [
['q', 'Tower, Checker two, on taxiway Bravo, request to enter runway two niner for inspection.'],
['c', 'Checker two, hold short of runway two niner. One aircraft on final, four miles.'],
['q', 'Holding short of runway two niner, Checker two.'],
['p', 'Tower, Lima Oscar six two, runway vacated. We think we saw something on the runway, near the second exit. It looked like a piece of rubber.'],
['c', 'Lima Oscar six two, thank you. Checker two, did you copy?'],
['q', 'Affirm, debris near the second exit.'],
['c', 'Checker two, enter runway two niner, check the area near the second exit, report vacated. The next landing aircraft will be sent around.']],
 q: [
['Why does Checker two have to wait at first?', ['An aircraft is about to land.', 'The runway lights are off.', 'Another vehicle is on the runway.']],
['What did the pilot see on the runway?', ['Something that looked like rubber', 'A bird', 'A pool of water']],
['Where was it?', ['Close to the second exit', 'At the beginning of the runway', 'On taxiway Bravo']],
['What will happen to the next arriving aircraft?', ['It will have to go around.', 'It will land before the inspection.', 'It will land on another runway.']]] },
{ title: 'Problem techniczny', lines: [
['p', 'Approach, Vista niner zero eight, we have a problem with our nose gear. The indicator shows it is not locked.'],
['c', 'Vista niner zero eight, roger. What are your intentions?'],
['p', 'We would like to hold for about twenty minutes to work through the checklist. After that we may request a low pass, so that the tower can look at the gear.'],
['c', 'Approved. Hold over Romeo Echo, right turns, altitude five thousand feet. State persons on board and fuel endurance.'],
['p', 'One hundred and forty-six persons on board, and fuel for one hour and thirty minutes.'],
['c', 'Copied. Emergency services will be informed. The low pass is available when you are ready.']],
 q: [
['What is the problem?', ['The nose wheel may not be locked.', 'An engine has failed.', 'The brakes are too hot.']],
['Why does the crew want to hold?', ['To complete a checklist', 'To burn fuel', 'To wait for better weather']],
['What is the purpose of the low pass?', ['The tower can check the landing gear.', 'The crew can check the runway.', 'The crew can practise landing.']],
['How long can the aircraft stay in the air?', ['One and a half hours', 'Twenty minutes', 'Forty-six minutes']]] },
] },
{ id: 'l2', name: 'Zestaw B', tracks: [
{ title: 'ATIS', lines: [
['a', 'This is Krakow information Sierra. Time zero five zero zero. Low visibility procedures in operation. Expect I L S approach category two, runway two five. Wind calm. R V R runway two five, touchdown four hundred metres, midpoint three five zero metres, stop end four five zero metres. Freezing fog. Vertical visibility one hundred feet. Temperature minus two, dew point minus two. Q N H one zero three one. Departing aircraft, expect delays due to de-icing. Contact Krakow Delivery at least twenty minutes before start up.']],
 q: [
['What is the weather phenomenon?', ['Freezing fog', 'Heavy snow', 'A thunderstorm']],
['Where is the runway visual range lowest?', ['In the middle of the runway', 'At the touchdown zone', 'At the end of the runway']],
['Why should departing flights expect delays?', ['Because aircraft must be de-iced', 'Because the runway is closed', 'Because of strong wind']],
['When should pilots call Delivery?', ['At least 20 minutes before starting engines', 'After starting engines', 'At 5 o’clock exactly']]] },
{ title: 'Uczeń-pilot', lines: [
['p', 'Lodz Tower, Sierra Papa Kilo Alfa Whiskey, I am, er, not sure of my position.'],
['c', 'Sierra Papa Kilo Alfa Whiskey, Lodz Tower, do not worry, I can help you. What can you see around you?'],
['p', 'I can see a motorway below me and a large lake to the north. I am a student pilot, on a solo flight.'],
['c', 'Roger. Set transponder code four four zero one, and tell me your altitude and fuel.'],
['p', 'Code four four zero one. Altitude two thousand feet, fuel for two hours.'],
['c', 'I can see you now. You are one eight miles north of the airport. Turn right heading one eight five. Weather here is good, and you are number one to land.'],
['p', 'Right heading one eight five. Thank you very much.']],
 q: [
['What is the pilot’s problem?', ['The pilot is lost.', 'The pilot is short of fuel.', 'The pilot feels ill.']],
['What can the pilot see?', ['A motorway and a lake', 'A river and a city', 'The airport and a railway']],
['How does the controller find the aircraft?', ['By giving it a transponder code', 'By looking through binoculars', 'By asking another pilot']],
['Where is the aircraft?', ['North of the airport', 'South of the airport', 'Over the airport']]] },
{ title: 'Zderzenie z ptakami', lines: [
['p', 'Tower, Amber three three six, we are stopping, stopping on runway one one.'],
['c', 'Amber three three six, roger. Do you need assistance?'],
['p', 'We hit a flock of birds just before rotation. The left engine is vibrating, and there is a burning smell in the cabin.'],
['c', 'Amber three three six, fire service is on the way. Can you vacate the runway?'],
['p', 'Negative, we prefer to stay here until the fire crew has checked the engine. No evacuation at the moment.'],
['c', 'Copied. The runway is closed. All stations, runway one one is closed until further notice, expect delays of at least thirty minutes.']],
 q: [
['When did the bird strike happen?', ['During the take-off run', 'After landing', 'During taxiing']],
['What does the crew notice in the cabin?', ['A smell of burning', 'Smoke and flames', 'A loud alarm']],
['Why does the aircraft stay on the runway?', ['The crew wants the engine to be inspected first.', 'The wheels are damaged.', 'The passengers are leaving the aircraft.']],
['What does the controller tell other aircraft?', ['The runway is closed.', 'They must use a shorter runway.', 'They can land in ten minutes.']]] },
{ title: 'Koordynacja', lines: [
['c', 'Poznan Approach, Warszawa Control, good morning. I am calling about Nordic five five two.'],
['q', 'Good morning, go ahead.'],
['c', 'It was planned to enter your area at flight level one zero zero, but the crew has reported a pressurisation problem. They are descending altitude niner thousand feet now. Can you accept them early?'],
['q', 'Yes, I can. I have one glider area active to the west, up to six thousand feet, so please keep them east of the river.'],
['c', 'East of the river, understood. They will contact you on one two eight decimal niner two five in about three minutes.'],
['q', 'Thank you. Are they going to land in Poznan?'],
['c', 'Not decided yet. They will tell you after talking to their company.']],
 q: [
['Why is the aircraft descending early?', ['It has a problem with cabin pressure.', 'It is low on fuel.', 'There is icing at a higher level.']],
['Why should the aircraft stay east of the river?', ['There are gliders to the west.', 'There is bad weather to the west.', 'The airport is to the east.']],
['When will the crew call Poznan?', ['In about three minutes', 'In about nine minutes', 'After landing']],
['Where will the aircraft land?', ['The crew has not decided yet.', 'In Poznan', 'In Warsaw']]] },
{ title: 'Laser', lines: [
['p', 'Tower, Orion six one two, on final. Someone is pointing a green laser at us from the left side.'],
['c', 'Orion six one two, roger. Are you able to continue the approach?'],
['p', 'Affirm. The first officer was looking directly at it and has problems with his vision, so the captain is flying.'],
['c', 'Orion six one two, runway three three, cleared to land, wind two niner zero degrees, six knots. The police have been informed. Can you give the position of the light?'],
['p', 'Cleared to land runway three three. It came from a parking area next to a shopping centre, about three miles from the runway.'],
['c', 'Thank you. Do you need medical assistance after landing?'],
['p', 'Yes, please. We would like a doctor to examine the first officer.']],
 q: [
['What is the crew reporting?', ['A laser light directed at the aircraft', 'A drone near the runway', 'A problem with runway lights']],
['Who is flying the aircraft?', ['The captain', 'The first officer', 'The autopilot only']],
['Where did the light come from?', ['A car park near a shopping centre', 'The roof of the terminal', 'A field next to the runway']],
['What does the crew ask for?', ['A doctor after landing', 'A longer approach', 'A different runway']]] },
{ title: 'Zmiana drogi startowej', lines: [
['c', 'Jetline eight zero four, the wind has changed. Runway in use is now one five. Are you able to accept a new approach?'],
['p', 'Standby. What is the wind?'],
['c', 'One seven zero degrees, one eight knots.'],
['p', 'Jetline eight zero four, affirm, but we need ten more track miles to prepare.'],
['c', 'No problem. Turn right heading zero four zero, maintain altitude six thousand feet, reduce speed two two zero knots.'],
['p', 'Right heading zero four zero, maintain altitude six thousand feet, speed two one zero knots.'],
['c', 'Negative, speed two two zero knots.'],
['p', 'Speed two two zero knots, sorry about that, Jetline eight zero four.']],
 q: [
['Why has the runway been changed?', ['The wind direction is different.', 'There is an aircraft on the runway.', 'The lights are not working.']],
['What does the pilot ask for?', ['A longer distance to prepare', 'A higher altitude', 'A shorter approach']],
['What mistake does the pilot make?', ['The wrong speed', 'The wrong heading', 'The wrong altitude']],
['What does the controller do about it?', ['Corrects the pilot at once', 'Accepts the new value', 'Does not notice the mistake']]] },
] },
];

// Tabela wyniku dla kandydatów: procedura KSEJ ATC, § 14 ust. 6. Kolumny: 0–5 powtórzeń.
export function listeningLevel(correct, repeats) {
  const col = Math.min(repeats, 5);
  const row = { 24: [4, 4, 4, 4, 4, 3], 23: [4, 4, 4, 4, 3, 3], 22: [4, 4, 4, 3, 3, 3], 21: [4, 4, 3, 3, 3, 3] }[correct];
  return row ? row[col] : 3;
}

export const SPEAKING = [
{ id: 's1', name: 'Zestaw 1', scene: 'apron', warm: ['Could you introduce yourself?', 'Why do you want to become an air traffic controller?', 'What was the weather like on your way here?'],
 t1: { role: 'Jesteś kontrolerką wieży w Gdańsku (Gdansk Tower).', facts: ['Droga w użyciu: 29', 'Wiatr: 270°, 10 kt', 'Baltic 214 czeka przed drogą 29', 'Inny samolot jest na 6. mili do lądowania'],
  cues: ['Baltic 214: “Gdansk Tower, Baltic two one four, holding point runway two niner, ready for departure.”', 'Baltic 214: “Cleared for take-off runway two one, Baltic two one four.” (błąd w powtórzeniu)', 'Baltic 214: “Airborne, passing altitude one thousand feet.”'],
  model: ['Baltic two one four, wind two seven zero degrees, one zero knots, runway two niner, cleared for take-off.', 'Baltic two one four, negative, runway two niner, cleared for take-off.', 'Baltic two one four, contact Gdansk Approach, one two seven decimal two eight zero, goodbye.'] },
 t2: { role: 'Ten sam lot, dwie minuty później.', facts: ['Pilot zgłasza dym w kuchni pokładowej', 'Chce wrócić', 'Na lotnisku jest straż pożarna i karetka'],
  cues: ['Pilot: “We have smoke in the galley, we would like to come back.”', 'Pilot: “One of the cabin crew has burned her hand.”', 'Pilot: “We are not sure if the fire is out. What can you offer us?”'],
  points: ['Potwierdź i upewnij się, że rozumiesz, co się pali i gdzie', 'Zaproponuj najkrótszą drogę i pierwszeństwo', 'Zapytaj o liczbę osób i paliwo, gdy załoga ma czas', 'Powiedz, jaka pomoc będzie czekać'] },
 t3: ['Describe the picture in as much detail as you can.', 'What do you think has just happened, and what will happen next?', 'Who works on the apron, and why is it a dangerous place?', 'How can airports reduce delays in bad weather?', 'Would you like to live close to an airport? Why?'] },
{ id: 's2', name: 'Zestaw 2', scene: 'storm', warm: ['Tell me about your current job.', 'What do you do to relax?', 'Have you ever visited a control tower?'],
 t1: { role: 'Jesteś kontrolerką zbliżania w Poznaniu (Poznan Approach).', facts: ['QNH 998', 'Podejście ILS, droga 28', 'Nordic 552 schodzi do 4000 ft', 'Przed nim leci ATR, 7 NM z przodu'],
  cues: ['Nordic 552: “Poznan Approach, Nordic five five two, descending flight level one zero zero, information Mike.”', 'Nordic 552: “Descending altitude four thousand feet, QNH niner eight niner.” (błąd w powtórzeniu)', 'Nordic 552: “Do you want us to reduce speed?”'],
  model: ['Nordic five five two, Poznan Approach, identified, descend altitude four thousand feet, QNH niner niner eight, expect ILS approach runway two eight.', 'Nordic five five two, negative, QNH niner niner eight.', 'Nordic five five two, affirm, reduce speed one eight zero knots, traffic ahead, an ATR, seven miles.'] },
 t2: { role: 'Ten sam lot przed podejściem.', facts: ['Burza nad lotniskiem', 'Pilot trafił w grad, przednia szyba jest pęknięta', 'Lotnisko zapasowe: Bydgoszcz, dobra pogoda'],
  cues: ['Pilot: “We have flown through hail and our windshield is cracked.”', 'Pilot: “We can hardly see anything through it.”', 'Pilot: “How long will the storm stay over the airport?”'],
  points: ['Zapytaj, czy pilot widzi wystarczająco dużo, żeby lądować', 'Opisz pogodę własnymi słowami', 'Zaproponuj lądowanie automatyczne, oczekiwanie albo Bydgoszcz', 'Potwierdź decyzję załogi i streść plan'] },
 t3: ['Describe the picture in as much detail as you can.', 'What problems could this weather cause for the crew and for controllers?', 'Is flying safer today than thirty years ago? Why?', 'Should passengers be told about every technical problem?', 'What would you do if your flight was cancelled?'] },
{ id: 's3', name: 'Zestaw 3', scene: 'runway', warm: ['Where did you learn English?', 'What are your plans for the next five years?', 'Do you prefer working alone or in a team?'],
 t1: { role: 'Jesteś kontrolerką naziemną w Krakowie (Krakow Ground).', facts: ['Droga w użyciu: 25', 'Trasa kołowania: Alfa, Charlie', 'Prace przy Bravo', 'Vista 908 stoi na stanowisku 14'],
  cues: ['Vista 908: “Krakow Ground, Vista niner zero eight, stand one four, request taxi.”', 'Vista 908: “Taxi via Bravo, holding point runway two five.” (błąd w powtórzeniu)', 'Vista 908: “There is a vehicle in front of us. Is it going to move?”'],
  model: ['Vista niner zero eight, taxi to holding point runway two five via Alfa, Charlie.', 'Vista niner zero eight, negative, taxi via Alfa, Charlie. Bravo is closed due to work in progress.', 'Vista niner zero eight, hold position, I will call the vehicle.'] },
 t2: { role: 'Ten sam lot podczas kołowania.', facts: ['Agresywny pasażer uderzył stewarda', 'Kapitan chce wrócić na stanowisko', 'Stanowisko 14 jest już zajęte'],
  cues: ['Pilot: “We have a violent passenger on board and we need to go back.”', 'Pilot: “He has hit one of the flight attendants.”', 'Pilot: “Can we have the police at the aircraft, please?”'],
  points: ['Upewnij się, czy pasażer jest obezwładniony', 'Wyjaśnij, że stanowisko 14 jest zajęte, i zaproponuj inne', 'Zapytaj o rannych i potrzebną pomoc', 'Powiedz, kiedy i gdzie będzie policja'] },
 t3: ['Describe the picture in as much detail as you can.', 'What is the vehicle doing, and who has allowed it to be there?', 'What are the most common reasons for runway incidents?', 'How will drones change airports in the future?', 'Can a computer replace an air traffic controller?'] },
];
export const CRITERIA = [
  ['Rozumienie', 'Czy rozumiesz polecenia i dopytujesz, gdy coś jest niejasne'],
  ['Słownictwo', 'Czy masz dość słów, a brakujące potrafisz opisać'],
  ['Wymowa', 'Czy akcent rzadko utrudnia zrozumienie'],
  ['Płynność', 'Czy mówisz w dobrym tempie, bez długich przerw'],
  ['Struktury', 'Czy podstawowa gramatyka jest pod kontrolą'],
  ['Interakcja', 'Czy odpowiadasz od razu, sprawdzasz i potwierdzasz'],
];
