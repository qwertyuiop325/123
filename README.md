# 123
## Górski Zryw

Gra 2D o jeździe po pagórkach. Otwórz `index.html` w przeglądarce (nie wymaga instalacji ani internetu).

Sterowanie: → / D gaz, ← / A hamulec i wsteczny, Esc / P pauza. Na telefonie przyciski na ekranie, w poziomie.

Balans (ceny, parametry aut i poziomów) jest na początku skryptu w `index.html`.

Skrzynki i części: ceny w gemach oraz szanse są w `SKRZYNKI`, siła części w `CZESCI` (pole `par`: wartość na 1. i ostatnim poziomie), liczba poziomów w `MAKS_CZESC`, koszty ulepszeń w `KARTY_NA_ULEPSZENIE` i `MONETY_NA_ULEPSZENIE`. Przy każdym stosie monet leży jeden gem (`polozGem`).

Mroczna Puszcza: ogólna trudność, paliwo, punkty kontrolne i nagrody są w `PUSZCZA`, a parametry odcinków w `ODCINKI` (każdy parametr: łatwo, pełna trudność, maksimum). Tempo wzrostu trudności z dystansem: `PUSZCZA.trudnosc`.
Lodowa Przełęcz: to samo w `PRZELECZ` i `ODCINKI_LODU`. Odległość, przy której pojawia się informacja o paliwie (wszystkie mapy): `INFO_O_PALIWIE`.

Skuter śnieżny: wpis `skuter` w `AUTA`. Zachowanie na śniegu jest w polu `snieg`, na pozostałych mapach w `bezSniegu`, a płoza i gąsienica w `ploza`, `plozaPromien` i `gasienica`. Łączny limit premii kolców i opon zimowych: `MAKS_PREMIA_PRZYCZEPNOSCI`.

Trzy najtrudniejsze mapy mają ten sam układ: Przeklęty Kanion w `KANION` i `ODCINKI_KANIONU`, Piekielna Huta w `HUTA` i `ODCINKI_HUTY`, Czarna Dziura w `ORBITA` i `ODCINKI_ORBITY`.

Motocykl, łazik kosmiczny i poduszkowiec: wpisy `motocykl`, `kosmiczny` i `poduszkowiec` w `AUTA`. Pola dodatkowe: `udzialy` (podział napędu na koła), `balans` (obrona przed wywrotką), `osie` (dodatkowe koła), `kopula` (odporność na spadające przedmioty), `poziomowanie` i `slabaGrawitacja`, `poduszka` (śmigło i brak przyczepności; `stromo` = od jakiego kąta w radianach śmigło słabnie na podjeździe i jaką część ciągu traci).

Pola grawitacji na Czarnej Dziurze: `grawitacja`, `wgore` i `wdol` w `ODCINKI_ORBITY`. Pole `waga` mówi, ile razy częściej losuje się odcinek.

Paliwo na łatwych mapach (Wzgórza, Pustynia, Zima, Wulkan) od 8 km: miejsca kanistrów są w `PALIWO_POZNO`, a ostatni kanister to `ostatniKanister` przy mapie w `POZIOMY`.

Surron Light Bee: wpis `surron` w `AUTA`. Pola dodatkowe: `moment` (ciąg od zera i narastanie mocy), `podnoszenie` i `balans` (jazda na tylnym kole), `odzysk` (hamowanie silnikiem i energia wracająca do baterii), `buksowanie`, `podryw` (wjeżdżanie przodem na progi), `wiatr`, `trudneMapy` (mniejsze zużycie na trudnych mapach), `elektryczny` (bateria zamiast paliwa i dźwięk elektryczny).

Monety i gemy bez limitu: odblokowuje je kod wpisany w menu (stała `KOD_MONET`). Drugi kod (`KOD_VARGA`) daje za darmo Stark Varga ze wszystkimi ulepszeniami na maksymalnym poziomie.

Instalacja na telefonie: `manifest.webmanifest` (nazwa, ikony, pełny ekran), `sw.js` (gra bez internetu) i pliki `ikona-*.png`. Sam `index.html` nadal działa bez nich.

Najwyższa możliwa prędkość aut: `MAKS_PREDKOSC` (m/s, 100 = 360 km/h).

Mapa Upiorny Lunapark: tempo trudności, strefy, nagrody, paliwo i zakazane pary przeszkód są w `LUNAPARK`, a dziesięć przeszkód w `ODCINKI_LUNAPARKU` (każda wartość to `[łatwo, pełna trudność, maksimum]`, a czwarta, jeśli jest, rośnie od 1000 do 4000 m).

Stark Varg: wpis `varg` w `AUTA`. Pole `wycofany` ukrywa go w sklepie (zostaje tylko u graczy, którzy już go mają). Oprócz pól Surrona ma `dane` (liczby w garażu), `jalowy` (zużycie bez gazu), `grudy` (ziemia spod koła), `opadanie` (ile razy mocniej spada w locie), `glosnosc` (świst silnika), `skala` (wielkość rysunku w garażu) oraz wymiary i strój kierowcy w `jezdziec`. W `odzysk` pole `zwrot` mówi, jaka część zużytej energii wraca przy toczeniu bez gazu, a `tempo` jak szybko.

