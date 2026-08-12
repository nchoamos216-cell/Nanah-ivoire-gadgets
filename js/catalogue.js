
/* =========================================================
   NANAH IVOIRE GADGETS
   CATALOGUE.JS — VERSION PROPRE ET STABLE
   ========================================================= */


/* =========================================================
   INITIALISATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const container =
        document.getElementById("productsContainer");

    if (!container) return;


    /* Affichage initial */
    displayProducts(products);


    /* =========================
       RECHERCHE
       ========================= */

    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterProducts
        );

    }


    /* =========================
       FILTRE CLASSIQUE
       ========================= */

    const categoryFilter =
        document.getElementById("categoryFilter");

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            filterProducts
        );

    }


    /* =========================
       FILTRES CHIPS
       ========================= */

    const chips =
        document.querySelectorAll(".chip");

    chips.forEach(chip => {

        chip.addEventListener("click", () => {

            chips.forEach(item => {
                item.classList.remove("active");
            });

            chip.classList.add("active");

            filterProducts();

        });

    });


    /* =========================
       LIGHTBOX
       ========================= */

    initCatalogueLightbox();

});


/* =========================================================
   FILTRAGE
   ========================================================= */

function filterProducts() {

    const searchInput =
        document.getElementById("searchInput");


    const categoryFilter =
        document.getElementById("categoryFilter");


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    /* Récupération du filtre actif */

    const activeChip =
        document.querySelector(".chip.active");


    let category = "all";


    if (activeChip) {

        category =
            activeChip.dataset.cat || "all";

    }
    else if (categoryFilter) {

        category =
            categoryFilter.value || "all";

    }


    const filtered =
        products.filter(product => {

            const name =
                String(product.name || "")
                    .toLowerCase();


            const productCategory =
                String(product.category || "");


            const matchName =
                name.includes(search);


            const matchCategory =
                category === "all" ||
                productCategory === category;


            return matchName && matchCategory;

        });


    displayProducts(filtered);

}


/* =========================================================
   AFFICHAGE DES PRODUITS
   ========================================================= */

function displayProducts(list) {

    const container =
        document.getElementById(
            "productsContainer"
        );


    if (!container) return;


    container.innerHTML = "";


    /* =========================
       COMPTEUR
       ========================= */

    const productCount =
        document.getElementById(
            "productCount"
        );


    if (productCount) {

        productCount.textContent =
            `${list.length} produit${list.length > 1 ? "s" : ""}`;

    }


    /* =========================
       AUCUN PRODUIT
       ========================= */

    if (!list || list.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-box-open"></i>

                <h3>Aucun produit trouvé</h3>

                <p>
                    Aucun produit ne correspond
                    à votre recherche.
                </p>

            </div>

        `;

        return;

    }


    /* =========================
       CARTES PRODUITS
       ========================= */

    list.forEach(product => {

        const card =
            document.createElement("div");


        card.className =
            "product-card";


        const image =
            product.image ||
            "assets/logo/logo.png";


        const name =
            escapeHtml(product.name);


        const category =
            escapeHtml(product.category);


        const productId =
            escapeLightboxValue(
                product.id
            );


        card.innerHTML = `

            <!-- =========================
                 IMAGE PRODUIT
                 ========================= -->

            <div
                class="product-image catalogue-image-clickable"
                data-image="${escapeHtml(image)}"
                role="button"
                tabindex="0"
                aria-label="Voir ${name} en grand"
            >

                <img
                    src="${escapeHtml(image)}"
                    alt="${name}"
                    loading="lazy"
                    onerror="this.src='assets/logo/logo.png'"
                >

                <span class="image-zoom-icon">
                    <i class="fas fa-search-plus"></i>
                </span>

            </div>


            <!-- =========================
                 BADGE
                 ========================= -->

            <span class="badge-perso">
                Personnalisable
            </span>


            <!-- =========================
                 FAVORI
                 ========================= -->

            <span
                class="favorite"
                onclick="
                    event.stopPropagation();

                    if (typeof toggleFavorite === 'function') {
                        toggleFavorite('${productId}', event);
                    }
                "
            >
                ♡
            </span>


            <!-- =========================
                 INFORMATIONS
                 ========================= -->

            <div class="product-info">

                <h3>
                    ${name}
                </h3>


                <span class="cat">
                    📂 ${category}
                </span>


                <div class="product-price">
                    Sur devis
                </div>


                <a
                    href="devis.html?product=${encodeURIComponent(product.name)}"
                    class="btn-devis"
                >
                    Demander un devis
                </a>

            </div>

        `;


        /* =========================
           CLIC IMAGE
           ========================= */

        const imageBox =
            card.querySelector(
                ".catalogue-image-clickable"
            );


        if (imageBox) {

            imageBox.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    const imageSrc =
                        imageBox.dataset.image;


                    if (imageSrc) {

                        openCatalogueLightbox(
                            imageSrc
                        );

                    }

                }
            );


            /* =========================
               CLAVIER
               ========================= */

            imageBox.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        const imageSrc =
                            imageBox.dataset.image;


                        if (imageSrc) {

                            openCatalogueLightbox(
                                imageSrc
                            );

                        }

                    }

                }
            );

        }


        container.appendChild(card);

    });

}


/* =========================================================
   INITIALISATION LIGHTBOX
   ========================================================= */

function initCatalogueLightbox() {

    const lightbox =
        document.getElementById(
            "catalogueLightbox"
        );


    const lightboxImg =
        document.getElementById(
            "catalogueLightboxImg"
        );


    const closeButton =
        document.querySelector(
            ".catalogue-lightbox-close"
        );


    if (!lightbox || !lightboxImg) {

        console.warn(
            "Lightbox catalogue introuvable."
        );

        return;

    }


    /* =========================
       FERMETURE BOUTON
       ========================= */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();

                closeCatalogueLightbox();

            }
        );

    }


    /* =========================
       FERMETURE ARRIÈRE-PLAN
       ========================= */

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target === lightbox
            ) {

                closeCatalogueLightbox();

            }

        }
    );

}


/* =========================================================
   OUVRIR LIGHTBOX
   ========================================================= */

function openCatalogueLightbox(image) {

    const lightbox =
        document.getElementById(
            "catalogueLightbox"
        );


    const lightboxImg =
        document.getElementById(
            "catalogueLightboxImg"
        );


    if (!lightbox || !lightboxImg) {

        console.warn(
            "Lightbox catalogue introuvable."
        );

        return;

    }


    lightboxImg.src = image;


    lightbox.classList.add(
        "active"
    );


    /* Compatibilité avec certains anciens CSS */

    lightbox.style.display =
        "flex";


    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   FERMER LIGHTBOX
   ========================================================= */

function closeCatalogueLightbox() {

    const lightbox =
        document.getElementById(
            "catalogueLightbox"
        );


    const lightboxImg =
        document.getElementById(
            "catalogueLightboxImg"
        );


    if (!lightbox) return;


    lightbox.classList.remove(
        "active"
    );


    lightbox.style.display =
        "none";


    if (lightboxImg) {

        lightboxImg.src = "";

    }


    document.body.style.overflow =
        "";

}


/* =========================================================
   ÉCHAP
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeCatalogueLightbox();

        }

    }
);


/* =========================================================
   SÉCURISATION HTML
   ========================================================= */

function escapeHtml(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   SÉCURISATION ID
   ========================================================= */

function escapeLightboxValue(value) {

    return String(value || "")
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/"/g, '\\"');

}

