


function hideUnhide(id) {
    const p1 = document.getElementById(id);
    const overlay = document.querySelector(".burgeroverlay");

    if (getComputedStyle(overlay).visibility === "hidden") {
        overlay.style.visibility = "visible";
        overlay.style.opacity = "1";
        p1.style.display = "flex";
    } else {
        overlay.style.opacity = "0";
        overlay.style.visibility = "hidden";
        p1.style.display = "none";
    }
}



// Tilbage knap for at lukke overlayet
document.getElementById("tilbage").addEventListener("click", () => {
    document.getElementById("paragraph1").style.display = "none";
});










const products = [
    
    {
        id: 1,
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
        id: 2,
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
        id: 3,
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
    },
];









// -------------- Javascript til håndtering af filtreringspanel -----------------
// -------------- og visning af produkt-kort og dialogboks.     -----------------
// DOM elementer
const overlay = document.getElementById("overlay");
const productsContainer = document.getElementById("products-container");
function displayProducts(productsToDisplay) {
    productsContainer.innerHTML = "";
    if (productsToDisplay.length === 0) {
        productsContainer.innerHTML =
            '<p class="no-products">Ingen produkter fundet. Prøv at justere dine filtre.</p>';
        return;
    }






    // Dette handler om produkterne, som vises samlet - har ikke samme udseende som når man har trykket på et spil
    productsToDisplay.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        
        productCard.innerHTML = `
            <div style="background-color: ${product.baggrundfarve};">

                <img src="${product.image}" alt="${product.title}" class="product-image">

                <div class="product-info">
                    
                    <p class="product-ledighed">${product.ledighed}</p>
                
                    <h3 class="product-title">${product.title}</h3>
                    
                    

                    <article class="sectiontag">    
                        <article>
                            <p class="product-category tag">${product.category}</p>
                        </article>
                    
                        <article class="game-tag">
                            <aside>
                            <p class="product-uminutter tag">${product.uminutter}</p>
                            </aside>
                        
                            <aside>
                            <p class="product-spillere tag">${product.spillere}</p>
                            </aside>
                        </article>
                    </article>

            
                    <button class="product-bgg" onclick="window.open('${product.bgg}', '_blank')">BGG</button>

                    <button class="product-button" onclick="showProductDialog(${product.id})">Læs mere</button>

                    <br>

                </div>  
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
}



const dialog = document.getElementById("product-dialog");







// Åbner dialogen og udfylder felterne med det valgte produkt
function showProductDialog(productId) {
    const product = products.find((p) => p.id === productId);
    document.getElementById("dialog-baggrundfarve").style.backgroundColor = product.baggrundfarve;
    document.getElementById("dialog-ledighed").textContent = product.ledighed;
    document.getElementById("dialog-difficulty").textContent = product.difficulty;
    document.getElementById("dialog-image").src = product.image;
    document.getElementById("dialog-title").textContent = product.title;
    document.getElementById("dialog-placering").textContent = product.placering;
    document.getElementById("dialog-description").textContent = product.description;
    document.getElementById("dialog-difficulty").textContent = product.difficulty;
    const ratingStars =
        "★".repeat(product.rating) + "☆".repeat(10 - product.rating);
    document.getElementById("dialog-rating").textContent = ratingStars;
    dialog.showModal(); // åbner som modal med baggrundsdæmpning
    document.getElementById("dialog-regler").textContent = product.regler;
    document.getElementById("dialog-qrkode").src = product.qrkode;


    document.getElementById("dialog-category").textContent = product.category;
    document.getElementById("dialog-uminutter").textContent = product.uminutter;
    document.getElementById("dialog-spillere").textContent = product.spillere;

}






// Luk-knappen i dialogboksen
document
    .getElementById("dialog-close")
    .addEventListener("click", () => dialog.close());
// Initial visning
window.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
});