Mapa Zatoka Krakena: tempo trudności, strefy, nagrody i paliwo są w `ZATOKA`, a dziewięć przeszkód w `ODCINKI_ZATOKI` (zapis wartości jak w Lunaparku).

Rekin: wpis `rekin` w `AUTA`. Pole `plywa` ustawia pływanie: `zanurzenie` (jak głęboko siedzi w dołach z wodą), `opor`, `sruba` (ciąg na głębokiej wodzie) i `predkosc` (najszybciej na śrubie).

Mapa Wielka Góra: wszystko jest w `GORA` w `index.html`. `ziarno` = kształt trasy, `stoki` = wysokość i stromizna gór na kolejnych odcinkach, `czesci` = wygląd, przyczepność i przeszkody każdej części oraz miejsca ustawione na stałe (`punkty`: jaskinie z długością, flipy, wietrzne ściany z siłą wiatru), `flipy` = kształt rampy, premia i obroty, `koniec` = lód i wiatr po 15 km. Trasa jest przy każdym przejeździe taka sama.

Siedem ciężkich map (`PUSZCZA`, `PRZELECZ`, `KANION`, `HUTA`, `ORBITA`, `LUNAPARK`, `ZATOKA` w `index.html`) ma stałą trasę, taką samą przy każdym przejeździe i dla każdego auta. Ustawienia każdej z nich:
- `ziarno` = układ trasy (inna liczba to inna trasa), `trudnosc` = jak szybko rosną przeszkody,
- `stoki` = od którego metra, najmniejsza i największa wysokość gór, najmniejszy i największy kąt,
- `czesci` = części trasy: wygląd, lista przeszkód i `punkty`, czyli miejsca ustawione na stałe,
- `proba` w `punkty` = ściana, na której odpadają słabsze auta: `[przyczepność, wiatr, kąt, wysokość]`,
- `kanistry`, `spalanie`, `ostatniKanister` = paliwo, `koniec` = lód i wiatr po 10 km.

Mapa Dolina Dinozaurów: ustawienia są w `DINO`, a przeszkody w `ODCINKI_DINO` (te same pola co w siedmiu ciężkich mapach). Własne miejsca w `punkty`: `trex` (pościg), `stegozaur` (jazda po grzbiecie), `porwanie` (lot z pterodaktylem), `szkielet` (jaskinia), `krater` (flip). `szyja` w `ODCINKI_DINO`: `luka` = przerwa za głową, `wznos` = jak wysoko głowa się podnosi. Nowa mapa musi być też na liście w `firestore.rules`, inaczej jej wyniki nie trafią do wspólnej tabeli.

Rekordy: `rekordyAut` w zapisie gry, osobno dla każdej mapy i auta. Stare wspólne `rekordy` są usuwane przy pierwszym uruchomieniu.

Reset monet: przy pierwszym uruchomieniu nowej wersji każdy zapis dostaje `MONETY_PO_RESECIE` monet, a monety bez limitu się wyłączają. Żeby zrobić to jeszcze raz, zwiększ `NR_RESETU` o 1.

Premie za dystans i za punkty kontrolne są jednorazowe: płacą tylko za metry dalej niż rekord danego auta na danej mapie (`G.rekord` w `logikaTrasy` i `logika`).

Nick i globalna tabela rekordów: nick jest w menu, a tabela w 🏆 Rekordy → 🌍 Wszyscy gracze. Wyniki trzyma baza Firebase (Firestore). Włączenie:
1. Na https://console.firebase.google.com utwórz projekt (bez Google Analytics).
2. Authentication → Sign-in method → włącz „Anonymous”.
3. Firestore Database → Create database → tryb produkcyjny. W zakładce Rules wklej całą zawartość `firestore.rules` i kliknij Publish.
4. Project settings → Your apps → ikona `</>` → zarejestruj aplikację i skopiuj `projectId` oraz `apiKey`.
5. Wpisz je w `BAZA` w `index.html`. Są jawne z założenia, bazy pilnują zasady z punktu 3.

Łatwe mapy: `ziarno` w `POZIOMY` to stały układ trasy, monet i kanistrów (inna liczba = inna trasa). Od 10 000 m zaczynają się wielkie góry: wysokości i kąty są w `WIELKIE_GORY`, a poprawki dla mapy w jej polu `gory`.

Ceny ulepszeń zależą od ceny auta: mnożnik `DROZYZNA`, cena pierwszego poziomu w `ULEPSZENIA`, wzrost na poziom w `WZROST_CENY`.

Smok: wpis `smok` w `AUTA`. Pole `szybuje` ustawia skrzydła na przycisk: `nosnosc` (jaką część ciężaru niosą przy opadaniu), `pelnaOd` (od jakiej prędkości niosą w pełni), `czas` (na ile sekund się rozkładają) i `odnowienie` (ile sekund trzeba potem czekać).
