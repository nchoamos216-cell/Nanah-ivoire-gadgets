function generatePDF(){

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const logo = new Image();

    logo.onload = function(){

        doc.addImage(
            logo,
            "PNG",
            20,
            10,
            35,
            35
        );

        generatePDFContent(doc);

    };

    logo.onerror = function(){

        generatePDFContent(doc);

    };

    logo.src = "assets/logo/logo.png";

}

function generatePDFContent(doc){



let devis = JSON.parse(localStorage.getItem("devis")) || [];



if(devis.length === 0){

    alert("Votre sélection est vide.");

    return;

}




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





// ==========================
// EN-TETE
// ==========================


doc.setFontSize(18);


doc.text(
"NANAH IVOIRE GADGETS",
65,
25
);



doc.setFontSize(12);


doc.text(
"Demande de devis personnalisé",
65,
35
);



doc.line(
20,
50,
190,
50
);




// ==========================
// ENTREPRISE
// ==========================


doc.setFontSize(11);


doc.text(
"Abidjan - Côte d'Ivoire",
20,
65
);



doc.text(
"Téléphone : +225 07 08 41 98 98",
20,
72
);



doc.text(
"Email : nanah_ivoire@yahoo.fr",
20,
79
);





// ==========================
// CLIENT
// ==========================


doc.setFontSize(13);


doc.text(
"Informations client",
20,
95
);



doc.setFontSize(11);



doc.text(
"Nom : " + clientName,
20,
105
);



doc.text(
"Entreprise : " + clientCompany,
20,
112
);



doc.text(
"Téléphone : " + clientPhone,
20,
119
);



doc.text(
"Email : " + clientEmail,
20,
126
);






// ==========================
// PRODUITS
// ==========================


let y = 150;



doc.setFontSize(14);


doc.text(
"Produits sélectionnés",
20,
y
);



y += 12;



doc.setFontSize(11);


// ENTETE TABLEAU

doc.text(
"N°",
20,
y
);


doc.text(
"Produit",
35,
y
);


doc.text(
"Catégorie",
105,
y
);


doc.text(
"Délai",
160,
y
);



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
// FOOTER PDF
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