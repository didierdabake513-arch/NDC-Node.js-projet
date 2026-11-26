const pathManager = require("./utils/pathManager.cjs");
const logger = require("./utils/logger.cjs");

const chemin = pathManager.creerChemin(
    "src",
    "utils",
    "logger.js"
);

logger.info("Analyse du chemin");

console.log("Chemin :", chemin);

console.log("Nom :", pathManager.nomFichier(chemin));

console.log("Dossier :", pathManager.dossierParent(chemin));

console.log("Extension :", pathManager.extension(chemin));

console.log("Chemin absolu :", pathManager.cheminAbsolu(chemin));

console.log("Analyse complète :", pathManager.analyserChemin(chemin));