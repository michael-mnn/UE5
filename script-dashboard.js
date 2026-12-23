"use strict"

fetch("ventes.json")
    .then(function (reponse) {
        return reponse.json();
    }).then(function (ventes) {

        let totalFor = 0;
        for (const vente of ventes) {
            totalFor += vente.montant;
        }
        console.log(totalFor);

        const totalReduce = ventes.reduce(function (acc, vente) {
            return acc + vente.montant;
        }, 0);
        console.log(totalReduce);

        const parCategorie = ventes.reduce(function (acc, vente) {
            if (acc[vente.categorie] == null) {
                acc[vente.categorie] = 0;
            }
            acc[vente.categorie] += vente.montant;
            return acc;
        }, {});
        console.log(parCategorie);

        const parMois = ventes.reduce(function (acc, vente) {
            const mois = vente.date.slice(0, 7);
            if (acc[mois] == null) {
                acc[mois] = 0;
            }
            acc[mois] += vente.montant;
            return acc;
        }, {});
        console.log(parMois);

        const labelsCategorie = Object.keys(parCategorie);
        const dataCategorie = Object.values(parCategorie);

        if (labelsCategorie.length === dataCategorie.length) {
            console.log(labelsCategorie);
            console.log(dataCategorie);
        } else {
            console.log("pas de la meme longueur");
        }

        const labelsMois = Object.keys(parMois);
        const dataMois = Object.values(parMois);
        if (labelsMois.length === dataMois.length) {
            console.log(labelsMois);
            console.log(dataMois);
        } else {
            console.log("pas de la meme longueur");
        }

        document.getElementById("total-ventes").textContent = "totale ventes : " + totalReduce;
        document.getElementById("total-commandes").textContent = "totale commandes : " + ventes.length;

        new Chart(document.getElementById("graphique-mois"), {
            type: "bar",
            data: {
                labels: labelsMois,
                datasets: [{
                    label: "Ventes",
                    data: dataMois,
                    backgroundColor: "rgba(54, 162, 235, 0.7)"
                }]
            }
        });

        new Chart(document.getElementById("graphique-categorie"), {
            type: "doughnut",
            data: {
                labels: labelsCategorie,
                datasets: [{
                    data: dataCategorie,
                    backgroundColor: ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71"]
                }]
            }
        });

    });
