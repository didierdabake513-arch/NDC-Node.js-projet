const path = require("path");

function creerChemin(...elements) {
    return path.join(...elements);
}

function nomFichier(chemin) {
    return path.basename(chemin);
}

function dossierParent(chemin) {
    return path.dirname(chemin);
}

function extension(chemin) {
    return path.extname(chemin);
}

function cheminAbsolu(chemin) {
    return path.resolve(chemin);
}

function analyserChemin(chemin) {
    return path.parse(chemin);
}

module.exports = {
    creerChemin,
    nomFichier,
    dossierParent,
    extension,
    cheminAbsolu,
    analyserChemin
};