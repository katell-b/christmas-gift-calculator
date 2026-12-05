// ==================================
// 1. RÉCUPÉRATION DES ÉLÉMENTS
// ==================================
import { cadeaux } from "./data.js";
import { selectionnerCadeaux } from "./calculator.js";
import { dessinerBon, telechargerBon } from "./voucher.js";

// ==================================
// CONVERSION INDICATIVE CAD / EUR
// ==================================

const TAUX_CAD_EUR = 0.65;

function convertirEnEuros(montantCAD) {
    return Math.round(montantCAD * TAUX_CAD_EUR);
}

function afficherFourchettePrix(cadeau, pays) {

    const prixCAD =
        `${cadeau.prixMin} à ${cadeau.prixMax} $ CAD`;

    if (pays === "france") {

        const prixEUR =
            `${convertirEnEuros(cadeau.prixMin)} à ` +
            `${convertirEnEuros(cadeau.prixMax)} €`;

        return `Environ ${prixEUR} (${prixCAD})`;
    }

    return prixCAD;
}


const pageAccueil = document.getElementById("accueil");
const pageQuiz = document.getElementById("quiz");
const pageQuestion2 = document.getElementById("question2");
const pageQuestion3 = document.getElementById("question3");

const curseurGenerosite = document.getElementById("curseur-generosite");
const messageGenerosite = document.getElementById("message-generosite");
const descriptionGenerosite = document.getElementById("description-generosite");

const boutonContinuer3 = document.getElementById("continuer3");
const boutonRetour3 = document.getElementById("retour3");
const boutonCommencer = document.getElementById("commencer");
const boutonRetour = document.getElementById("retour");
const boutonRetour2 = document.getElementById("retour2");

const pageQuestion4 = document.getElementById("question4");
const boutonRetour4 = document.getElementById("retour4");
const optionParticipation = document.getElementById("option-participation");

const pageQuestion5 = document.getElementById("question5");
const pageResultat = document.getElementById("resultat");

const boutonRetour5 = document.getElementById("retour5");
const boutonRecommencer = document.getElementById("recommencer");

const moodboard = document.getElementById("moodboard");
const boutonRelancer = document.getElementById("relancer");


// Éléments de la fenêtre cadeau
const fenetreCadeau = document.getElementById("fenetre-cadeau");
const fermerModal = document.getElementById("fermer-modal");

const modalImage = document.getElementById("modal-image");
const modalNom = document.getElementById("modal-nom");
const modalDescription = document.getElementById("modal-description");
const modalPrix = document.getElementById("modal-prix");

const modalLien = document.getElementById("modal-lien");
const modalBon = document.getElementById("modal-bon");
const modalNote = document.getElementById("modal-note");


// Éléments du générateur de bons
const fenetreBon = document.getElementById("fenetre-bon");
const boutonFermerBon = document.getElementById("fermer-bon");

const champPrenom = document.getElementById("bon-prenom");
const champMontant = document.getElementById("bon-montant");
const champMessage = document.getElementById("bon-message");

const boutonTelecharger = document.getElementById("telecharger-bon");


// ==================================
// 2. MÉMORISATION DES RÉPONSES
// ==================================

const reponsesUtilisateur = {
    relation: null,
    pays: null,
    generosite: 3,
    budget: null,
    typeCadeau: null
};

// Historique temporaire des cadeaux affichés
let cadeauxDejaVus = [];
// ==================================
// 3. NAVIGATION ENTRE LES PAGES
// ==================================

function afficherPage(page) {

    // Masquer toutes les pages
    document.querySelectorAll(".page").forEach(function(element) {
        element.classList.remove("active");
    });

    // Afficher la page demandée
    page.classList.add("active");

    // Mettre à jour les étoiles de progression
    const etapesQuiz = [
        "quiz",
        "question2",
        "question3",
        "question4",
        "question5"
    ];

    const indexEtape = etapesQuiz.indexOf(page.id);

    const progressionQuiz = document.getElementById("progression-quiz");
    const etoiles = document.querySelectorAll(".etoile-progression");
    const texteProgression = document.getElementById("texte-progression");

    if (indexEtape !== -1) {

        progressionQuiz.classList.add("visible");

        etoiles.forEach((etoile, index) => {
            etoile.classList.toggle("active", index <= indexEtape);
        });

        texteProgression.textContent =
            `Étape ${indexEtape + 1} sur 5`;

    } else {
        progressionQuiz.classList.remove("visible");
    }

    }

