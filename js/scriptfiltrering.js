function filtrerProdukter() {
    let filteredProducts = [...products];

    //-------Søgefelt------//
    const searchText = document.getElementById("search-input").value.toLowerCase().trim();
    if (searchText) {
        filteredProducts = filteredProducts.filter(product =>
            product.ledighed.toLowerCase().includes(searchText) ||
            product.title.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText) ||
            product.placering.toLowerCase().includes(searchText) ||
            product.difficulty.toLowerCase().includes(searchText) ||
            product.category.some(c => c.toLowerCase().includes(searchText))
        );
    }





    //-------Filtreringspanel------//
    const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const difficulties = Array.from(document.querySelectorAll('input[name="difficulty"]:checked')).map(cb => cb.value);
    const players = Array.from(document.querySelectorAll('input[name="player"]:checked')).map(cb => cb.value);
    const minutes = Array.from(document.querySelectorAll('input[name="minute"]:checked')).map(cb => cb.value);
    const rating = Array.from(document.querySelectorAll('input[name="rating"]:checked')).map(cb => cb.value);
    const minMinute = parseFloat(document.getElementById('min-minute').value);
    const maxMinute = parseFloat(document.getElementById('max-minute').value);
    
    



    if (difficulties.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            difficulties.includes(product.difficulty)
        );
    }


    if (rating.length > 0) {
        // Spillet vises, hvis BLOT ÉN af dets minute-værdier matcher et valgt felt
        filteredProducts = filteredProducts.filter(product =>
            product.rating.some(p => rating.includes(p))
        );
    }


    if (minutes.length > 0) {
        // Spillet vises, hvis BLOT ÉN af dets minute-værdier matcher et valgt felt
        filteredProducts = filteredProducts.filter(product =>
            product.minute.some(p => minutes.includes(p))
        );
    }



    // Inden for en gruppe = ELLER, mellem grupper = OG
   if (categories.length > 0) {
        // Spillet vises, hvis BLOT ÉN af dets category-værdier matcher et valgt felt
        filteredProducts = filteredProducts.filter(product =>
            product.category.some(c => categories.includes(c))
        );
    }

    

    if (players.length > 0) {
        // Spillet vises, hvis BLOT ÉN af dets player-værdier matcher et valgt felt
        filteredProducts = filteredProducts.filter(product =>
            product.player.some(p => players.includes(p))
        );
    }

    if (!isNaN(minMinute)) {
        filteredProducts = filteredProducts.filter(product => product.minute >= minMinute);
    }
    if (!isNaN(maxMinute)) {
        filteredProducts = filteredProducts.filter(product => product.minute <= maxMinute);
    }


    //-------Sortering------//
    const sorterEfter = document.getElementById("predefined-search").value;
    if (sorterEfter === "populaere") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    if (sorterEfter === "minute-stigende") {
        filteredProducts.sort((a, b) => a.minute - b.minute);
    }
    if (sorterEfter === "minute-faldende") {
        filteredProducts.sort((a, b) => b.minute - a.minute);
    }

    displayProducts(filteredProducts);
}

//-------Eventlisteners------//
document.getElementById("search-input").addEventListener("input", filtrerProdukter);
document.getElementById("predefined-search").addEventListener("change", filtrerProdukter);
document.getElementById('apply-filters').addEventListener('click', function () {
    filtrerProdukter();
    closeFilterPanel();
});

function nulstilknap() {
    document.getElementById("filter-content").reset();
};


