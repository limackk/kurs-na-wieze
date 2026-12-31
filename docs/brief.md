# Brief i decyzje projektowe

**Dla kogo:** osoba bez doświadczenia lotniczego, która chce dostać się na kurs kontrolera ruchu lotniczego w PAŻP i przejść szkolenie wstępne.
**Co ma umożliwić:** zrozumieć drogę do licencji, uczyć się krótkimi lekcjami, sprawdzać się w formie możliwie bliskiej egzaminowi, wracać do błędów.
**Główna akcja:** „następny krok” na stronie startowej.

## Zasady
1. Rozdzielamy fakty oficjalne od założeń. Każdy test mówi, co w jego formie jest oficjalne, a co przyjęte.
2. W trybie egzaminu nie ma podpowiedzi. W trybie lekcji odpowiedź jest od razu z wyjaśnieniem.
3. Liczby z przepisów podajemy ze źródłem i datą sprawdzenia.
4. Bez kont i serwera: postęp zostaje w przeglądarce.

## Kierunek wizualny
Zatoka pasków postępu lotu: niebieski pasek = lekcja, płowy pasek = egzamin. Tło jak pulpit wieży, pas petrolowy, akcent czerwony jak poprzeczka zatrzymania.
Pismo: Overpass i Overpass Mono (rodowód znaków drogowych, pełne polskie litery). Odrzucone B612: brak znaków ą, ę, ł…

## Architektura
Start → Droga do licencji → Lekcje → Egzaminy → Trening → Fiszki → Źródła. Statyczne moduły ES, routing po hashu, bez kroku build.
