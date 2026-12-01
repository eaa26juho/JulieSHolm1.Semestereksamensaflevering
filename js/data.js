// Nedenstående objektliste udgør løsningens "Grundmængde"
// Variablen "products" er global - dvs. tilgængelig for hele løsningen.
const products = [
    
    {
        id: 11,
        title: "Hint",
        description: "Spillet Hint, går ud på at fange det hint til et ord, som din holdkamarat forsøger at fortælle gennem nynne, mime, tale eller tegne.",
        minute: ["femogfyre","tres"],
        uminutter: "45-60 min.", /*Dette er det visuelle og ikke det, der har en value*/
        category: ["Samarbejdespil","Brætspil","Quizspil"],
        rating: ["1","4"],
        urating: "6.5",
        player: ["fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-10 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Hint.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: C5",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/165628/hint"
    }, 
    {
        id: 1,
        title: "Partners",
        description: "Partners er et sjovt, spændende og strategisk brætspil, som leder op til samarbejde for sammen at sikre sig sejreren. Med 4 kort i hver runde, gælder det om at bevæge sig rundt på pladen og få sine brikker ind i hus.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        category: ["Brætspil","Konkurrencespil","Samarbejdespil","Strategispil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["fire"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "4 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Partners.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A6",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/15110/partners"
    },
    {
        id: 2,
        title: "Bezzerwizzer",
        description: "Bezzerwizzer er et sjovt quizspil, hvor man dyster mod hinanden i forskellige kategorier og tester sin viden.",
        minute: ["femogfyrre"],
        uminutter: "45 min.",
        category: ["Konkurrencespil","Quizspil","Brætspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere:"2-6+ per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_bezzerwizzer.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A9",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/32441/bezzerwizzer"
    }, 
    {
        id: 3,
        title: "Matador",
        description: "Matador er et klassisk strategisk brætspil, hvor man køber grunde, bygger huse og hoteller og prøver at få de andre spillere til at gå fallit.",
        minute: ["meretres"],
        uminutter: "90 min.",
        category: ["Konkurrencespil","Quizspil","Strategispil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-8 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_matador.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/327883/matador"
    },
    {
        id: 4,
        title: "Sequence",
        description: "Sequence er et sjovt strategisk brætspil, hvor man spiller kort og placerer brikker på spillepladen for at få fem på stribe.",
        minute: ["tredive"],
        uminutter: "30 min.",
        category: ["Konkurrencespil","Brætspil","Strategispil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-12 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_sequence.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A9",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/2375/sequence"
    },
    {
        id: 5,
        title: "Alias",
        description: "Alias er et sjovt og tempofyldt holdspil, hvor man skal forklare så mange ord som muligt uden at sige selve ordene, mens holdkammeraterne gætter med.",
        minute: ["femogfyrre"],
        uminutter: "45 min.",
        category: ["Konkurrencespil","Brætspil","Quizspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-12 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_alias.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/3818/alias"
    },
    {
        id: 6,
        title: "UNO",
        description: "UNO er et sjovt kortspil, hvor man skal komme af med sine kort ved at matche farver og tal, og være den første til at slippe af med alle sine kort.",
        minute: ["tredive"],
        uminutter: "30 min.",
        category: ["Konkurrencespil","Kortspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-10 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_uno.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/2223/uno"
    },
    {
        id: 7,
        title: "Flip 7",
        description: "Flip 7 er et sjovt og nervepirrende kortspil, hvor man trækker kort og forsøger at samle forskellige tal uden at trække det samme tal to gange.",
        minute: ["tredive"],
        uminutter: "20 min.",
        category: ["Konkurrencespil","Kortspil","Chancespil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "3-18 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_flip_7.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Svaer",
        bgg:"https://boardgamegeek.com/boardgame/420087/flip-7"
    }, {
        id: 8,
        title: "The mind",
        description: "The Mind er et anderledes og samarbejdsbaseret kortspil, hvor man uden at tale sammen skal lægge sine kort i den rigtige rækkefølge fra lavest til højest.",
        minute: ["tredive"],
        uminutter: "20 min.",
        category: ["Samarbejdespil","Kortspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-4 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_the_mind.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/244992/the-mind"
    }, 
    {
        id: 9,
        title: "Det dårlige selskab",
        description: "Det Dårlige Selskab er et humoristisk selskabsspil, hvor man skal færdiggøre sætninger med sjove, skæve og ofte upassende svar.",
        minute: ["femogfyrre"],
        uminutter: "45 min.",
        category: ["Konkurrencespil","Quizspil","Drukspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "3-16 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_det_daarlige_selskab.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: C8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/163040/det-darlige-selskab"
    },
    {
        id: 10,
        title: "Hitster",
        description: "Hitster er et sjovt musikspil, hvor man skal gætte, hvornår forskellige sange er udgivet, og placere dem i den rigtige rækkefølge på en tidslinje.",
        minute: ["tredive"],
        uminutter: "30 min.",
        category: ["Konkurrencespil","Quizspil","Brætspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-10 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_hitster.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D5",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/318243/hitster"
    },
    {
        id: 12,
        title: "Codenames",
        description: "Codenames er et sjovt holdspil, hvor man giver hints med ét ord for at få sit hold til at gætte de rigtige ord på spillepladen uden at ramme modstanderens agenter.",
        minute: ["femten"],
        uminutter: "15 min.",
        category: ["Brætspil","Samarbejdespil","Strategispil","Chancespil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-8 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_codenames.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D7",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/178900/codenames"
    },
    {
        id: 13,
        title: "Tegn & Gæt",
        description: "Tegn & Gæt er et sjovt selskabsspil, hvor man skal tegne forskellige ord og få sine holdkammerater til at gætte, hvad man forestiller.",
        minute: ["femogfyrre"],
        uminutter: "45 min.",
        category: ["Konkurrencespil","Brætspil","Samarbejdespil","Quizspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-12 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_tegn_og_gaet.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Svaer",
        bgg:"https://boardgamegeek.com/boardgame/15109/tegn-og-gaet"
    },
    {
        id: 14,
        title: "Catan",
        description: "Catan er et strategisk brætspil, hvor man samler ressourcer, bygger veje og byer og konkurrerer om at udvikle den bedste bosættelse.",
        minute: ["tres"],
        uminutter: "60 min.",
        category: ["Konkurrencespil","Brætspil","Strategispil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["tre", "fire"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "3-4 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_catan.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/13/catan"
    },
    {
        id: 15,
        title: "Skak",
        description: "Skak er et klassisk strategisk brætspil for to personer, hvor man med forskellige brikker forsøger at sætte modstanderens konge skakmat.",
        minute: ["tredive"],
        uminutter: "30 min.",
        category: ["Konkurrencespil","Brætspil","Strategispil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_skak.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Mellem",
        bgg:"https://boardgamegeek.com/boardgame/171/chess"
    },
    {
        id: 16,
        title: "Ludo",
        description: "Ludo er et populært brætspil for 2-6 spillere, som har målet at være de første spillerne med alle sine brikker inde i huset/mål. Spillet, som er kendt for sin grønne, gule, røde og blå farve, er udviklet til at spille i hold på 2 eller 3, som gør det muligt med strategi og taktiske valg, at komme først ind i hus og sikre sig sejreren. ",
        minute: ["tredive"],
        uminutter: "30 min.",
        category: ["Konkurrencespil","Brætspil"],
        rating: ["1","2","3","4"],
        urating: "6.5",
        player: ["to"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-6 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "billeder_spiloversigt/spil_skak.svg",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Reserveret",
        difficulty:"Svaer",
        bgg:"ingen vurdering"
    }


];