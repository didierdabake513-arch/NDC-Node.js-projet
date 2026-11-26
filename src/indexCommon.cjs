const addition = require("./utils/calculCommon.cjs");

const logger = require("./utils/logger.cjs");

logger.info("Démarage");

const R = addition(10, 20);

logger.success(`le resultat est : ${R}`);

if (R ==30){
    logger.info("reponse correcte")
} else {
    logger.error("reponse incorrecte")
}

const fileManager = require("./utils/fileManager.cjs");

//const chemin = "./src/utils/etudiant.txt";

const path = require("path");

const chemin = path.join(__dirname, "etudiant.txt");
const chemin1 = path.join(__dirname, "utils", "etudiant.txt");

fileManager.modifierF(chemin1, "Nom: Dab\nPrenom: mlh\nAge: 25\n");

logger.success("Fichier créé");

const contenu = fileManager.lireF(chemin);

console.log(contenu);

fileManager.ajouterContenu(chemin, "Ville: Togo");

logger.info("Contenu ajouté");

console.log("newcontenu:");
console.log(fileManager.lireF(chemin));

fileManager.modifierF(chemin, "il faut changer de pc ");

console.log("contenu remplacé:");

//fileManager.supprimerF(chemin1);
