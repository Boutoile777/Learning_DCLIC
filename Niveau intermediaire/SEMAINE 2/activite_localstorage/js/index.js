function appliquerTheme(theme) {
    localStorage.setItem("theme", theme);
    document.getElementById("maPage").className = theme;
}

function appliquerParagraphe(texte) {
    localStorage.setItem("paragraphe", texte);
    document.getElementById("monParagraphe").textContent = texte;
}

function ajouterEcouteursEvenements() {
    document.getElementById("b1").addEventListener("click", function() {
        appliquerTheme("jour");
    });

    document.getElementById("b2").addEventListener("click", function() {
        appliquerTheme("nuit");
    });

    // Version 1 : ajouter ici les autres boutons de thèmes si besoin

    // Version 2 : changer le paragraphe
    let btnChanger = document.getElementById("changerParagraphe");
    let inputPara = document.getElementById("paragrapheInput");

    if (btnChanger && inputPara) {
        btnChanger.addEventListener("click", function() {
            let texte = inputPara.value.trim();
            if (texte !== "") {
                appliquerParagraphe(texte);
            }
        });
    }
}

function initialiser() {
    // Thème
    let themeSauvegarde = localStorage.getItem("theme");
    if (themeSauvegarde) {
        appliquerTheme(themeSauvegarde);
    } else {
        appliquerTheme("jour");
    }

    // Paragraphe (version 2)
    let paragrapheSauvegarde = localStorage.getItem("paragraphe");
    if (paragrapheSauvegarde) {
        document.getElementById("monParagraphe").textContent = paragrapheSauvegarde;
    }

    ajouterEcouteursEvenements();
}

// Lancer au chargement
initialiser();