// ==================================
// 4. BOUTON COMMENCER
// ==================================

boutonCommencer.addEventListener("click", function() {
    afficherPage(pageQuiz);
});

// ==================================
// 5. PREMIÈRE QUESTION
// ==================================


const boutonsRelation = pageQuiz.querySelectorAll(".bouton-reponse");

boutonsRelation.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // 1. Retirer la sélection des autres boutons
        boutonsRelation.forEach(function(b) {
            b.classList.remove("selectionne");
        });

        // 2. Mettre en évidence le bouton choisi
        bouton.classList.add("selectionne");

        // 3. Enregistrer la réponse
        reponsesUtilisateur.relation = bouton.textContent.trim();

        // 4. Passer à la question suivante
        afficherPage(pageQuestion2);

    });

});


// ==================================
// 6. DEUXIÈME QUESTION
// ==================================


const boutonsPays = pageQuestion2.querySelectorAll(".bouton-reponse");

boutonsPays.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Retirer la sélection précédente
        boutonsPays.forEach(function(b) {
            b.classList.remove("selectionne");
        });

        // Sélectionner le bouton choisi
        bouton.classList.add("selectionne");

        // Enregistrer le pays
        reponsesUtilisateur.pays = bouton.dataset.value;
        // Adapter les budgets à la devise du pays
        document.querySelectorAll(
        "#question4 .detail-reponse[data-cad]"
        ).forEach(function(detail) {

        if (reponsesUtilisateur.pays === "france") {
        detail.textContent = detail.dataset.eur;
        } else {
        detail.textContent = detail.dataset.cad;
        }
        });

        // Afficher ou masquer l'option participation
        optionParticipation.classList.toggle(
            "cache",
            reponsesUtilisateur.pays !== "france"
        );

        // Vérification temporaire
        console.log("Pays choisi :", reponsesUtilisateur.pays);
        console.log(
            "Participation masquée :",
            optionParticipation.classList.contains("cache")
        );

        // Passer à la question 3
        afficherPage(pageQuestion3);

    });

});

// ==================================
// BOUTONS RETOUR
// ==================================

boutonRetour.addEventListener("click", function() {
    afficherPage(pageAccueil);
});

boutonRetour2.addEventListener("click", function() {
    afficherPage(pageQuiz);
});

// ==================================
// 7. TROISIÈME QUESTION
// ==================================

// Les messages selon la position du curseur

const messagesGenerosite = {
    1: {
        titre: "Le minimum syndical 🥲",
        description: "L'intention compte, paraît-il."
    },
    2: {
        titre: "Un petit plaisir 🎁",
        description: "Le comité des lutins apprécie l'effort."
    },
    3: {
        titre: "J'ai été sage, non ? 🎄",
        description: "Le juste milieu, c'est respectable."
    },
    4: {
        titre: "Je mérite d'être gâtée ✨",
        description: "On commence à parler sérieusement."
    },
    5: {
        titre: "Mon Père Noël personnel 👑",
        description: "Le traîneau est à ta disposition."
    }
};

// Mettre à jour le message quand le curseur bouge
curseurGenerosite.addEventListener("input", function() {

    const valeur = Number(curseurGenerosite.value);

    messageGenerosite.textContent = messagesGenerosite[valeur].titre;
descriptionGenerosite.textContent = messagesGenerosite[valeur].description;

    reponsesUtilisateur.generosite = valeur;

});

// Bouton Continuer
boutonContinuer3.addEventListener("click", function() {

    reponsesUtilisateur.generosite = Number(curseurGenerosite.value);

    afficherPage(pageQuestion4);

});

// Retour vers la deuxième question
boutonRetour3.addEventListener("click", function() {
    afficherPage(pageQuestion2);
});

// ==================================
// 8. QUATRIÈME QUESTION : BUDGET
// ==================================

const boutonsBudget = pageQuestion4.querySelectorAll(".bouton-reponse");

boutonsBudget.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Retirer la sélection précédente
        boutonsBudget.forEach(function(b) {
            b.classList.remove("selectionne");
        });

        // Mettre en évidence la réponse choisie
        bouton.classList.add("selectionne");

        // Enregistrer le budget
        reponsesUtilisateur.budget = bouton.dataset.value;

        // Passer directement à la question 5
        afficherPage(pageQuestion5);

    });

});

