"use strict"

fetch("livres.json")
    .then(function (reponse) {
        return reponse.json();
    }).then(function (livres) {
        const totalVente = livres.reduce(function (acc, mesure) {
            return acc + mesure.vente;
        }, 0);
        document.getElementById("ventes").innerHTML = totalVente;

        const totalCommande = livres.reduce(function (acc, mesure) {
            return acc + mesure.commande;
        }, 0);
        document.getElementById("commandes").innerHTML = totalVente;
    });