document.addEventListener("DOMContentLoaded", () => {

    console.log("NANAH SITE JS OK");


    /* ================= MENU MOBILE ================= */

    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".nav-menu");
    const overlay = document.querySelector(".overlay");


    /* ================= FERMER LE MENU ================= */

    const closeMenu = () => {

        menu?.classList.remove("active");

        toggle?.classList.remove("active");

        overlay?.classList.remove("active");

        document.body.style.overflow = "auto";

        toggle?.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle?.setAttribute(
            "aria-label",
            "Ouvrir le menu"
        );

    };


    /* ================= OUVRIR / FERMER ================= */

    if (toggle && menu) {

        toggle.addEventListener("click", () => {

            const isOpen =
                menu.classList.toggle("active");


            /* Animation hamburger */

            toggle.classList.toggle(
                "active",
                isOpen
            );


            /* Overlay */

            overlay?.classList.toggle(
                "active",
                isOpen
            );


            /* Bloquer le scroll */

            document.body.style.overflow =
                isOpen
                    ? "hidden"
                    : "auto";


            /* Accessibilité */

            toggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );


            toggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Fermer le menu"
                    : "Ouvrir le menu"
            );

        });

    }


    /* ================= OVERLAY ================= */

    overlay?.addEventListener(
        "click",
        closeMenu
    );


    /* ================= LIENS DU MENU ================= */

    document
        .querySelectorAll(".nav-menu a")
        .forEach(link => {

            link.addEventListener(
                "click",
                closeMenu
            );

        });


    /* ================= RETOUR DESKTOP ================= */

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 900) {

                closeMenu();

            }

        }
    );

});





let selectedCategory = "all";



/* ================= INIT ================= */


document.addEventListener("DOMContentLoaded", () => {

    if(typeof products !== "undefined"){

        displayProducts(products);

    }

    initFilters();

});





/* ================= FILTER SYSTEM ================= */


function initFilters(){


const searchInput = document.getElementById("searchInput");


if(searchInput){

    searchInput.addEventListener(
        "input",
        applyFilters
    );

}



document.querySelectorAll(".chip")
.forEach(btn => {


    btn.addEventListener("click", () => {


        document.querySelectorAll(".chip")
        .forEach(b =>
            b.classList.remove("active")
        );


        btn.classList.add("active");


        selectedCategory =
        btn.dataset.cat;


        applyFilters();


    });


});


}





/* ================= APPLY FILTERS ================= */


function applyFilters(){


const search =
document.getElementById("searchInput")
.value
.toLowerCase();



const filtered = products.filter(p => {


const matchName =
p.name
.toLowerCase()
.includes(search);



const matchCat =
selectedCategory === "all"
||
p.category.trim().toLowerCase()
===
selectedCategory.trim().toLowerCase();



return matchName && matchCat;


});



renderProducts(filtered);



}

const productCount = document.getElementById("productCount");

if(productCount){

    productCount.textContent =
    `${filteredProducts.length} produit(s) trouvé(s)`;

}



/* ================= RENDER PRODUCTS ================= */


function displayProducts(list){

    renderProducts(list);

}


/* ================= RENDER PRODUCTS ================= */

function renderProducts(list) {

    const container =
        document.getElementById("productsContainer");


    if (!container) return;


    container.innerHTML = "";


    list.forEach(p => {

        const card =
            document.createElement("article");


        card.className = "product-card";


        card.innerHTML = `

        <div class="product-image">

        <button
            type="button"
            class="favorite-btn ${isFavorite(p.id) ? "active" : ""}"
            onclick="toggleFavorite('${p.id}', event)"
            aria-label="Ajouter aux favoris"
        >
            <i class="fas fa-heart"></i>
        </button>

        <img
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
        >

        </div>


        <div class="product-info">

        <span class="product-badge">
            Personnalisable
        </span>


        <h3 class="product-name">
            ${p.name}
        </h3>


        <p class="product-category">
            ${p.category || "Objet publicitaire"}
        </p>


        <div class="product-footer">

            <span class="product-price">
                Sur devis
            </span>


            <button
                type="button"
                class="add-to-devis"
                data-product-id="${p.id}"
                onclick="addToDevis('${p.id}')"
            >
                <i class="fas fa-plus"></i>
                Ajouter au devis
            </button>

        </div>

        </div>

      `;


        /* ================= IMAGE LIGHTBOX ================= */

        const image =
            card.querySelector(".product-image img");


        if (image) {

            image.addEventListener(
                "click",
                () => {

                    openLightbox(p.image);

                }
            );

        }


        /* ================= AJOUT AU DEVIS ================= */

        const devisButton =
            card.querySelector(".add-to-devis");


        if (devisButton) {

            devisButton.addEventListener(
                "click",
                () => {

                    if (
                        typeof addToDevis === "function"
                    ) {

                        addToDevis(p.id);

                    }

                }
            );

        }


        /* ================= AJOUT DE LA CARTE ================= */

        container.appendChild(card);

    });


    animateProducts();

}

/* ================= LIGHTBOX ================= */


function openLightbox(src){


const box =
document.getElementById("lightbox");

const img =
document.getElementById("lightbox-img");



if(box && img){

box.style.display = "flex";

img.src = src;

}


}



function closeLightbox(){


const box =
document.getElementById("lightbox");


if(box){

box.style.display = "none";

}


}


/* ==========================
   BARRE DE PROGRESSION
========================== */


window.addEventListener("scroll", () => {


const progress =
document.querySelector(".scroll-progress");


if(!progress) return;



const scrollTop =
window.scrollY;



const docHeight =
document.documentElement.scrollHeight
-
window.innerHeight;



const percent =
docHeight > 0
?
(scrollTop / docHeight) * 100
:
0;



progress.style.width =
percent + "%";



});


/* ==========================
   BACK TO TOP
========================== */


const btnTop =
document.querySelector(".back-to-top");



if(btnTop){


window.addEventListener("scroll",()=>{


if(window.scrollY > 400){

btnTop.classList.add("show");

}

else{

btnTop.classList.remove("show");

}


});



btnTop.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}


/* ==========================
   ANIMATION PRODUITS
========================== */


function animateProducts(){


const cards =
document.querySelectorAll(".product-card");



cards.forEach((card,index)=>{


card.style.opacity="0";

card.style.transform=
"translateY(20px)";

card.style.transition=
"all .4s ease";



setTimeout(()=>{


card.style.opacity="1";

card.style.transform=
"translateY(0)";



},index*60);



});


}



/* ==========================
   GESTION MOBILE
========================== */

const isMobile = window.innerWidth <= 768;

if (isMobile) {

    window.onscroll = null;

    document.body.classList.add("reduce-animations");

}


/* =========================================================
   FAQ — ACCORDÉON
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) return;


    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");

        if (!question) return;


        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");


            /* Fermer toutes les autres questions */

            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherQuestion =
                    otherItem.querySelector(".faq-question");

                if (otherQuestion) {
                    otherQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });


            /* Ouvrir la question sélectionnée */

            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });

});