// Retour vers la question 3
boutonRetour4.addEventListener("click", function() {
    afficherPage(pageQuestion3);
});

// ==================================
// 9. CINQUIÈME QUESTION
// ==================================

const boutonsTypeCadeau = pageQuestion5.querySelectorAll(".bouton-reponse");

boutonsTypeCadeau.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Retirer les anciennes sélections
        boutonsTypeCadeau.forEach(function(b) {
            b.classList.remove("selectionne");
        });

        // Sélectionner le bouton choisi
        bouton.classList.add("selectionne");

        // Enregistrer le type de cadeau
        reponsesUtilisateur.typeCadeau = bouton.dataset.value;

        
        // Sélectionner les trois cadeaux
        const cadeauxSelectionnes = selectionnerCadeaux(reponsesUtilisateur);
        
        // Mémoriser les cadeaux affichés
        cadeauxDejaVus.push(
        ...cadeauxSelectionnes.map(cadeau => cadeau.id)
        );

        // Construire le moodboard
        afficherMoodboard(cadeauxSelectionnes);

        // Afficher la page finale
        afficherPage(pageResultat);     


    });

});

// Retour vers la question 4
boutonRetour5.addEventListener("click", function() {
    afficherPage(pageQuestion4);
});

// Recommencer le questionnaire
boutonRecommencer.addEventListener("click", function() {

    // Réinitialiser les réponses
    reponsesUtilisateur.relation = null;
    reponsesUtilisateur.pays = null;
    reponsesUtilisateur.generosite = 3;
    reponsesUtilisateur.budget = null;
    reponsesUtilisateur.typeCadeau = null;

    // Réinitialiser le curseur
    curseurGenerosite.value = 3;

    // Réinitialiser les textes du curseur
    messageGenerosite.textContent = messagesGenerosite[3].titre;
    descriptionGenerosite.textContent = messagesGenerosite[3].description;

    // Retirer les sélections visuelles
    document.querySelectorAll(".bouton-reponse").forEach(function(bouton) {
        bouton.classList.remove("selectionne");
    });
    // Oublier les cadeaux précédemment affichés
    cadeauxDejaVus = [];
    // Revenir à l'accueil
    afficherPage(pageAccueil);

});
// Test de notre catalogue
console.log("Nombre de cadeaux :", cadeaux.length);
console.log("Catalogue de Noël :", cadeaux);


// ==================================
// 10. AFFICHAGE DU MOODBOARD
// ==================================

function afficherMoodboard(cadeauxSelectionnes) {

    // Vider le moodboard précédent
    moodboard.innerHTML = "";

    // Créer une carte pour chaque cadeau
    cadeauxSelectionnes.forEach(function(cadeau) {

        // Créer le bouton qui représente la carte
        const carte = document.createElement("button");
        carte.className = "carte-cadeau";
        carte.type = "button";

        // Créer l'image du cadeau
        const image = document.createElement("img");

        image.src = cadeau.image ||
            "assets/images/sapin.png";

        image.alt = cadeau.nom;

        // Créer le nom du cadeau
        const nom = document.createElement("span");
        nom.className = "nom-cadeau";
        nom.textContent = cadeau.nom;

        // Ouvrir la fiche lorsqu'on clique sur la carte
        carte.addEventListener("click", function() {
        ouvrirFicheCadeau(cadeau);
        });
        // Ajouter l'image et le nom à la carte
        carte.appendChild(image);
        carte.appendChild(nom);

        // Ajouter la carte au moodboard
        moodboard.appendChild(carte);

    });

}

// ==================================
// 11. RELANCER LES LUTINS
// ==================================

boutonRelancer.addEventListener("click", function() {

    // Sélectionner des cadeaux en tenant compte de l'historique
    const nouveauxCadeaux = selectionnerCadeaux(
        reponsesUtilisateur,
        cadeauxDejaVus
    );

    // Ajouter les nouveaux cadeaux à l'historique
    cadeauxDejaVus.push(
        ...nouveauxCadeaux.map(cadeau => cadeau.id)
    );

    // Afficher les nouvelles suggestions
    afficherMoodboard(nouveauxCadeaux);

});

// ==================================
// 12. FICHE CADEAU
// ==================================

let cadeauActuel = null;
// Devise utilisée pour les bons cadeaux
let deviseBon = "EUR";

