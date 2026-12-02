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
    // const minTid = parseFloat(document.getElementById('min-Tid').value);
    // const maxTid = parseFloat(document.getElementById('max-Tid').value);
    
    if (rating.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            rating.includes(product.rating)
        );
    }



    if (difficulties.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            difficulties.includes(product.difficulty)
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

    // if (!isNaN(minTid)) {
    //     filteredProducts = filteredProducts.filter(product => product.tid >= minTid);
    // }
    // if (!isNaN(maxTid)) {
    //     filteredProducts = filteredProducts.filter(product => product.tid <= maxTid);
    // }


    //-------Sortering------//
    const sorterEfter = document.getElementById("predefined-search").value;
    if (sorterEfter === "populaere") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    if (sorterEfter === "tid-stigende") {
        filteredProducts.sort((a, b) => a.tid - b.tid);
    }
    if (sorterEfter === "tid-faldende") {
        filteredProducts.sort((a, b) => b.tid - a.tid);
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


