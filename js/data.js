// Nedenstående objektliste udgør løsningens "Grundmængde"
// Variablen "products" er global - dvs. tilgængelig for hele løsningen.

const products = [
    
    {
        id: 1,
        title: "Hint",
        description: "Spillet Hint, går ud på at fange det hint til et ord, som din holdkamarat forsøger at fortælle gennem nynne, mime, tale eller tegne.",
        minute: ["femogfyrre","tres"],
        uminutter: "45-60 min.", /*Dette er det visuelle og ikke det, der har en value*/
        tid: 15,
        category: ["Samarbejdespil","Quizspil"],
        rating: "6.5",
        urating: "6.6",
        player: ["fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-10 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Hint.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: C5",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/165628/hint",
        baggrundfarve: "#DCD1CB" 
    },
    {
        id: 2,
        title: "Matador",
        description: "Matador er et klassisk strategisk brætspil, hvor man køber grunde, bygger huse og hoteller og prøver at få de andre spillere til at gå fallit.",
        minute: ["tres"],
        uminutter: "60 min.",
        tid: ["10","20"],
        category: ["Konkurrencespil","Brætspil"],
        rating: "4.5",
        urating: "4.7",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-8 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Matador.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/327883/matador",
        baggrundfarve: "#DA9794" 
    }, 
    {
        id: 3,
        title: "Ludo",
        description: "Ludo er et populært brætspil for 2-6 spillere, som har målet at være de første spillerne med alle sine brikker inde i huset/mål.",
        minute: ["tredive"],
        uminutter: "30 min.",
        tid: 30,
        category: ["Konkurrencespil","Brætspil"],
        rating: "7",
        urating: "6.9",
        player: ["fire","fem","merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "4-6 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Ludo.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty:"Mellem",
        bgg:"ingen vurdering",
        baggrundfarve: "#A9A9A9" 
    },
    {
        id: 4,
        title: "Skyjo",
        description: "Skyjo er et sjovt konkurrencespil, som har til formål, at samle færrest mulige point. Kortenes værdier lægger mellem -2 til 12, og antallet af hver kort, afhænger af kortets værdi.",
        minute: ["femten","tredive","femogfyrre"],
        uminutter: "15-45 min.",
        tid: 30,
        category: ["Konkurrencespil","Kortspil"],
        rating: "6.5",
        urating: "6.6",
        player: ["to","tre","fire","fem","merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-8 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Skyjo.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/204135/skyjo",
        baggrundfarve: "#9EE1DE" 
    },
   {
        id: 5,
        title: "Flip 7",
        description: "Flip 7 er et sjovt og hurtigt kortspil, som går ud på at tage chancer for at få flest muligt point. Man kan enten gemme sine point eller tage chance og prøve at få endnu flere point og opnå et flip 7.",
        minute: ["tredive"],
        uminutter: "20 min.",
        tid: 20,
        category: ["Kortspil","Chancespil"],
        rating: "7",
        urating: "7.2",
        player: ["tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "3-18 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/Flip7.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledig",
        difficulty:"Nem",
        bgg:"https://boardgamegeek.com/boardgame/420087/flip-7",
        baggrundfarve: "#97DBDF" 
    },
    {
        id: 6,
        title: "The mind",
        description: "The Mind er et strategisk og samarbejdesspil, der går ud på, at man skal lægge kortene i en fælles bunke i en rækkefølge fra lavest til højest uden at kommunikere og uden at vide de andres kort.",
        minute: ["tyve"],
        uminutter: "20 min.",
        tid: 20,
        category: ["Samarbejdespil","Kortspil"],
        rating: "6.5",
        urating: "6.7",
        player: ["to","tre","fire", "fem", "merefem"], /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        spillere: "2-4 per.", /*KIG KOMMENTAR VED FØRSTE PRODUCT*/
        image: "Spilbilleder/TheMind.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledig",
        difficulty:"Mellem",
        bgg:"https://boardgamegeek.com/boardgame/244992/the-mind",
        baggrundfarve: "#BBBFC7" 
    },  
    {
        id: 7,
        title: "Backgammon",
        description: "Backgammon er et strategisk spil, hvor målet er at flytte alle sine 15 brikker rundt på spillepladen og så dem hjem først. Det er terningerne, der bestemmer spillerens træk, men med strategi kan man sikre sig sejeren.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Konkurrencespil","Strategispil"],
        rating: "6.5",
        urating: "6.6",
        player: ["to"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Backgammon.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A9",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/2397/backgammon",
        baggrundfarve: "#B6B2B2" 
    },
    {
        id: 8,
        title: "Hister",
        description: "HISTER er spillet der sætter gang i festen, og som tester din viden inden for over 100 års musik. Scan blot sangkortet, og lad musikken spille.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Brætspil","Quizspil"],
        rating: "7.5",
        urating: "7.5",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-10 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Hitster.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D5",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/318243/hitster",
        baggrundfarve: "#C0ADB5" 
    },
    {
        id: 9,
        title: "Skip-Bo",
        description: "Skip-bo er et sjovt kortspil, hvis mål er at blive den første til at tømme sin egen bunke med kort. Fælles har min fire bunker med kortene fra 1 til 12, og skal ved hjælp af sine egne kort, være den første til at tømme sin bunke og vinde spillet.",
        minute: ["tyve"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "20 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["Kortspil","Konkurrencespil"],
        rating: "5.5",
        urating: "5.7",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-6 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Skip-bo.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/1269/skip-bo",
        baggrundfarve: "#B1C7A6" 
    },
    {
        id: 10,
        title: "UNO",
        description: "UNO er et underholdende kortspil, som har til formål at komme af med alle sine kort før sine modstandere. Spillet indeholder flere specialkort, som gør det svære for modstanderne at vinde, men kan også gøre du selv mister sejeren.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Kortspil","Konkurrencespil"],
        rating: "5.5",
        urating: "5.5",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-10 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Uno.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/2223/uno",
        baggrundfarve: "#E57D83" 
    },
    {
        id: 11,
        title: "Catan",
        description: "Catan er et spændende brætspil, som leder op til konkurrence, handel og stategi i forhandlingen med de andre spillere. Spillerne skal planlægge øens ressourcer og byggerier og dermed blive den vindende spiller.",
        minute: ["tres","meretres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Brætspil","Strategispil"],
        rating: "7",
        urating: "7.1",
        player: ["tre","fire"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "3-4 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Catan.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/13/catan",
        baggrundfarve: "#E5A492" 
    },
    {
        id: 12,
        title: "Tegn og Gæt",
        description: "Tegn og Gæt er et sjovt konkurrencespil, hvor man skiftes til at tegne et ord og få holdkamaraterne til at gætte ordene. Gennem ja/nej spørgsmål skal holdet finde frem til ordene og først komme i mål for at sikre sig sejreren.",
        minute: ["tredive","femogfyrre","tres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30-60 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 45,
        category: ["Konkurrencespil","Samarbejdespil"],
        rating: "5.5",
        urating: "5.4",
        player: ["fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "4-12 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Tegnoggaet.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/15109/tegn-og-gaet",
        baggrundfarve: "#B8C1C3" 
    },
    {
        id: 13,
        title: "Alias",
        description: "Alias er et sjovt spil, hvor man i hold har til mål at forklare og gætte så mange ord som muligt. Ordene skal forklares med andre ord uden at man må bruge dele af selve det ord, som man skal gætte.",
        minute: ["tres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "60 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 60,
        category: ["Brætspil","Quizspil"],
        rating: "6",
        urating: "6",
        player: ["fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "4-12 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Alias.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/3818/alias",
        baggrundfarve: "#F57880" 
    },
    {
        id: 14,
        title: "Pandemic",
        description: "Pandemic er et statetisk samarbejdesspil, som går ud på, at man er del af en internationel epidemiologisk task force, og skal finde 4 dødbringende pandemier i skak, og samtidig søge efter en behandling, der virker og kan kurere pandemien.",
        minute: ["femogfyrre"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "45 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 45,
        category: ["Samarbejdespil","Strategispil"],
        rating: "7.5",
        urating: "7.5",
        player: ["to","tre","fire"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-4 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Pandemic.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: B8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/30549/pandemic",
        baggrundfarve: "#B5B6C3" 
    },
    {
        id: 15,
        title: "Yatzy",
        description: "Terningespillet Yatzy er et sjovt chancespil, som går ud på at få flest point. Der spilles oftes med fem terninger, men kan også spilles med seks terninger. ",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Konkurrencespil","Chancespil"],
        rating: "5.5",
        urating: "5.6",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-10 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Yatzy.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/2243/yahtzee",
        baggrundfarve: "#CCCCCD" 
    },
    {
        id: 16,
        title: "Blackjack",
        description: "Blackjack er et kendt og sjovt kortspil, som ligger op til konkurrence og ikke mindst også chancer. Det gælder om, at komme så tæt på 21 som muligt, men også uden at gå over.",
        minute: ["femten","tyve","tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "10-30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["Chancespil","Kortspil"],
        rating: "6",
        urating: "6",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-10 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Kortspil.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"ingen vurdering",
        baggrundfarve: "#E7E7E7" 
    },
    {
        id: 17,
        title: "500",
        description: "Kortspillet 500, er et klassisk, populært og underholdende kortspil, hvor det gælder om at samle kort i rækkefølge og samme kulør for at kunne danne stik. ",
        minute: ["tyve"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "20 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["kortspil","Konkurrencespil"],
        rating: "6.5",
        urating: "6.5",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Kortspil.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"ingen vurdering",
        baggrundfarve: "#E7E7E7" 
    },
    {
        id: 18,
        title: "Fisk",
        description: "Kortspillet Fisk, handler grunlæggende om, at man skal samle så mange stik som muligt. Man har vundet spillet, hvis man ved spillets afslutning har flest stik.",
        minute: ["femten","tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15-30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["Kortspil","Konkurrencespil"],
        rating: "4.5",
        urating: "4.5",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Kortspil.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"ingen vurdering",
        baggrundfarve: "#E7E7E7" 
    },
    {
        id: 19,
        title: "Røvhul",
        description: "Kortspillet Røvhul går kort fortalt ud på, at man skal slippe af med alle sine kort før de andre spillere. Den første spiller, der kommer af med sine kort bliver præsident, hvor spilleren, der sidst kommer af med sine kort er røvhul.",
        minute: ["femten","tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15-30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["Kortspil","Konkurrencespil"],
        rating: "7",
        urating: "7",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Kortspil.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"ingen vurdering",
        baggrundfarve: "#E7E7E7" 
    },
    {
        id: 20,
        title: "Cheers",
        description: "Spillet “Cheers” er et sjovt selskabsspil med forskellige lege og udfordringer samlet i et spil. Spillet kan både spilles som et almindeligt selskabsspil eller som et drukspil sammen med dine venner med straftårer.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Drukspil"],
        rating: "5",
        urating: "5",
        player: ["tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "3-6 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Cheers.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E2",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"ingen vurdering",
        baggrundfarve: "#A7D7DB" 
    },
    {
        id: 21,
        title: "Skak",
        description: "Skak er et strategisk brætspil for to, som går ud på at sætte modstanderens konge i skakmat og vinde spillet. Det gælder om, at man skal tænke flere træk frem og beskytte sin egen konge for ikke at tabe spillet.",
        minute: ["tredive","femogfyrre","tres","meretres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30+ min.", /*Dette er til det visuelle på UI-cards*/
        tid: 45,
        category: ["Brætspil","Strategispil"],
        rating: "4.5",
        urating: "4.5",
        player: ["to"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Skak.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/171/chess",
        baggrundfarve: "#BEB7A6" 
    },
    {
        id: 22,
        title: "Ypu Laugh You Drink",
        description: "Spillet “You Laugh You Drink”, går ud på, at man skal gøre det, der står på kortet, men også holde masken. Spillet kan ende i en del sjov, men også lidt ukoncentreret spillere:)",
        minute: ["femten"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 15,
        category: ["Drukspil"],
        rating: "5",
        urating: "5.2",
        player: ["tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "3-10 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Youlaughyoudrink.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: E1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/364762/you-laugh-you-drink",
        baggrundfarve: "#B7B8AC" 
    },
    {
        id: 23,
        title: "Bezzerwizzer",
        description: "Bezzerwizzer er et quizspil, hvor det går ud på at udfordre i 20 forskellige kategorier. Spillet handler om, at man skal være god til paratviden samt strategi, for at kunne udfordre dine modstandere og vende spillet til din fordel.",
        minute: ["femogfyrre"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "45 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 45,
        category: ["Brætspil","Quizspil"],
        rating: "6.5",
        urating: "6.7",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-6+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Bezzerwizzer.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A9",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/32441/bezzerwizzer",
        baggrundfarve: "#A7B3CC" 
    },
    {
        id: 24,
        title: "Tipsy",
        description: "Spillet “Tipsy” er et festligt selskabsspil, som indeholder klassiske og nye drukspil, som skaber grin, overraskelser og masser af interaktioner mellem venner.",
        minute: ["femten","tyve","tredive","femogfyrre","tres","meretres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15+ min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Drukspil"],
        rating: "5",
        urating: "5",
        player: ["fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-6+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Tipsy.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"ingen vurdering",
        baggrundfarve: "#C0ADB5" 
    },
    {
        id: 25,
        title: "Meyer",
        description: "Spillet “Meyer” er et sjovt og underholdende terningespil, som går ud på, at man skal slå højere kombinationer af to terninger end den forrige spiller, hvor man enten kan være ærlig eller taktisk og snyde sig frem til sejerne.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Konkurrencespil","Chancespil"],
        rating: "7",
        urating: "7",
        player: ["to","tre","fire","fem","tres","meretres"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2+ per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Meyer.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: Småspilshylden",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"ingen vurdering",
        baggrundfarve: "#CCCCCD" 
    },
    {
        id: 26,
        title: "Poker",
        description: "Poker er et velkendt og strategisk spil, hvor målet er at vinde puljen med spillernes indsatser. Spillerne skal satse og bluffe i spillets runder indtil de andre spillere har foldet, eller kortene vises, og man ender med at være den vindende spiller.",
        minute: ["tres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "60 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 60,
        category: ["Chancespil","Strategispil"],
        rating: "6.5",
        urating: "6.7",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-20 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Poker.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A1",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/1115/poker",
        baggrundfarve: "#B8C1C3" 
    },
    {
        id: 27,
        title: "Partners Duo",
        description: "Partners Duo er en udgave af det velkendte Partners spil, som egner sig til to spillere. Målet er som i det originale Partners spil, at få alle sine brikker fra startområdet rundt på banen og til sidst i mål. ",
        minute: ["femten","tyve","femogfyrre"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15-45 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Brætspil","Konkurrencespil"],
        rating: "6.5",
        urating: "6.6",
        player: ["to"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/PartnersDuo.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D3",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/356559/partners-duo",
        baggrundfarve: "#A7B3CC" 
    },
    {
        id: 28,
        title: "Partners+",
        description: "Partners Plus er en udgave af det velkendte Partners spil, og som egner sig til 6 spillere. Spillet leder op til strategi, hvor man i samarbejde med en anden spillere om få ens brikker rundt på pladen og til sidst i huset. ",
        minute: ["femogfyrre","tres"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "45-60 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 60,
        category: ["Brætspil","Samarbejdespil"],
        rating: "6",
        urating: "6.1",
        player: ["seks"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "6 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Partnersplus.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D5",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Svaer",
        bgg:"https://boardgamegeek.com/boardgame/246822/partners-plus",
        baggrundfarve: "#A7B3CC" 
    },
    {
        id: 29,
        title: "Twister",
        description: "Twister er et sjovt spil, hvor det gælder om at bruge sin smidighed til at sikre sig sejreren. Perfekt til en sjov eftermiddag med vennerne, hvor man kommer tæt på hinanden og får grinet en masse af de sjove positioner.",
        minute: ["femten"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "10 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 15,
        category: ["Konkurrencespil"],
        rating: "5",
        urating: "5",
        player: ["to","tre","fire"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-4 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Twister.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: C8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/5894/twister",
        baggrundfarve: "#CCCCCD" 
    },
    {
        id: 30,
        title: "Codenames",
        description: "Spillet Codenames går ud på, at man i hold skal matche de udlagte kort med associationer fra holdets spilleder. Men pas på, spillet lægger også op til at man med et forkert gæt kan tabe hele spillet!",
        minute: ["femten"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "15 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 15,
        category: ["Samarbejdespil","Quizspil"],
        rating: "7.5",
        urating: "7.5",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-8 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Codenames.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: D7",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/178900/codenames",
        baggrundfarve: "#A7D7DB" 
    },
    {
        id: 31,
        title: "Det Dårlige Selskab",
        description: "Det Dårlige Selskab er et humoristisk og upolitisk selskabsspil, hvor skæve svar og vilde kombinationer skaber masser af grin og hygge. Målet med spillet er at finde det sjoveste svar og samle på flest muligt point.",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Konkurrencespil","Drukspil"],
        rating: "6",
        urating: "6.2",
        player: ["tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "3-16 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/DetDårligeselskab.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: C8",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Nem",
        bgg:"https://boardgamegeek.com/boardgame/163040/det-darlige-selskab",
        baggrundfarve: "#F3B788" 
    },
    {
        id: 32,
        title: "Sequence",
        description: "Sequence har til formål, at danne rækker af fem jetoner på spillepladen. Her bruger man sine kort taktisk, hvor man blokerer for modstanderne, og samtidig samarbejder med ens hold for at vinde spillet.",
        minute: ["tyve","tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "10-30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 20,
        category: ["Brætspil","Konkurrencespil"],
        rating: "6",
        urating: "6.2",
        player: ["to","tre","fire","fem","merefem"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "2-12 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Sequence.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A9",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Ledigt",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/2375/sequence",
        baggrundfarve: "#B1C7A6" 
    },
    {
        id: 33,
        title: "Partners",
        description: "Partners er et sjovt, spændende og strategisk brætspil, som leder op til samarbejde for sammen at sikre sig sejreren. Med 4 kort i hver runde, gælder det om at bevæge sig rundt på pladen og få sine brikker ind i hus. ",
        minute: ["tredive"], /*Dette er de rigtige antal minutter og er det som har value og bruges til filtrering*/
        uminutter: "30 min.", /*Dette er til det visuelle på UI-cards*/
        tid: 30,
        category: ["Brætspil","Samarbejdespil"],
        rating: "6",
        urating: "6",
        player: ["fire"], /*Dett er DE RIGTIGE tal, som er den value, der bruges i java-script og html*/
        spillere: "4 per.", /*Dette er IKKE det rigtige antal af spillere, men bruges til der visuelle*/
        image: "Spilbilleder/Partners.png",
        qrkode: "andrebilleder/qrkode.png",
        placering:"Placering: A6",
        regler:"Scan denne QR-kode for at se spillets regler.",
        ledighed: "Optaget",
        difficulty: "Mellem",
        bgg:"https://boardgamegeek.com/boardgame/15110/partners",
        baggrundfarve: "#A7B3CC" 
    }


];