function ouvrirFicheCadeau(cadeau) {

    // Mémoriser le cadeau sélectionné
    cadeauActuel = cadeau;
    deviseBon =
        reponsesUtilisateur.pays === "canada" &&
        cadeau.id === "spa-massage-nath"
            ? "CAD"
            : "EUR";

    // Remplir les informations
    modalImage.src = cadeau.image ||
        "assets/images/sapin.png";

    modalImage.alt = cadeau.nom;

    modalNom.textContent = cadeau.nom;
    modalDescription.textContent = cadeau.description;

    modalPrix.textContent = afficherFourchettePrix(
    cadeau,
    reponsesUtilisateur.pays
    );

    // Afficher le lien uniquement s'il existe
    if (cadeau.lien) {
        modalLien.href = cadeau.lien;
        modalLien.style.display = "block";
    } else {
        modalLien.removeAttribute("href");
        modalLien.style.display = "none";
    }

    // Afficher le bon uniquement pour la France
    
    const peutCreerBon =
    reponsesUtilisateur.pays === "france" ||
    cadeau.id === "spa-massage-nath";

    modalBon.style.display = peutCreerBon ? "block" : "none";
    modalNote.style.display = peutCreerBon ? "block" : "none";


    // Afficher la fenêtre
    fenetreCadeau.classList.remove("modal-cache");
    fenetreCadeau.classList.add("modal-visible");

    // Placer le focus sur le bouton de fermeture
    fermerModal.focus();
}

// Fermer la fenêtre
function fermerFicheCadeau() {
    fenetreCadeau.classList.remove("modal-visible");
    fenetreCadeau.classList.add("modal-cache");
}

// Clic sur la croix
fermerModal.addEventListener("click", fermerFicheCadeau);

// Clic sur le fond sombre
fenetreCadeau.addEventListener("click", function(event) {

    if (event.target === fenetreCadeau) {
        fermerFicheCadeau();
    }

});

// Fermer avec la touche Échap
document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        fenetreCadeau.classList.contains("modal-visible")
    ) {
        fermerFicheCadeau();
    }

});

// ==================================
// 13. GÉNÉRATEUR DE BONS
// ==================================

// Mettre à jour l'aperçu
function actualiserBon() {

    if (!cadeauActuel) return;

    dessinerBon(
        cadeauActuel,
        champPrenom.value,
        champMontant.value,
        champMessage.value,
        deviseBon
    );

}


// Ouvrir le générateur
modalBon.addEventListener("click", function() {

    if (!cadeauActuel) return;

    // Réinitialiser les champs
    champPrenom.value = "";
    champMontant.value = "";
    champMessage.value = "";

    // Fermer la fiche cadeau
    fermerFicheCadeau();

    // Dessiner le bon
    actualiserBon();

    // Ouvrir la nouvelle fenêtre
    fenetreBon.classList.remove("modal-cache");
    fenetreBon.classList.add("modal-visible");

    champPrenom.focus();


    // Adapter la devise affichée dans le formulaire
    const champMontantBon = document.getElementById("bon-montant");

    if (champMontantBon) {
        champMontantBon.placeholder =
            deviseBon === "CAD"
                ? "Montant en $ CAD"
                : "Montant en €";
    }


});

// Mettre à jour le bon pendant la saisie
champPrenom.addEventListener("input", actualiserBon);
champMontant.addEventListener("input", actualiserBon);
champMessage.addEventListener("input", actualiserBon);

// Télécharger le bon
boutonTelecharger.addEventListener("click", function() {

    // Toujours dessiner la dernière version
    actualiserBon();

    // Lancer le téléchargement
    telechargerBon();

});

// Fermer le générateur
function fermerGenerateurBon() {

    fenetreBon.classList.remove("modal-visible");
    fenetreBon.classList.add("modal-cache");

    // Revenir à la fiche du cadeau
    if (cadeauActuel) {
        ouvrirFicheCadeau(cadeauActuel);
    }

}

// Bouton de fermeture
boutonFermerBon.addEventListener("click", fermerGenerateurBon);

// Fermer en cliquant sur le fond
fenetreBon.addEventListener("click", function(event) {

    if (event.target === fenetreBon) {
        fermerGenerateurBon();
    }

});

// Fermer avec Échap
document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        fenetreBon.classList.contains("modal-visible")
    ) {
        fermerGenerateurBon();
    }

});
