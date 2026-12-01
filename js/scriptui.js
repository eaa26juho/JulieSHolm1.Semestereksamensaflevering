// -------------- Javascript til håndtering af filtreringspanel -----------------
// -------------- og visning af produkt-kort og dialogboks.     -----------------
// DOM elementer
const filterPanel = document.getElementById("filter-panel");
const overlay = document.getElementById("overlay");
const filterToggle = document.getElementById("filter-toggle");
const closeFilter = document.getElementById("close-filter");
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
        const ratingStars =
            "★".repeat(product.rating) + "☆".repeat(10 - product.rating);
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-difficulty">${product.difficulty}</p>

                <div class="stjernediv">
                    <article>
                        <img src="andrebilleder/Star.svg" alt="stjerne">
                    </article>

                    <article>
                        <p class="product-urating">${product.urating}</p>
                    </article>
                </div>

                <br>
                <p class="product-ledighed">${product.ledighed}</p>
                <br>

                <p class="product-placering">${product.placering}</p>


                <article class="sectiontag">    
                    <article class="game-tag">
                        <aside>
                        <p class="product-uminutter tag">${product.uminutter}</p>
                        </aside>
                        
                        <aside>
                        <p class="product-spillere tag">${product.spillere}</p>
                        </aside>
                    </article>
                    
                    <article>
                        <p class="product-category tag">${product.category}</p>
                    </article>
                </article>

                <br>

                <p class="product-description">${product.description}</p>

                <br>

                <button class="product-bgg" onclick="window.open('${product.bgg}', '_blank')">BGG</button>

                <button class="product-button" onclick="showProductDialog(${product.id})">Læs mere</button>

            </div>  
        `;
        productsContainer.appendChild(productCard);
    });
}



const dialog = document.getElementById("product-dialog");







// Åbner dialogen og udfylder felterne med det valgte produkt
function showProductDialog(productId) {
    const product = products.find((p) => p.id === productId);
    document.getElementById("dialog-ledighed").textContent =
        product.ledighed;
    document.getElementById("dialog-image").src = product.image;
    document.getElementById("dialog-title").textContent = product.title;
    document.getElementById("dialog-description").textContent = product.description;
    document.getElementById("dialog-urating").textContent = product.urating;
    document.getElementById("dialog-placering").textContent = product.placering;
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





// Event listeners til håndtering af brugergrænseflade
filterToggle.addEventListener("click", toggleFilterPanel);
closeFilter.addEventListener("click", closeFilterPanel);
overlay.addEventListener("click", closeFilterPanel);
// Luk-knappen i dialogboksen
document
    .getElementById("dialog-close")
    .addEventListener("click", () => dialog.close());
// Luk filter panel
function closeFilterPanel() {
    filterPanel.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
}
// Åbn/luk filter panel
function toggleFilterPanel() {
    filterPanel.classList.toggle("active");
    overlay.classList.toggle("active");
    if (filterPanel.classList.contains("active")) {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "auto";
    }
}
// Luk med filter panel med Escape tast
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && filterPanel.classList.contains("active")) {
        closeFilterPanel();
    }
});
// Initial visning
window.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
});
