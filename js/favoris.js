document.addEventListener("DOMContentLoaded", () => {

    loadFavorites();

    updateFavoriteCount();

});


/* ==========================
   LOCAL STORAGE
========================== */

function getFavorites(){

    return JSON.parse(localStorage.getItem("favorites")) || [];

}


function saveFavorites(favorites){

    localStorage.setItem("favorites", JSON.stringify(favorites));

}


/* ==========================
   AJOUT / SUPPRESSION
========================== */

function toggleFavorite(id,event){

    if(event){

        event.stopPropagation();

    }

    let favorites = getFavorites();

    const index = favorites.indexOf(id);

    if(index === -1){

        favorites.push(id);

    }else{

        favorites.splice(index,1);

    }

    saveFavorites(favorites);

    updateFavoriteCount();

    document.querySelectorAll(".favorite-btn").forEach(btn=>{

        const onclick = btn.getAttribute("onclick") || "";

        if(onclick.includes(id)){

            btn.classList.toggle("active");

        }

    });

    loadFavorites();

}


/* ==========================
   COMPTEUR
========================== */

function updateFavoriteCount(){

    const count = document.querySelector(".favorite-count");

    if(count){

        count.textContent = getFavorites().length;

    }

}


/* ==========================
   AFFICHAGE
========================== */

function loadFavorites(){

    const container = document.getElementById("favoritesContainer");

    if(!container) return;

    container.innerHTML = "";

    const favorites = getFavorites();

    if(favorites.length === 0){

        container.innerHTML = `

        <div class="empty-state">

            <i class="fas fa-heart-broken"></i>

            <h2>Aucun favori</h2>

            <p>Ajoutez des produits à vos favoris depuis le catalogue.</p>

            <a href="catalogue.html" class="btn-primary">

                Voir le catalogue

            </a>

        </div>

        `;

        return;

    }

    favorites.forEach(id=>{

        const product = products.find(p=>p.id===id);

        if(!product) return;

        const card = document.createElement("div");

        card.className="product-card";

        card.innerHTML=`

        <div class="img-box">

            <img src="${product.image}" alt="${product.name}">

        </div>

        <div class="info">

            <h3>${product.name}</h3>

            <span class="cat">${product.category}</span>

            <p>Délai : ${product.delivery}</p>

            <div class="product-actions">

                <button class="btn-primary"

                    onclick="addToDevis('${product.id}')">

                    <i class="fas fa-shopping-cart"></i>

                    Ajouter au panier

                </button>

                <button class="btn-danger"

                    onclick="toggleFavorite('${product.id}')">

                    <i class="fas fa-trash"></i>

                    Retirer

                </button>

            </div>

        </div>

        `;

        container.appendChild(card);

    });

}

function isFavorite(id){

    let favorites = getFavorites();

    return favorites.includes(id);

}