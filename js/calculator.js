
import { cadeaux } from "./data.js";

// ==================================
// 1. BUDGETS EN DOLLARS CANADIENS
// ==================================

const budgets = {
    petit: { min: 0, max: 30 },
    moyen: { min: 30, max: 60 },
    grand: { min: 60, max: 120 },
    royal: { min: 120, max: Infinity }
};

// ==================================
// 2. IDENTIFIANTS DES PROCHES
// ==================================

const relations = {
    "Mon copain ❤️": "copain",
    "Ma meilleure amie 👯‍♀️": "amies",
    "Ma maman 🌷": "maman",
    "Mon papa 🎅": "papa",
    "Mon frère 🙄": "frere",
    "Ma tante préférée 💅": "tantes",
    "Autre membre du cercle VIP ✨": "autres"
};

// ==================================
// 3. VÉRIFIER LE BUDGET
// ==================================

function correspondAuBudget(cadeau, budget) {

    const tranche = budgets[budget];

    if (!tranche) return false;

    return (
        cadeau.prixMin <= tranche.max &&
        cadeau.prixMax >= tranche.min
    );
}

// ==================================
// 4. CALCULER LE SCORE
// ==================================

function calculerScore(cadeau, reponses) {

    let score = 0;

    // Le type de cadeau choisi
    if (
        reponses.typeCadeau !== "surprise" &&
        cadeau.categories.includes(reponses.typeCadeau)
    ) {
        score += 4;
    }

    // Tes priorités personnelles
    if (cadeau.priorite === "haute") {
        score += 3;
    } else if (cadeau.priorite === "moyenne") {
        score += 1;
    }

    // Bonus si le cadeau correspond au budget
    if (correspondAuBudget(cadeau, reponses.budget)) {
        score += 3;
    }

    // Petite part de hasard
    score += Math.random() * 2;

    return score;
}

// ==================================
// 5. SÉLECTIONNER LES CADEAUX
// ==================================

export function selectionnerCadeaux(
    reponses,
    cadeauxDejaVus = []
) {

    const relation = relations[reponses.relation];
    const estEnFrance = reponses.pays === "france";
    const estParticipation =
        estEnFrance && reponses.budget === "participation";

    // ÉTAPE A : filtrer par relation
    let cadeauxPossibles = cadeaux.filter(function(cadeau) {
        return cadeau.proches.includes(relation);
    });

    // ÉTAPE B : filtrer par budget et pays
    cadeauxPossibles = cadeauxPossibles.filter(function(cadeau) {

        if (estParticipation) {
            // Participation à un cadeau conséquent
            return cadeau.prixMin >= 60;
        }

        // Le cadeau correspond au budget
        if (correspondAuBudget(cadeau, reponses.budget)) {
            return true;
        }

        // Depuis la France, participation possible
        // si le cadeau est plus coûteux
        if (estEnFrance) {
            const tranche = budgets[reponses.budget];

            return tranche &&
                cadeau.prixMin > tranche.max;
        }

        return false;
    });

    // ÉTAPE C : privilégier les cadeaux non vus
    const cadeauxNonVus = cadeauxPossibles.filter(function(cadeau) {
        return !cadeauxDejaVus.includes(cadeau.id);
    });

    // Placer les cadeaux non vus en priorité
cadeauxPossibles = [
    ...cadeauxNonVus,
    ...cadeauxPossibles.filter(function(cadeau) {
        return cadeauxDejaVus.includes(cadeau.id);
    })
];

    // ÉTAPE D : calculer les scores
    cadeauxPossibles = cadeauxPossibles.map(function(cadeau) {

        return {
            ...cadeau,
            score: calculerScore(cadeau, reponses)
        };

    });

    // ÉTAPE E : classer les cadeaux
    cadeauxPossibles.sort(function(a, b) {
        return b.score - a.score;
    });
    // Faire passer les cadeaux déjà vus après les nouveaux
    cadeauxPossibles.sort(function(a, b) {

    const aDejaVu = cadeauxDejaVus.includes(a.id);
    const bDejaVu = cadeauxDejaVus.includes(b.id);

    return Number(aDejaVu) - Number(bDejaVu);
    });

    // ÉTAPE F : sélectionner trois cadeaux
    const selection = [];
    let nombreParticipations = 0;

    for (const cadeau of cadeauxPossibles) {

        const compatible = correspondAuBudget(
            cadeau,
            reponses.budget
        );

        // Maximum un cadeau hors budget
        // sauf si participation libre
        if (!estParticipation && !compatible) {

            if (!estEnFrance || nombreParticipations >= 1) {
                continue;
            }

            nombreParticipations++;
        }

        selection.push(cadeau);

        if (selection.length === 3) {
            break;
        }
    }

    return selection;
}