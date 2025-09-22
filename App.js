let somma = 0;   // total revenu
let somme = 0;   // total dépense

let stock = JSON.parse(localStorage.getItem("stock")) || [];

// Ouvrir la boîte
function ajoute() {
    document.getElementById('box').style.display = 'flex';
}

// Fermer la boîte
function annuler() {
    document.getElementById('box').style.display = 'none';
}

// Gestion des touches + et -
document.addEventListener("keydown", function(e){
    if(e.key === "+") ajoute();
    if(e.key === "-") annuler();
});

// Ajouter une entrée
function Ajoutes() {
    let inputprix = parseFloat(document.getElementById('prix').value);
    let inputdescription = document.getElementById('description').value;
    let inputtype = document.getElementById('type').value.toLowerCase(); // "revenu" ou "depense"

    if (inputdescription === '' || isNaN(inputprix)) return;

    let tab = {
        prix: inputprix,
        description: inputdescription,
        type: inputtype
    };

    stock.push(tab);
    localStorage.setItem("stock", JSON.stringify(stock));

    ajouterLigneTableau(tab);
    calculerTotaux();

    document.getElementById('prix').value = '';
    document.getElementById('description').value = '';
    annuler();
}

// Ajouter une ligne dans le tableau
function ajouterLigneTableau(tab) {
    let Tr = document.createElement('tr');
    Tr.innerHTML = `
        <td>${tab.prix} FC</td>
        <td>${tab.description}</td>
        <td style="color: #5d3fd3;">${tab.type}</td>
        <td><button onclick="Supprimer(this)">Supprimer</button></td>
    `;
    document.getElementById("zone").appendChild(Tr);
}

function calculerTotaux() {
    somma = 0;
    somme = 0;

    stock.forEach(item => {
        if (item.type === "revenu") somma += item.prix;
        else if (item.type === "depense") somme += item.prix;
    });

    let tous = somma - somme; // Solde = revenus - dépenses

    document.getElementById('tak').textContent = tous + ' FC';
    document.getElementById('tak1').textContent = somma + ' FC';
    document.getElementById('tak2').textContent = somme + ' FC';

    let width = Math.min(somma, 290);
    document.getElementById('prg').style.width = width + "px";
}

// Supprimer une ligne
function Supprimer(btn) {
    let row = btn.parentNode.parentNode;
    let montant = parseFloat(row.cells[0].textContent);
    let type = row.cells[2].textContent.toLowerCase();
    let description = row.cells[1].textContent;

    stock = stock.filter(item => !(item.prix === montant && item.description === description && item.type === type));
    localStorage.setItem("stock", JSON.stringify(stock));

    row.remove();
    calculerTotaux();
}

// Initialisation au chargement
stock.forEach(tab => ajouterLigneTableau(tab));
calculerTotaux();
