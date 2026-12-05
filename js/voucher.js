
// ==================================
// GÉNÉRATEUR DE BON CADEAU
// ==================================

const canvas = document.getElementById("canvas-bon");
const ctx = canvas.getContext("2d");

// Dimensions du bon
const largeur = canvas.width;
const hauteur = canvas.height;

// Couleurs
const couleurs = {
    fond: "#FFF7E8",
    vert: "#194D36",
    rouge: "#A83F3B",
    dore: "#C5A46A",
    texte: "#665142"
};

// ==================================
// FONCTION POUR ÉCRIRE SUR PLUSIEURS LIGNES
// ==================================

function ecrireTexte(texte, x, y, largeurMax, hauteurLigne) {

    const mots = texte.split(/\s+/);
    let ligne = "";
    let positionY = y;

    mots.forEach(function(mot) {

        const essai = ligne ? ligne + " " + mot : mot;

        if (ctx.measureText(essai).width > largeurMax && ligne) {
            ctx.fillText(ligne, x, positionY);
            positionY += hauteurLigne;
            ligne = mot;
        } else {
            ligne = essai;
        }

    });

    ctx.fillText(ligne, x, positionY);

    return positionY;
}

// ==================================
// DESSIN DU BON
// ==================================

export function dessinerBon(
    cadeau,
    prenom,
    montant,
    message,
    deviseBon
) {

    // Effacer le dessin précédent
    ctx.clearRect(0, 0, largeur, hauteur);

    // Fond crème
    ctx.fillStyle = couleurs.fond;
    ctx.fillRect(0, 0, largeur, hauteur);

    // Bordure décorative
    ctx.strokeStyle = couleurs.dore;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.strokeRect(40, 40, largeur - 80, hauteur - 80);
    ctx.setLineDash([]);

    ctx.textAlign = "center";

    // En-tête
    ctx.fillStyle = couleurs.rouge;
    ctx.font = "bold 25px Arial";
    ctx.fillText("L'ATELIER DU PÈRE NOËL", 450, 155);

    // Décoration
    ctx.font = "70px Arial";
    ctx.fillText("🎁", 450, 270);

    // Titre
    ctx.fillStyle = couleurs.vert;
    ctx.font = "bold 55px Georgia";
    ctx.fillText("BON CADEAU", 450, 355);

    // Nom du cadeau
    ctx.font = "bold 38px Georgia";

    ecrireTexte(
        cadeau.nom,
        450,
        440,
        700,
        50
    );

    // Ligne décorative
    ctx.strokeStyle = couleurs.dore;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(190, 565);
    ctx.lineTo(710, 565);
    ctx.stroke();

    
    // Montant facultatif
    if (montant && Number(montant) > 0) {

        ctx.fillStyle = couleurs.rouge;
        ctx.font = "bold 48px Georgia";

        // Formater le nombre avec les décimales
        const montantNumerique = Number(montant).toLocaleString(
            "fr-CA",
            {
                maximumFractionDigits: 2
            }
        );

        // Afficher la devise appropriée
        const montantFormate =
            deviseBon === "CAD"
                ? `${montantNumerique} $ CAD`
                : `${montantNumerique} €`;

        ctx.fillText(
            montantFormate,
            450,
            650
        );
    }

    // Message personnalisé
    ctx.fillStyle = couleurs.texte;
    ctx.font = "italic 28px Georgia";

    ecrireTexte(
        message || "Un petit cadeau rien que pour toi !",
        450,
        745,
        650,
        38
    );

    // Signature
    ctx.fillStyle = couleurs.vert;
    ctx.font = "bold 30px Georgia";

    ecrireTexte(
        "De la part de " + (prenom || "ton lutin secret"),
        450,
        915,
        680,
        38
    );

    // Pied de page
    ctx.fillStyle = couleurs.rouge;
    ctx.font = "bold 24px Arial";

    ctx.fillText("JOYEUX NOËL 2026", 450, 1020);

}

// ==================================
// TÉLÉCHARGEMENT PNG
// ==================================

export function telechargerBon() {

    const lien = document.createElement("a");

    lien.download = "mon-bon-de-noel.png";
    lien.href = canvas.toDataURL("image/png");

    document.body.appendChild(lien);
    lien.click();
    lien.remove();

}

