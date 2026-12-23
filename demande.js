"use strict"

const form = document.getElementById("form");
const resultat = document.getElementById("resultat");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("error").innerHTML = "";

    const formData = new FormData(form);

    const titre = formData.get("titre");
    const annee = formData.get("annee");
    const categorie = formData.get("categorie");
    const budget = formData.get("budget");

    let error = [];

    if (titre === "" || titre === null) {
        error += "le titre est vide<br>";
    }

    if (annee === "" || annee === null) {
        error += "lannee est vide<br>";
    }

    if (categorie === "" || categorie === null) {
        error += "la categorie est vide<br>";
    }

    if (budget === "" || budget === null) {
        error += "le budget est vide";
    }

    if (error) {
        document.getElementById("error").innerHTML = error;
    }

});

