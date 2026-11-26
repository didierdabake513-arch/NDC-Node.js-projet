const fs = require("fs");

function creerF(chemin, contenu) {
    fs.writeFileSync(chemin, contenu, "utf8");
    console.log("Fichier créé");
}

function lireF(chemin) {
    return fs.readFileSync(chemin, "utf8");
}

function ajouterContenu(chemin, contenu) {
    fs.appendFileSync(chemin, contenu, "utf8");
    console.log("Contenu ajouté");
}

function modifierF(chemin, nouveauContenu) {
    fs.writeFileSync(chemin, nouveauContenu, "utf8");
    console.log("Fichier modifié");
}

function supprimerF(chemin) {
    fs.unlinkSync(chemin);
    console.log("Fichier supprimé");
}

function renommerF(ancienChemin, nouveauChemin) {
    fs.renameSync(ancienChemin, nouveauChemin);
}

module.exports = {
    creerF,
    lireF,
    ajouterContenu,
    modifierF,
    supprimerF,
    renommerF
};