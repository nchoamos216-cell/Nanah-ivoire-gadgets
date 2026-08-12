const params = new URLSearchParams(window.location.search);

const id = parseInt(params.get("id"));

const product = products.find(p => p.id === id);

if(product){

document.getElementById("mainImage").src = product.image;

document.getElementById("mainImage").alt = product.name;

document.getElementById("productName").textContent = product.name;

document.getElementById("productCategory").textContent = product.category;

document.getElementById("productDesc").textContent = product.description;

document.getElementById("productPerso").textContent = product.personnalisation;

}else{

document.querySelector(".product").innerHTML=`
<div class="container">
<h2>Produit introuvable</h2>
<p>Le produit demandé n'existe pas.</p>
<a href="catalogue.html" class="btn-primary">
Retour au catalogue
</a>
</div>
`;

}