/* ==========================
   STOCKAGE DEVIS
========================== */


function getDevis(){

    return JSON.parse(
        localStorage.getItem("devis")
    ) || [];

}



function saveDevis(devis){

    localStorage.setItem(
        "devis",
        JSON.stringify(devis)
    );

}



/* ==========================
   AJOUT AU PANIER
========================== */


function addToDevis(productId){


    let devis = getDevis();



    let product = products.find(
        p => p.id === productId
    );



    if(!product){

        console.log("Produit introuvable");

        return;

    }




    let existe = devis.find(
        p => p.id === productId
    );



    if(existe){


        existe.quantity = 
        (existe.quantity || 1) + 1;


    }else{


        product.quantity = 1;

        devis.push(product);


    }



    saveDevis(devis);



    updateDevisCount();


    alert("Produit ajouté au panier");


}




/*================================
   AJOUT AU DEVIS
================================*/
function addToDevis(id){

    let devis = getDevis();


    let product = products.find(
        p => p.id === id
    );


    if(!product) return;



    let exist = devis.find(
        p => p.id === id
    );



    if(exist){

        exist.quantity = (exist.quantity || 1) + 1;

    }else{


        product.quantity = 1;

        devis.push(product);

    }



    saveDevis(devis);


    updateDevisCount();

    updateCartCount();


    showDevisAlert();

}


/* ==========================
   COMPTEUR PANIER
========================== */

function updateCartCount(){

    const cartCount =
    document.querySelector(".cart-count");


    if(!cartCount) return;


    let devis = getDevis();


   let total = devis.reduce((sum,p)=>{

    return sum + (p.quantity || 1);

},0);


cartCount.textContent = total;

}






/*================================
   SUPPRESSION PRODUIT
================================*/

function removeFromDevis(id){

    let devis = getDevis();


    devis = devis.filter(
        p => String(p.id) !== String(id)
    );


    saveDevis(devis);


    displayDevis();

    updateDevisCount();

}



/*================================
   MODIFICATION QUANTITE
================================*/

function changeQuantity(id, action){


    let devis = getDevis();


    let produit = devis.find(
        p => String(p.id) === String(id)
    );


    if(!produit) return;



    if(!produit.quantity){

        produit.quantity = 1;

    }



    produit.quantity += action;



    if(produit.quantity <= 0){


        devis = devis.filter(
            p => String(p.id) !== String(id)
        );

    }



    saveDevis(devis);



    displayDevis();


    updateDevisCount();


}



/*================================
   VIDER LE PANIER
================================*/

function clearDevis(){


    localStorage.removeItem("devisPanier");


    displayDevis();


    updateDevisCount();


}

/*================================
   COMPTEUR PANIER
================================*/

function updateDevisCount(){


    let devis = getDevis();


    let total = devis.reduce((sum,p)=>{


        return sum + (p.quantity || 1);


    },0);



    document
    .querySelectorAll(".cart-count")
    .forEach(count=>{


        count.textContent = total;


        if(total > 0){

            count.style.display = "flex";

        }else{

            count.style.display = "none";

        }


    });


}



/*================================
   AFFICHAGE DEVIS PREMIUM V2
================================*/

function displayDevis(){

    const box = document.getElementById("devisList");

    const empty = document.getElementById("devisEmpty");


    if(!box) return;



    let devis = getDevis();

    



    /* ==========================
       TOTAL ARTICLES
    ========================== */

    let total = devis.reduce((sum,p)=>{

        return sum + (p.quantity || 1);

    },0);



    let totalBox = document.getElementById("totalProducts");


    if(totalBox){

        totalBox.textContent =
        total + (total > 1 ? " articles" : " article");

    }





    box.innerHTML = "";




    /* ==========================
       PANIER VIDE
    ========================== */

    if(devis.length === 0){


        if(empty){

            empty.style.display = "block";

        }


        return;

    }




    if(empty){

        empty.style.display = "none";

    }





    /* ==========================
       AFFICHAGE PRODUITS
    ========================== */


    devis.forEach(p=>{


        box.innerHTML += `


        <div class="devis-card">


            <div class="devis-image">


                <img 
                src="${p.image}"
                alt="${p.name}">


            </div>





            <div class="devis-content">



                <h3>

                    ${p.name}

                </h3>





                <span class="devis-category">

                    ${p.category || "Catégorie"}

                </span>






                <div class="product-badge">


                    <i class="fas fa-check-circle"></i>


                    Personnalisable


                </div>







                <div class="devis-info">


                    <p>

                        <i class="fas fa-print"></i>

                        ${p.personnalisation || "Personnalisation"}

                    </p>





                    <p>

                        <i class="fas fa-truck"></i>

                        Délai : ${p.delivery || "Selon produit"}

                    </p>





                    <p>

                        <i class="fas fa-barcode"></i>

                        Code : ${p.code || "N/A"}

                    </p>




                </div>







                <div class="devis-bottom">





                    <div class="qty-box">





                        <button 

                        class="qty-btn"

                        onclick="changeQuantity('${p.id}',-1)">


                            −


                        </button>







                        <span>

                            ${p.quantity || 1}

                        </span>







                        <button 

                        class="qty-btn"

                        onclick="changeQuantity('${p.id}',1)">


                            +


                        </button>






                    </div>









                    <button

                    class="delete-btn"

                    onclick="removeFromDevis('${p.id}')">



                        <i class="fas fa-trash"></i>



                    </button>






                </div>






            </div>






        </div>



        `;



    });

    // Met à jour le compteur du panier dans le header
     updateDevisCount();

}



