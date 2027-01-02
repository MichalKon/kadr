'use strict';
// Wartości w kolejności: ciemne sceny, jasne sceny, dźwięk, kulisy.
const seanse = {
  "1": {
    "marks": "2331",
    "view": "Przy locie tuż nad ziemią przenieś wzrok z twarzy pilota na horyzont. Sprawdź, czy widać jednocześnie strukturę białych chmur, błyski na kadłubie i cień pod hełmem.",
    "sound": "Kiedy odrzutowiec mija kamerę, wsłuchaj się w zmianę wysokości dźwięku. Po cięciu do kokpitu spod ryku silnika powinny wyłonić się oddech i głos w słuchawkach.",
    "extra": "Aktorzy naprawdę wzbijali się w powietrze w dwumiejscowych F/A-18F Super Hornet. Za sterami siedzieli piloci marynarki, a na drugim fotelu aktorzy musieli sami zadbać o nagranie swojego występu. Na ziemi reżyser mógł dopiero sprawdzić, co udało się uchwycić.",
    "refs": [
      "https://theasc.com/article/top-gun-maverick/"
    ]
  },
  "2": {
    "marks": "2333",
    "view": "Podczas pościgu przez pustynię porównaj pomarańcz piasku, żółć ognia i biel rozgrzanego metalu. Zobacz, jak długo da się śledzić pojazdy znikające w tumanach kurzu.",
    "sound": "Spróbuj wyłowić z pościgu jeden silnik. Gdy pojawia się gitarzysta, posłuchaj, jak dźwięk jego instrumentu przybliża się i oddala razem z ciężarówką.",
    "extra": "W Namibii koordynator Guy Norris kierował chwilami nawet 150 kaskaderami naraz. Wiele pojazdów naprawdę pędziło przez pustynię, a cyfrowo usuwano między innymi liny, na których wisieli wykonawcy.",
    "refs": [
      "https://au.rollingstone.com/movies/movie-reviews/mad-max-fury-road-the-story-behind-its-most-insane-stunts-679/",
      "https://www.fxguide.com/fxfeatured/mad-max-fury-road-special-and-visual-effects-roundtable/"
    ]
  },
  "3": {
    "marks": "2333",
    "view": "Tuż pod powierzchnią wody poszukaj ruchomych plam słońca na skórze i roślinach. Po zmroku przyjrzyj się, jak drobne świecące organizmy odcinają się od głębokiego turkusu.",
    "sound": "Wybierz moment, kiedy kamera zanurza się wraz z bohaterami. Jak szybko znikają wysokie tony fal i gdzie między kolumnami pojawiają się głosy morskich stworzeń?",
    "extra": "Do rejestracji ruchu pod wodą powstał zbiornik o wymiarach około 37 × 18 × 9 metrów, mieszczący blisko milion litrów wody. Ekipa mogła wytwarzać w nim fale. Później animatorzy musieli dopasować do gry aktorów ruch cyfrowej wody i włosów oraz wędrówkę światła po skórze.",
    "refs": [
      "https://thewaltdisneycompany.com/news/how-avatar-the-way-of-water-revolutionizes-underwater-cinematography/"
    ]
  },
  "4": {
    "marks": "3232",
    "view": "W nocnym Paryżu wypatruj kolorowych odbić na mokrej jezdni. W mieszkaniu oglądanym z góry sprawdź, czy po rozbłysku amunicji zapalającej od razu widzisz szczegóły w ciemnych pokojach.",
    "sound": "Spróbuj śledzić Johna z zamkniętymi oczami przez kilka sekund. Kierunek strzałów, pogłos i tłumienie za ścianą podpowiadają, w którym pokoju trwa walka.",
    "extra": "Mieszkanie zbudowano na planie, a kaskaderzy przez około 12 dni ćwiczyli ruchy, do których trzeba było dopasować przejazd kamery. Na paryskich schodach dubler Vincent Bouillon naprawdę staczał się po wielu stopniach w jednym ujęciu.",
    "refs": [
      "https://soc.org/project/john-wick-chapter-4-8/",
      "https://www.slashfilm.com/1231813/john-wick-chapter-4-stunt-coordinators-on-the-violent-ballet-of-the-movies-epic-fight-scenes-exclusive-interview/"
    ]
  },
  "5": {
    "marks": "3233",
    "view": "Przy Gargantui zobacz, jak jasny pas materii wygina się nad czarnym środkiem. Porównaj drobne gwiazdy z jasną, prawie jednolitą taflą oceanu na planecie Millera.",
    "sound": "Podczas dokowania spróbuj usłyszeć najniższy ton organów pod narastającym rytmem. Zwróć uwagę, co zostaje z tego brzmienia, gdy kamera przenosi się poza statek.",
    "extra": "Fizyk Kip Thorne dostarczył równań, a zespół efektów napisał program odtwarzający drogi promieni światła w pobliżu wirującej czarnej dziury. Za to do wielu ujęć statków, w tym Endurance, posłużyły duże, fizyczne modele.",
    "refs": [
      "https://arxiv.org/abs/1502.03808",
      "https://www.screendaily.com/awards/the-vfx-of-interstellar/5082127.article"
    ]
  },
  "6": {
    "marks": "3333",
    "view": "Porównaj neony w deszczu z pomarańczową mgłą nad Las Vegas. Przy jasnych literach na ciemnym tle sprawdź, czy wokół nich nie pojawia się szeroka poświata i czy wciąż widać krople.",
    "sound": "W scenie otwierającej posłuchaj, jak długo wybrzmiewa niski pomruk. W mieście spróbuj oddzielić szum deszczu od głosów reklam i przelotów pojazdów.",
    "extra": "Roger Deakins korzystał z instalacji złożonych z setek lamp. Na jednym z planów ekran LED o wymiarach około 12 × 9 metrów wyświetlał nagrany wcześniej obraz. Zmiany jasności i koloru naprawdę oświetlały aktorów i dekoracje.",
    "refs": [
      "https://britishcinematographer.co.uk/roger-deakins-cbe-bsc-asc-blade-runner-2049/"
    ]
  },
  "7": {
    "marks": "3232",
    "view": "W tunelu śledź zarys peleryny między błyskami wystrzałów. Na ulicach Gotham popatrz na czerwone i niebieskie refleksy w deszczu oraz szczegóły czarnego kostiumu.",
    "sound": "Zanim ruszy batmobil, spróbuj uchwycić moment, w którym do wysokiego świstu dołącza niski pomruk silnika. Potem śledź przejazd auta między głośnikami.",
    "extra": "Greig Fraser zestawił cyfrową kamerę ARRI ALEXA LF ze specjalnie dostrojonymi obiektywami anamorficznymi ALFA. Środek kadru zachowuje ostrość, a krawędzie miękną. Dla uzyskania faktury dawnego kina materiał przeniesiono na taśmę i ponownie zeskanowano.",
    "refs": [
      "https://britishcinematographer.co.uk/greig-fraser-asc-acs-the-batman/",
      "https://fotokem.com/fotokem-shift-dune-batman/"
    ]
  },
  "8": {
    "marks": "1333",
    "view": "Podczas pierwszego wyścigu w OASIS spróbuj odczytać szyldy za samochodami. Przy szybkich skrętach śledź krawędzie pojazdów i kolorowe odbicia na karoserii.",
    "sound": "Wybierz jeden samochód i podążaj za jego silnikiem od lewej do prawej. Zwróć uwagę, jak zmienia się skala dźwięku, kiedy do wyścigu wkracza King Kong.",
    "extra": "Aktorzy grali awatary w kostiumach rejestrujących ruch. Na planie osiedla ustawiono około dwudziestu prawdziwych przyczep, dzięki czemu aktorzy mogli się po nich wspinać. Resztę zabudowy dodano cyfrowo.",
    "refs": [
      "https://digitaldomain.com/work/ready-player-one/"
    ]
  },
  "9": {
    "marks": "3333",
    "view": "Spójrz na grzbiety wydm pod słońce i piasek unoszony przez czerwia. Potem porównaj je z twarzami w głębi skalnych wnętrz i czarno-białą areną na Giedi Prime.",
    "sound": "Przed pojawieniem się czerwia spróbuj oddzielić regularny stuk dudnika od coraz głębszego pomruku pod piaskiem. Kiedy wchodzi muzyka, sprawdź, czy nadal słychać przesypujące się ziarna.",
    "extra": "Choć film trafił do kin IMAX, Greig Fraser nagrywał obraz cyfrowo kamerami ARRI ALEXA 65 i Mini LF. Pustynię Arrakis zagrały między innymi plenery Jordanii i Zjednoczonych Emiratów Arabskich. Podczas jazdy na czerwiu ruchoma konstrukcja szarpała aktorem, a artyści cyfrowo rozbudowali stworzenie i otoczenie.",
    "refs": [
      "https://filmmakermagazine.com/126135-interview-cinematographer-greig-fraser-dune-part-two/",
      "https://beforesandafters.com/2025/01/02/i-still-have-red-dust-on-my-motion-base/",
      "https://www.unrealengine.com/spotlights/unreal-engine-streamlines-desert-production-on-dune-part-two",
      "https://www.camnoir.com/ep257/"
    ]
  },
  "10": {
    "marks": "2233",
    "view": "Podczas pościgu obserwuj koła, dym i odłamki na asfalcie. Te drobiazgi zdradzają, które obiekty poruszają się w przeciwnym kierunku czasu.",
    "sound": "Wsłuchaj się w dźwięk tuż przed uderzeniem. Część efektów narasta do momentu kontaktu, jakby pogłos pojawiał się wcześniej niż jego przyczyna.",
    "extra": "Aktorzy i kaskaderzy ćwiczyli fragmenty walk w obu kierunkach. Film kręcono na negatywie 65 mm w dwóch formatach, IMAX i Panavision. Często spotykane w opisach 70 mm to szerokość kinowej kopii projekcyjnej.",
    "refs": [
      "https://apnews.com/article/9a43a2a15dd50de018295ac5fe27325a",
      "https://www.esquire.com/uk/culture/film/a36499462/tenet-special-effects-interview/"
    ]
  },
  "11": {
    "marks": "3232",
    "view": "W ciemnym domu i lesie szukaj drobnych ruchów na granicy światła. Kiedy zapalą się czerwone lampki, sprawdź, czy nadal widzisz kształty przedmiotów w cieniu.",
    "sound": "Porównaj szelest bosych stóp na piasku z krokiem na drewnianej podłodze. Zwróć uwagę, jak szybko zaczynasz nasłuchiwać każdego skrzypnięcia.",
    "extra": "Stworzenia zaprojektowali i animowali artyści Industrial Light & Magic. Przyjrzyj się, jak podczas nasłuchiwania rozchylają się płytki na głowie potwora. Ten ruch pozwala śledzić zagrożenie nawet w ciszy.",
    "refs": [
      "https://www.ilm.com/vfx/a-quiet-place/"
    ]
  },
  "12": {
    "marks": "2323",
    "view": "Na tle śniegu poszukaj śladów butów i faktury lodu. We mgle porównaj kolejne plany lasu, a przy ognisku sprawdź, ile szczegółów twarzy pozostaje poza zasięgiem płomieni.",
    "sound": "W scenach nad rzeką spróbuj rozróżnić szeroki szum nurtu, pluski tuż przy bohaterze i ciężki oddech. Który dźwięk wydaje się najbliższy?",
    "extra": "Ekipa korzystała między innymi z kamer ARRI ALEXA XT i wielkoformatowej ALEXA 65. Do zdjęć pod wodą operator Pete Romano umieścił drugą z nich w szczelnej obudowie HydroFlex.",
    "refs": [
      "https://www.arri.com/resource/blob/32366/7dfc51443b6f4b561bd8c928d4dc4f97/2015-9-arri-news-english-data.pdf#page=3"
    ]
  },
  "13": {
    "marks": "2333",
    "view": "Porównaj fakturę skóry w czarno-białych zbliżeniach z twarzami w kolorze. Przy próbie Trinity zwróć uwagę na przejście od ciemności przez oślepiający błysk do widocznych warstw ognia.",
    "sound": "Zostaw głośność na poziomie wygodnym do słuchania rozmów. Po błysku na pustyni wsłuchaj się w oddech i policz sekundy do nadejścia huku.",
    "extra": "Kodak przygotował specjalną wersję taśmy Double-X o szerokości 65 mm. Samą próbę Trinity złożono z wielu nagranych elementów, w tym zbliżeń kontrolowanych wybuchów i zdjęć modeli. Połączono je cyfrowo, żeby uzyskać skalę eksplozji jądrowej.",
    "refs": [
      "https://www.kodak.com/en/motion/blog-post/oppenheimer/",
      "https://www.artofvfx.com/oppenheimer-andrew-jackson-production-vfx-supervisor-and-giacomo-mineo-dneg-vfx-supervisor/"
    ]
  },
  "14": {
    "marks": "2333",
    "view": "W scenach lotniczych poszukaj linii oddzielającej blade niebo od morza. Na plaży popatrz, jak dym przesłania stojących w kolejce żołnierzy i co widać w jego najciemniejszej części.",
    "sound": "Gdy nadlatuje samolot, spróbuj określić kierunek, zanim zobaczysz go na ekranie. Po przeniesieniu akcji pod pokład posłuchaj, jak zmienia się odgłos uderzeń o kadłub.",
    "extra": "Nolan wrócił na plaże Dunkierki z kamerami IMAX i Panavision na taśmę 65 mm. Obok prawdziwych samolotów w filmie wystąpiły też małe jednostki, które brały udział w ewakuacji w 1940 roku.",
    "refs": [
      "https://www.nprillinois.org/arts-life/2017-07-20/dunkirk-director-christopher-nolan-we-really-try-to-put-you-on-that-beach",
      "https://www.kodak.com/en/motion/blog-post/dunkirk-imax/"
    ]
  },
  "15": {
    "marks": "3233",
    "view": "Skup wzrok na chmurach nad ranczem. Przy pojedynczych lampach sprawdź, czy czerń nieba pozostaje równa, a lokalne wygaszanie nie ukrywa sylwetek koni i drobnych gwiazd.",
    "sound": "Gdy coś przemieszcza się nad ranczem, śledź dźwięk od jednego głośnika do drugiego. Spróbuj wyłapać odległe głosy, zanim bohaterowie spojrzą w niebo.",
    "extra": "Hoyte van Hoytema pracował z kamerami IMAX i System 65. Na dzień, zmierzch i noc filmowaną za dnia wybierał głównie taśmę Kodak 250D. Przy słabym oświetleniu wnętrz używał czulszej 500T, a do zdjęć z powietrza sięgał po 50D.",
    "refs": [
      "https://www.kodak.com/en/motion/blog-post/nope/"
    ]
  },
  "16": {
    "marks": "3232",
    "view": "Porównaj wypaloną słońcem pustynię z pokojem w motelu. Przy drzwiach obserwuj wąski pasek światła nad podłogą i ruch cienia po drugiej stronie.",
    "sound": "W motelu spróbuj wychwycić kroki, ich nagłe zatrzymanie i cichy pisk wykręcanej żarówki. Jak daleko od drzwi wydaje się stać człowiek na korytarzu?",
    "extra": "Dźwiękowiec Craig Berkey opowiadał, jak wiele zależało w scenie w motelu od odstępów między odgłosami. Dłuższa przerwa daje widzowi czas, żeby razem z bohaterem zaczął nasłuchiwać następnego ruchu.",
    "refs": [
      "https://designingsound.org/2007/11/15/no-country-for-old-men-exclusive-interview-with-sound-designerre-recording-mixer-craig-berkey/"
    ]
  },
  "17": {
    "marks": "3333",
    "view": "W pierwszym długim ujęciu spójrz na odbicie Ziemi w wizjerze. Kiedy astronautka się obraca, śledź granicę między jasnymi chmurami, czernią kosmosu i oświetloną częścią twarzy.",
    "sound": "Wsłuchaj się w rozmowy radiowe. Który głos zbliża się, oddala albo przesuwa wraz z astronautą? Po zmianie perspektywy na wnętrze hełmu poszukaj odgłosów oddechu i drgań.",
    "extra": "Framestore opracowało Light Box, konstrukcję otaczającą aktorów panelami LED. Wyświetlane na nich obrazy zmieniały się w rytm obrotów wirtualnej kamery. Wędrujące po twarzy Sandry Bullock światło zarejestrowano więc już na planie.",
    "refs": [
      "https://www.fxguide.com/fxfeatured/art-of-led-wall-virtual-production-sets-part-two-how-you-make-one/"
    ]
  },
  "18": {
    "marks": "3213",
    "view": "Przy grze w karty zobacz, jak mały płomień wydobywa z mroku twarze, koronki i jedwab. Spróbuj dostrzec subtelne przejścia między odcieniami brązu w głębi sali.",
    "sound": "Wsłuchaj się w pauzy między wypowiedziami, szelest ubrań i pogłos dużych sal. Porównaj ich brzmienie z otwartą przestrzenią podczas pojedynku.",
    "extra": "Żeby zmieścić tylną część obiektywu tuż przy taśmie, Ed DiGiulio i jego zespół przebudowali kamerę Mitchell BNC. Dzięki temu w wybranych wnętrzach do oświetlenia twarzy wystarczały płonące świece.",
    "refs": [
      "https://theasc.com/article/flashback-barry-lyndon/"
    ]
  },
  "19": {
    "marks": "2333",
    "view": "Śledź linię okopu, gdy kamera mija kolejnych żołnierzy. W nocnych ruinach patrz na ściany budynków. Każda flara przesuwa cienie i na chwilę odsłania dalszy plan.",
    "sound": "Kiedy kamera skręca za bohaterami, posłuchaj, jak zmienia się położenie głosów mijanych ludzi. W ruinach spróbuj oddzielić echo wystrzału od samego strzału.",
    "extra": "Roger Deakins wybrał kompaktową kamerę ARRI ALEXA Mini LF. Wiele długich ujęć trzeba było połączyć tak, by po obu stronach cięcia zgadzały się tempo marszu, pozycja kamery i kierunek światła. Spróbuj wypatrzyć takie przejście, gdy coś na moment zasłania cały kadr.",
    "refs": [
      "https://www.arri.com/news-en/arri-equipment-and-services-support-oscar-winners/194810-194810"
    ]
  },
  "20": {
    "marks": "3233",
    "view": "W otwarciu przyjrzyj się odbiciom na fasadach wieżowców. W nocnym pościgu śledź reflektory i światła miasta na tle czarnych szyb. W niektórych wydaniach zmieniają się też proporcje obrazu.",
    "sound": "Przy pojawieniu się Jokera wyłap cienki, narastający ton. W scenie pościgu zwróć uwagę na chwilę, w której zamiast muzyki napięcie przejmują silniki i uderzenia blachy.",
    "extra": "Napad na bank otwierający film nakręcono kamerami IMAX. Były głośne, a zapas taśmy w kasecie szybko się kończył. Przy dłuższych dialogach ekipa częściej sięgała więc po kamery na taśmę 35 mm.",
    "refs": [
      "https://www.female.com.au/christopher-nolan-the-dark-knight-interview.htm"
    ]
  },
  "21": {
    "marks": "2333",
    "view": "Na pustyni popatrz na odbicia w lśniącej cysternie. Obserwuj, jak zmieniają się w nich kolory nieba, ognia i pyłu, gdy wokół ciężarówki pojawiają się motocykle.",
    "sound": "Wybierz motocykl i śledź jego wysoki warkot na tle nisko pracującego silnika ciężarówki. Kiedy akcja przenosi się pod pojazd, nasłuchuj drgań metalu.",
    "extra": "War Rig był prawdziwym, jeżdżącym pojazdem. Lustrzana powierzchnia cysterny odbijała również to, co miało pozostać poza kadrem. Artyści z DNEG musieli cyfrowo poprawiać odbicia, łącząc wyczyny kaskaderów z efektami komputerowymi.",
    "refs": [
      "https://www.motionpictures.org/2024/12/furiosa-art-director-jacinta-leong-on-building-flying-motorcycles-that-breathtaking-15-minute-action-sequence-2/",
      "https://www.awn.com/vfxworld/dnegs-fury-wasteland-key-vfx-furiosa-mad-max-saga"
    ]
  },
  "22": {
    "marks": "2332",
    "view": "Przy kolejnych lądowaniach na plaży wracaj wzrokiem do tego samego fragmentu pola walki. W deszczu i dymie śledź krawędzie metalowych pancerzy oraz szybkie ruchy obcych.",
    "sound": "Posłuchaj ciężkich kroków w egzoszkielecie i krótkiego szczęku przy zmianie kierunku. W kolejnych powtórkach bitwy spróbuj rozpoznać nadchodzącą eksplozję po samym dźwięku.",
    "extra": "Przeciętny kostium ważył około 39 kg, a najcięższe przekraczały 50 kg. Aktorzy musieli nauczyć się chodzić, obracać i zatrzymywać w tych konstrukcjach. Widać to zwłaszcza w pierwszych, nieporadnych krokach Cage’a.",
    "refs": [
      "https://finance.yahoo.com/news/took-more-4-months-build-125300293.html"
    ]
  },
  "23": {
    "marks": "2333",
    "view": "Podczas skoku o zmierzchu przyjrzyj się twarzy za wizjerem i barwom nieba. W pościgu śmigłowców spróbuj dostrzec szczegóły skalnych ścian i śniegu w jednym ujęciu.",
    "sound": "Porównaj oddech w masce podczas skoku, echo motocykla między budynkami Paryża i puls wirników w górach. Czy łatwo śledzić głosy na tle tych trzech dźwięków?",
    "extra": "Skok trzeba było zgrać z krótką chwilą odpowiedniego światła o zmierzchu. Przy innej scenie, skoku między londyńskimi dachami, Cruise złamał kostkę. Ujęcie, w którym uderza stopą o ścianę i podciąga się na dach, trafiło do filmu.",
    "refs": [
      "https://www.independent.co.uk/arts-entertainment/films/news/mission-impossible-6-fallout-tom-cruise-stunt-broken-ankle-video-trailer-a8181096.html"
    ]
  },
  "24": {
    "marks": "3333",
    "view": "Popatrz na roboty w pełnym słońcu i pod neonami nocnego miasta. Sprawdź, czy na ich metalowych częściach da się rozpoznać kolory otoczenia. W plenerach śledź niebieskie światło przecinające krajobraz.",
    "sound": "Podczas przelotu stacji NOMAD spróbuj wychwycić niski pomruk pod odgłosami otoczenia. Zwróć uwagę, co słychać na chwilę przed uderzeniem.",
    "extra": "Gareth Edwards i jego zespół filmowali w wielu krajach, między innymi w Tajlandii. Wybierali istniejące wsie, świątynie i krajobrazy, a później dodawali do nich cyfrową architekturę i maszyny. Kierunek światła na miejscu stawał się wskazówką dla twórców efektów.",
    "refs": [
      "https://www.cntraveler.com/story/the-creator-movie"
    ]
  },
  "25": {
    "marks": "3333",
    "view": "W drodze do tunelu obserwuj sylwetki żołnierzy znikające na tle zachodu słońca. Potem porównaj zielony obraz noktowizora z jasnością ciał na obrazie termowizyjnym.",
    "sound": "Podczas jazdy konwoju wyłap puls pod odgłosami silników. Posłuchaj, jak zmienia się napięcie, gdy w miejsce basu wchodzą krótkie komunikaty i szum ulicy.",
    "extra": "Roger Deakins użył prawdziwej kamery termowizyjnej. Zielonkawy obraz noktowizji uzyskał za pomocą wzmacniacza światła montowanego przy obiektywie. Zmiana wyglądu sceny podpowiada, przez czyj sprzęt w danej chwili patrzymy.",
    "refs": [
      "https://screencrush.com/roger-deakins-sicario-interview/"
    ]
  },
  "26": {
    "marks": "3232",
    "view": "W opuszczonej fabryce poszukaj szczegółów w ciemnych przejściach za bohaterami. Porównaj je z gałęziami w lesie i twarzami oświetlonymi ogniem.",
    "sound": "Zostaw stałą głośność. Przy zmianach perspektywy między Regan i pozostałymi bohaterami spróbuj wychwycić ostatni odgłos przed ciszą oraz pierwszy po jej przerwaniu.",
    "extra": "W równolegle prowadzonych scenach montażyści zmieniali jednocześnie miejsce akcji i sposób, w jaki słyszymy świat. Gwałtowne przejście od pełnej ścieżki do niemal zupełnej ciszy pozwala rozpoznać perspektywę Regan, zanim zobaczymy jej twarz.",
    "refs": [
      "https://headlinerhub.com/a-quiet-place-part-ii-the-silent-treatment.html"
    ]
  },
  "27": {
    "marks": "3133",
    "view": "Gdy załoga przemierza korytarze, wypatruj kształtów wśród przewodów, łańcuchów i pary. Zobacz, jak trudno odróżnić sylwetkę Obcego od maszynerii statku przy punktowym oświetleniu.",
    "sound": "W pustych pomieszczeniach wsłuchaj się w jednostajny szum wentylacji, syk pary i stukanie metalu. Kiedy któryś z tych odgłosów milknie, czy od razu to zauważasz?",
    "extra": "Za wygląd stworzenia odpowiadał H.R. Giger. Ekipa korzystała z kostiumu i mechanicznych efektów. Podczas sceny przy stole technicy ukryci pod blatem tłoczyli sztuczną krew. Veronica Cartwright znała scenariusz, ale nie spodziewała się, że strumień trafi ją prosto w twarz.",
    "refs": [
      "https://weylanduplink.com/news/executing-alien-ronald-shusett-interview",
      "https://www.vulture.com/article/veronica-cartwright-answers-all-our-questions-about-alien.html"
    ]
  },
  "28": {
    "marks": "2333",
    "view": "Przy spokojnej tafli oceanu poszukaj granicy między gwiazdami a ich odbiciem. W nocy śledź świecące smugi w wodzie, a o zachodzie słońca przyjrzyj się mokrej sierści tygrysa.",
    "sound": "Przymknij oczy i spróbuj określić rozmiar łodzi po skrzypieniu desek oraz chlupocie fal. Podczas burzy sprawdź, czy pod grzmotami nadal słychać uderzenia w burtę.",
    "extra": "Sceny z łodzią kręcono między innymi w olbrzymim basenie na Tajwanie, gdzie można było sterować falami. Artyści z Rhythm & Hues odpowiadali za cyfrowego tygrysa i wiele ujęć oceanu. Musieli zgrać symulację fal z ruchem łodzi i światłem odbitym na futrze.",
    "refs": [
      "https://www.fxguide.com/fxfeatured/life-of-pi/"
    ]
  },
  "29": {
    "marks": "3333",
    "view": "W wyścigu motocykli świetlnych śledź cienkie niebieskie i pomarańczowe linie. Sprawdź, czy w czerni tuż przy nich zostają detale kombinezonów i czy wokół linii nie powstaje szeroka jasna obwódka.",
    "sound": "Spróbuj oddzielić niski puls muzyki Daft Punk od zmieniającego wysokość dźwięku motocykla. Przy dużym natężeniu basu nadal powinno dać się śledzić smyczki.",
    "extra": "Sceny w świecie Sieci kręcono kamerami stereoskopowymi, rejestrując osobny obraz dla każdego oka. Studio Digital Domain stworzyło też cyfrową twarz młodszego Jeffa Bridgesa dla postaci Clu.",
    "refs": [
      "https://digitaldomain.com/work/tron-legacy/",
      "https://www.cgw.com/Press-Center/Web-Exclusives/2011/Tron-Legacy.aspx"
    ]
  },
  "30": {
    "marks": "3123",
    "view": "Śledź dłonie iluzjonisty na tle ciemnej sceny, nawet gdy reflektor kieruje wzrok gdzie indziej. W laboratorium Tesli popatrz na kontury przedmiotów między kolejnymi wyładowaniami.",
    "sound": "Zwróć uwagę na trzaski urządzeń, stuk mechanizmu pod sceną i odgłosy zza kulis. Które z nich wyprzedzają chwilę, w której widz dostrzega efekt sztuczki?",
    "extra": "Iluzjoniści Ricky Jay i Michael Weber uczyli aktorów, jak trzymać rekwizyty i prowadzić uwagę publiczności. Do laboratorium zbudowano model cewki Tesli. Przypisana jej w opowieści niezwykła moc jest pomysłem scenarzystów.",
    "refs": [
      "https://doczz.net/doc/3788701/special-note-to-journalists--the-prestige-is-a",
      "https://montebubbles.net/blog7/2006/10/production_notescredits_flicka.html"
    ]
  },
  "31": {
    "marks": "2333",
    "view": "Podczas przejazdów przez Los Angeles lat 70. porównaj ostre słońce na karoserii z cieniem wewnątrz samochodu. Wieczorem wypatruj szyldów i odbić światła w szybach.",
    "sound": "Przy radiu samochodowym zwróć uwagę, jak wąsko i metalicznie brzmi piosenka obok pełniejszego głosu kierowcy. Co zmienia się, gdy kamera opuszcza wnętrze auta?",
    "extra": "David Fincher i Erik Messerschmidt inspirowali się filmami „Wszyscy ludzie prezydenta”, „Klute” i „Shaft”. Sięgnęli po obiektywy anamorficzne i światło zastane. Ren Klyce odtworzył brzmienie samochodowego radia, przesyłając muzykę nadajnikiem AM i nagrywając ją przez stary głośnik.",
    "refs": [
      "https://www.netflix.com/tudum/features/cliff-booth-made-in-hollywood",
      "https://www.netflix.com/tudum/features/the-crafts-of-cliff-booth"
    ]
  },
  "32": {
    "marks": "3232",
    "view": "Porównaj ten sam dom w porze śniadania i po zmroku. W restauracjach obserwuj, jak oświetlone są twarze, a podczas nocnej jazdy przez New Jersey przyjrzyj się temu, co zostaje w cieniu.",
    "sound": "Przy rodzinnym stole spróbuj śledzić jedną rozmowę na tle innych głosów i brzęku naczyń. Na końcu odcinka posłuchaj, czy wybrana piosenka współgra z ostatnią sceną, czy zmienia jej wydźwięk.",
    "extra": "Serial kręcono na taśmie 35 mm. Starannie komponowane kadry i światło wyglądające na zastane łączą się z bardzo konkretną geografią. Już za kierownicą w czołówce Tony mija prawdziwe drogi, zakłady i domy w New Jersey.",
    "refs": [
      "https://www.postmagazine.com/publications/2002/november-1-2002/the-sopranos-killer-cuts/"
    ]
  },
  "33": {
    "marks": "2222",
    "view": "Spójrz na ciemnozielony lakier auta w garażu i w pełnym słońcu. Na ganku Walta obserwuj, jak w cieniu pod dachem zmieniają się rysy twarzy podczas rozmowy.",
    "sound": "W spokojniejszych scenach wsłuchaj się w chropowaty głos Walta, odgłosy z sąsiednich podwórek i przerwy w dialogu. Zobacz, jak wiele mówi samo westchnienie.",
    "extra": "Tytułowe auto to Ford Gran Torino Sport z 1972 roku. Clint Eastwood kręcił w prawdziwych domach i na ulicach w Michigan. Eastwood zwykle ogranicza liczbę dubli. Zwróć uwagę, jak swobodnie debiutanci reagują na zaczepki Walta.",
    "refs": [
      "https://www.hachette-collections.com/medias/en-us/download-center/A21_FF_01_US.pdf#page=9"
    ]
  },
  "34": {
    "marks": "2333",
    "view": "Na pofałdowanej drodze obserwuj, kiedy dach auta wynurza się zza wzniesienia. Zobacz, jak wyraźnie można odróżnić rozgrzane powietrze nad asfaltem od pustynnego krajobrazu w oddali.",
    "sound": "Podczas pościgu śledź dźwięk silnika, kiedy auto znika za kolejną górką. W innych scenach posłuchaj, jak pojedyncze uderzenia fortepianu zmieniają rytm akcji.",
    "extra": "Ekipa Paula Thomasa Andersona odwiedziła ponad dziesięć hrabstw w Kalifornii. Gdy w jednym mieście trwały zdjęcia, inne zespoły już przygotowywały następne lokacje i demontowały poprzednie dekoracje.",
    "refs": [
      "https://in70mm.com/presents/1954_vistavision/2025_battle/press/index.htm"
    ]
  },
  "35": {
    "marks": "3222",
    "view": "Kiedy wraca scena z dzieciństwa, wybierz jeden punkt odniesienia, na przykład lampę, drzwi albo fragment ściany. Porównaj kolory i oświetlenie z kolejną wersją wydarzeń, także w szpitalu i więzieniu.",
    "sound": "Przy przejściach w przeszłość zwróć uwagę na narastający szum. Spróbuj uchwycić moment, w którym odgłosy nowego miejsca przejmują ścieżkę dźwiękową.",
    "extra": "Powtarzające się kadry działają jak wizualna gra pamięciowa. Ustawienie postaci i znane wnętrze pozwalają szybko rozpoznać scenę, a zmiana światła, przedmiotu albo wyrazu twarzy zdradza, że tym razem wydarzenia mogą potoczyć się inaczej.",
    "refs": []
  },
  "36": {
    "marks": "2333",
    "view": "Na morzu przyjrzyj się białej pianie, mokrym burtom i liniom wysp na horyzoncie. W scenach burzy oraz przy ogniu poszukaj szczegółów w ciemnych sylwetkach ludzi i mitycznych stworzeń.",
    "sound": "Wsłuchaj się w nakładające się odgłosy wiatru, fal, skrzypienia drewna i komend na pokładzie. Czy potrafisz wskazać pojedynczy głos pośrodku tej przestrzeni?",
    "extra": "To pierwszy pełnometrażowy film fabularny nakręcony w całości na taśmie IMAX. Ekipa użyła m.in. nowej kamery Keighley i obudowy tłumiącej hałas mechanizmu, zwanej blimpem. Przez kamery przeszło około 2,1 miliona stóp taśmy, czyli blisko 640 kilometrów.",
    "refs": [
      "https://www.in70mm.com/presents/1970_imax/2026_the_odyssey/odyssey/index.htm",
      "https://www.thewrap.com/creative-content/movies/christopoher-nolan-keighley-camera-odyssey-imax/"
    ]
  },
  "37": {
    "marks": "3233",
    "view": "Gdy Paryż składa się nad głowami bohaterów, śledź okna i balkony na krawędzi zgięcia. W hotelu wybierz jeden kinkiet jako punkt odniesienia. W górach poszukaj faktury śniegu wśród eksplozji.",
    "sound": "Przy przejściach między poziomami snu spróbuj odnaleźć ten sam sygnał muzyczny w różnym tempie. Zwróć uwagę, jak dłuższe, niższe brzmienia zmieniają poczucie czasu.",
    "extra": "Śnieżna forteca też miała fizyczny odpowiednik. Do ujęcia jej zniszczenia ekipa zbudowała miniaturę w skali 1 do 6. Załamanie konstrukcji wywołały zsynchronizowane mechanizmy hydrauliczne i ładunki pirotechniczne.",
    "refs": [
      "https://www.fxguide.com/fxfeatured/inception/",
      "https://static.bafta.org/files/svfx-statement-inception-767.pdf#page=1"
    ]
  },
  "38": {
    "marks": "3333",
    "view": "W otwarciu przyjrzyj się samolotom na tle jasnego nieba. Na stadionie śledź kolejne rzędy trybun, a potem porównaj biel śniegu na ulicach Gotham z czernią podziemnych tuneli.",
    "sound": "W podziemiach posłuchaj, jak długo po każdym ciosie słychać jego echo. Na stadionie spróbuj odróżnić głos z nagłośnienia od pomruku tłumu i niskich uderzeń.",
    "extra": "Do dużych sekwencji, w tym prologu, wykorzystano kamery IMAX na negatyw 65 mm. Na stadion Heinz Field w Pittsburghu przyszło ponad 11 tysięcy statystów. Dopiero pozostałe miejsca na trybunach zapełniono cyfrowo.",
    "refs": [
      "https://static.bafta.org/files/dark-knight-rises-the-1608.pdf#page=2"
    ]
  },
  "39": {
    "marks": "3233",
    "view": "W pierwszym odcinku porównaj pomarańczową łunę nad blokami Prypeci z zielonkawym światłem w sterowni. Wśród dymu wypatruj twarzy strażaków. Czy widzisz jednocześnie kontury hełmów i fakturę ciemnych mundurów?",
    "sound": "W drugim odcinku, kiedy trzej mężczyźni wchodzą do zalanych korytarzy, posłuchaj plusku wody, oddechów i coraz gęstszego trzasku dozymetru. Spróbuj określić, w którym momencie szum instalacji zaczyna brzmieć jak muzyka.",
    "extra": "Operator Jakob Ihre znalazł sposób na pokazanie niewidzialnego zagrożenia. Rankiem po wybuchu słońce wschodzi za reaktorem. Kilka godzin później, gdy Legasow budzi się w Moskwie, w jego pokoju narasta podobne światło. Ekipa sterowała jego natężeniem za pomocą elektronicznych przesłon na lampach.",
    "refs": [
      "https://britishcinematographer.co.uk/jakob-ihre-fsf-chernobyl/",
      "https://www.the-berliner.com/music-clubs/deconstructing-the-factory-hildur-gudnadottir-and-sam-slater-on-chernobyl-live-kraftwerk/"
    ]
  },
  "40": {
    "marks": "2333",
    "view": "Przy pierwszym zjeździe windą obserwuj uszy Marka i linie ścian za jego głową. Potem przyjrzyj się białym korytarzom. Nawet przy mocnym oświetleniu widać granice między panelami sufitu.",
    "sound": "Zamknij na chwilę oczy przy przejściu z windy przez korytarz do biura. Czy po samym odbiciu kroków od ścian rozpoznasz, w którym miejscu znajduje się Mark?",
    "extra": "Dźwiękowcy dobrali inny pogłos dla windy, korytarza i sali działu MDR. W dużym biurze wybrali krótki, zwarty pogłos. Pomieszczenie wydaje się ogromne, a mimo to odgłosy przy biurkach są niepokojąco bliskie.",
    "refs": [
      "https://www.mixonline.com/post-and-broadcast/tension-in-the-track-the-quiet-rich-sound-of-severance"
    ]
  },
  "41": {
    "marks": "3233",
    "view": "Podczas nocnego starcia w Hongkongu śledź deszcz na pancerzu Gipsy Danger. Popatrz na kolorowe odbicia neonów w wodzie, a przy błyskach spróbuj dostrzec łączenia ciemnych metalowych płyt.",
    "sound": "Wybierz jeden krok robota. Najpierw słychać pracę mechanizmu, potem głuche uderzenie i rozbryzg wody. Sprawdź, czy pod mocnym basem wciąż da się usłyszeć deszcz i głosy pilotów.",
    "extra": "Artyści z Industrial Light & Magic fotografowali i filmowali Hongkong, żeby później cyfrowo odtworzyć ulice i port. Drobne elementy zabudowy pomagają ocenić rozmiary walczących olbrzymów.",
    "refs": [
      "https://www.ilm.com/vfx/pacific-rim/"
    ]
  },
  "42": {
    "marks": "3333",
    "view": "Zatrzymaj wzrok na moście z pomarańczowych płatków, gdy po raz pierwszy odsłania się panorama Krainy Umarłych. Czy pomiędzy tysiącami okien nadal widać ciemne szczeliny i odległe budynki?",
    "sound": "Porównaj pojedyncze szarpnięcia strun w kryjówce Miguela z występem przed publicznością. Posłuchaj, jak zmienia się odległość głosu od słuchacza, kiedy do gitary dołącza cały zespół.",
    "extra": "Animatorzy dopracowywali kontakt palców Miguela ze strunami. Podczas zbliżeń obserwuj obie dłonie. Jedna układa się na gryfie, a druga w tym samym czasie wyznacza rytm.",
    "refs": [
      "https://www.cgw.com/Press-Center/Web-Exclusives/2018/Miguels-Music-in-Coco.aspx"
    ]
  },
  "43": {
    "marks": "2333",
    "view": "Na starcie wyścigu patrz na odbicia trybun w czerwonym lakierze Zygzaka. Wieczorem w Chłodnicy Górskiej śledź, jak po włączeniu neonów kolorowe pasy przesuwają się po chromowanych zderzakach.",
    "sound": "Gdy stawka mija kamerę, spróbuj wyłowić jeden silnik z całego peletonu. Później porównaj równy ryk Zygzaka z odgłosami wysłużonego silnika Złomka.",
    "extra": "Pixar wykorzystał śledzenie promieni światła do obliczania odbić w lakierze. W wybranych zbliżeniach chromowanych elementów twórcy obliczali nawet odbicie jednego odbicia w drugim.",
    "refs": [
      "https://research.pixar.com/docs/2007.SiggraphCourses.JC.pdf#page=46"
    ]
  },
  "44": {
    "marks": "3332",
    "view": "Na ulicach Tokio obserwuj zmieniające się kolory na karoserii Zygzaka. Sprawdź, czy widać krawędzie jaskrawych reklam i szczegóły czarnego asfaltu tuż obok nich.",
    "sound": "Na starcie Grand Prix porównaj wysoki ton silnika Francesca z niższym brzmieniem Zygzaka. Przez kilka zakrętów spróbuj śledzić ich pozycje wyłącznie po dźwięku.",
    "extra": "Twórcy wyodrębnili trzy główne źródła światła w nocnym wyścigu. Trasę oświetlają lampy toru, szyldy na budynkach i reflektory samych zawodników. Zobacz, jak ruch tych ostatnich zmienia odbicia na asfalcie.",
    "refs": [
      "https://history.siggraph.org/wp-content/uploads/2022/06/2011-Labs-Kopelman_Tokyo-Race-Lighting.pdf#page=1"
    ]
  },
  "45": {
    "marks": "2332",
    "view": "Porównaj sterylnie jasną halę treningową z nocnym wyścigiem w błocie. Przyjrzyj się snopom światła w pyle i temu, jak mokra karoseria odbija reflektory.",
    "sound": "W scenie kraksy wyłap chwilę, w której ryk silników ustępuje pojedynczym odgłosom uderzeń i tarcia. Potem posłuchaj, jak inne brzmienie mają opony na piasku i na asfalcie.",
    "extra": "Przed pracą nad sekwencją na błotnistym torze animatorzy wybrali się na prawdziwe nocne zawody na ziemnej nawierzchni. Tor na Florydzie zaprojektowali z kolei tak, żeby jego nowoczesna architektura pasowała do nowego pokolenia zawodników.",
    "refs": []
  },
  "46": {
    "marks": "3333",
    "view": "Spójrz na krawędzie metalowego pancerza Roz po przebudzeniu na wyspie. Wróć do tego szczegółu jesienią, kiedy w tle pojawią się złote liście. Ile kolorów lasu odnajdziesz na jej obudowie?",
    "sound": "Na początku spróbuj umiejscowić ptaki i szelest liści między kolumnami. Podczas nauki latania posłuchaj, jak trzepot skrzydeł stopniowo łączy się z muzyką.",
    "extra": "Wygląd Roz zmienia się razem z jej relacją z wyspą. Z czasem artyści malują na pancerzu świetlne refleksy pociągnięciami pędzla i upraszczają cienie. Robotka coraz bardziej przypomina część ręcznie malowanego krajobrazu.",
    "refs": [
      "https://vfxvoice.com/programming-the-illusion-of-life-into-the-wild-robot/"
    ]
  },
  "47": {
    "marks": "2332",
    "view": "Porównaj obraz z kamery nisko nad bolidem z szerokim ujęciem tego samego zakrętu. W nocnych wyścigach śledź iskry spod podłogi i światło odbite w wizjerach kasków.",
    "sound": "Przy zmianie opon posłuchaj krótkich serii kluczy pneumatycznych, komend radiowych i przyspieszającego bolidu. Czy potrafisz usłyszeć moment, w którym mechanicy kończą pracę?",
    "extra": "W trakcie jednego weekendu wyścigowego ekipa ósmego sezonu korzystała nawet z 20 mikrofonów bezprzewodowych. Do tego dochodziły mikrofony przy kamerach i na tyczkach, które zbierały spontaniczne rozmowy w padoku.",
    "refs": [
      "https://www.formula1.com/en/latest/article/netflix-confirm-formula-1-drive-to-survive-returning-for-season-9.dNByELAp2FCp1kSulHrVd.dNByELAp2FCp1kSulHrVd"
    ]
  },
  "48": {
    "marks": "2333",
    "view": "Zacznij od nocnego wyścigu na torze Daytona. Obserwuj światła na karoseriach samochodów GT. Później w ujęciach z bolidu spróbuj śledzić drgania kasku na tle szybko mijanych barierek.",
    "sound": "Zapamiętaj niski pomruk samochodów GT z pierwszych minut. Gdy akcja przeniesie się do Formuły 1, porównaj go z wyższym tonem silników bolidów i krótkimi przerwami przy zmianie biegów.",
    "extra": "Dźwiękowcy ze Skywalker Sound zdobyli wiele godzin nagrań z bolidu George’a Russella z zespołu Mercedes. W filmie rykowi silnika towarzyszą także odgłosy opon przeskakujących po krawężnikach i podmuchy powietrza za poprzedzającym autem.",
    "refs": [
      "https://www.skysound.com/news/precision-power-and-personality-skywalker-sound-helps-bring-formula-1-to-the-big-screen/"
    ]
  },
  "49": {
    "marks": "3333",
    "view": "Podczas burzy na morzu wypatruj czerwonej flary. Kiedy Arthur i Mera nurkują, zobacz, czy wokół jasnego płomienia wciąż widać sylwetki stworzeń w ciemnej wodzie. Jasność błysków zależy od wersji filmu i telewizora.",
    "sound": "W łodzi podwodnej posłuchaj, jak metaliczny trzask po uderzeniu przechodzi w niski pomruk kadłuba. Potem porównaj brzmienie głosu Arthura na lądzie i pod wodą.",
    "extra": "W pierwszych próbach podwodne dialogi brzmiały tak, jakby rzeczywiście docierały do uszu przez wodę. Efekt był zbyt mocny i trudno było zrozumieć słowa. Dźwiękowcy stopniowo go osłabiali, aż głosy odzyskały wyrazistość.",
    "refs": [
      "https://comicbook.com/dc/news/aquaman-underwater-talking-james-wan/",
      "https://www.avmagazine.it/articoli/4K/1310/aquaman-uhd-4k-hdr_index.html",
      "https://www.hdnumerique.com/dossiers/734-test-4k-ultra-hd-blu-ray-aquaman.html"
    ]
  }
};
const polecaneSeanse = [
  [
    6,
    "Czerń, neony i mgła w deszczu"
  ],
  [
    1,
    "Jasność HDR, chmury i przeloty myśliwców"
  ],
  [
    2,
    "Kolory pustyni, ogień i bas silników"
  ],
  [
    15,
    "Nocne niebo i lokalne wygaszanie"
  ],
  [
    5,
    "Kosmos, organy i głęboki bas"
  ],
  [
    13,
    "Taśma IMAX, kontrast i błyski światła"
  ],
  [
    29,
    "Neony na czarnym tle i muzyka Daft Punk"
  ],
  [
    4,
    "Kolorowe światła i kierunek wystrzałów"
  ],
  [
    3,
    "Barwy oceanu i podwodne detale"
  ],
  [
    17,
    "Czerń kosmosu i przestrzeń w dźwięku"
  ]
];