/*================================
   NOTIFICATION AJOUT
================================*/


function showDevisAlert(){


    const alert =
    document.createElement("div");



    alert.className =
    "devis-alert";



    alert.innerHTML = `

    <i class="fas fa-check-circle"></i>

    🛒 Produit ajouté à votre panier.

    `;



    document.body.appendChild(alert);



    setTimeout(()=>{


        alert.remove();


    },2500);



}







/*================================
   CREATION MESSAGE DEVIs
================================*/


function createDevisMessage(){



    let devis =
    getDevis();



    let nom =
    document.getElementById("nom")?.value || "";



    let entreprise =
    document.getElementById("entreprise")?.value || "";



    let telephone =
    document.getElementById("telephone")?.value || "";



    let email =
    document.getElementById("email")?.value || "";





    let message =


`Bonjour NANAH IVOIRE GADGETS,

Je souhaite obtenir un devis.

CLIENT :

Nom : ${nom}

Entreprise : ${entreprise}

Téléphone : ${telephone}

Email : ${email}



PRODUITS DEMANDÉS :
`;





    devis.forEach((p,index)=>{


        message += `

${index + 1}. ${p.name}

Code : ${p.code}

Délai : ${p.delivery}

`;


    });





    message += `

Merci de me transmettre votre meilleure offre.

Cordialement.`;


    return message;


}








/*================================
   WHATSAPP
================================*/


function sendWhatsApp(){


    let message =
    createDevisMessage();



    let phone =
    "2250708419898";



    let url =

    "https://wa.me/"
    +
    phone
    +
    "?text="
    +
    encodeURIComponent(message);



    window.open(
        url,
        "_blank"
    );


}








/*================================
   EMAIL
================================*/


function sendEmail(){


    let message =
    createDevisMessage();



    let email =
    "nanah_ivoire@yahoo.fr";



    let subject =
    "Demande de devis - NANAH IVOIRE GADGETS";



    let url =

    "mailto:"
    +
    email
    +
    "?subject="
    +
    encodeURIComponent(subject)
    +
    "&body="
    +
    encodeURIComponent(message);



    window.location.href =
    url;


}








/*================================
   INITIALISATION
================================*/


document.addEventListener(
"DOMContentLoaded",
()=>{


    displayDevis();


    updateDevisCount();



});


function generatePDF(){


const { jsPDF } = window.jspdf;

const doc = new jsPDF();


let devis = getDevis();




if(!devis || devis.length === 0){

    alert("Votre sélection est vide.");

    return;

}


// ==========================
// EN-TÊTE
// ==========================

doc.setFontSize(20);

doc.text(
    "NANAH IVOIRE GADGETS",
    20,
    25
);


doc.setFontSize(12);

doc.text(
    "Demande de devis personnalisé",
    20,
    35
);


doc.line(
    20,
    42,
    190,
    42
);


// ==========================
// ENTREPRISE
// ==========================

doc.setFontSize(11);


doc.text(
    "Abidjan - Côte d'Ivoire",
    20,
    55
);


doc.text(
    "Téléphone : +225 07 08 41 98 98",
    20,
    62
);


doc.text(
    "Email : nanah_ivoire@yahoo.fr",
    20,
    69
);



// ==========================
// INFORMATIONS CLIENT
// ==========================


let clientName =
document.getElementById("clientName")?.value || "Client";


let clientCompany =
document.getElementById("clientCompany")?.value || "";


let clientPhone =
document.getElementById("clientPhone")?.value || "";


let clientEmail =
document.getElementById("clientEmail")?.value || "";



doc.setFontSize(13);

doc.text(
    "Informations client",
    20,
    85
);



doc.setFontSize(11);


doc.text(
    "Nom : " + clientName,
    20,
    95
);


doc.text(
    "Entreprise : " + clientCompany,
    20,
    102
);


doc.text(
    "Téléphone : " + clientPhone,
    20,
    109
);


doc.text(
    "Email : " + clientEmail,
    20,
    116
);



// ==========================
// PRODUITS
// ==========================


let y = 140;


doc.setFontSize(14);


doc.text(
    "Produits sélectionnés",
    20,
    y
);


y += 12;


doc.setFontSize(11);


// entête tableau

doc.text("N°",20,y);

doc.text("Produit",35,y);

doc.text("Catégorie",105,y);

doc.text("Délai",160,y);



y += 8;



devis.forEach((p,index)=>{


doc.text(
    String(index+1),
    20,
    y
);


doc.text(
    p.name.substring(0,30),
    35,
    y
);


doc.text(
    p.category,
    105,
    y
);


doc.text(
    p.delivery,
    160,
    y
);


y += 10;


});



// ==========================
// TARIFICATION
// ==========================


y += 10;


doc.text(
    "Tarification : Sur devis",
    20,
    y
);



// ==========================
// FOOTER
// ==========================


doc.line(
    20,
    y+15,
    190,
    y+15
);


doc.setFontSize(10);


doc.text(
    "Merci pour votre confiance.",
    20,
    y+25
);


doc.text(
    "NANAH IVOIRE GADGETS - Objets publicitaires personnalisés",
    20,
    y+33
);



// ==========================
// TELECHARGEMENT
// ==========================


doc.save(
    "Demande_devis_NANAH_IVOIRE_GADGETS.pdf"
);


}