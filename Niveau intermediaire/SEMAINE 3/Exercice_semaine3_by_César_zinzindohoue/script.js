// Code Js pour la manipulation du DOM by ZINZINDOHOUE César Boutoile


  // Question 2


function AjouterPays() {
  // Récupérer la valeur du champ texte
  var nouveauPays = document.getElementById("C5").value.trim();
  var selectPays = document.getElementById("lepays");

  // Vérifier si le champ n'est pas vide
  if (nouveauPays === "") {
    alert("Veuillez saisir un pays à ajouter !");
    return;
  }

  // Vérifier si le pays existe déjà
  var existe = false;
  for (var i = 0; i < selectPays.options.length; i++) {
    if (selectPays.options[i].text.toLowerCase() === nouveauPays.toLowerCase()) {
      existe = true;
      break;
    }
  }

  if (existe) {
    alert("Le pays '" + nouveauPays + "' existe déjà dans la liste.");
  } else {
    // Créer un nouvel <option>
    var option = document.createElement("option");
    option.text = nouveauPays;
    option.value = nouveauPays;

    // Ajouter à la liste
    selectPays.add(option);
    alert("Le pays '" + nouveauPays + "' a été ajouté !");
  }
}


// Réponse question 4

function VerifierFormulaire() {
  // Vérification Nom / Prénom
  var nom = document.getElementById("C1");
  var zoneNom = document.getElementById("T2");
  if (nom.value.length < 8 || nom.value.length > 20) {
    zoneNom.innerHTML = " Le nom est invalide, il doit contenir entre 8 et 20 caractères.";
    zoneNom.style.color = "red";
  } else {
    zoneNom.innerHTML = "";
    nom.style.color = "black";
  }

  // Vérification Adresse
  var adresse = document.getElementById("C2");
  var zoneAdresse = document.getElementById("T3");
  if (adresse.value.length < 20) {
    zoneAdresse.innerHTML = " Adresse invalide, l'adresse doit contenir au moins 20 caractères.";
    zoneAdresse.style.color = "red";
  } else {
    zoneAdresse.innerHTML = "";
    adresse.style.color = "black";
  }

  // Vérification Code Postal
  var postal = document.getElementById("C3");
  var localite = document.getElementById("C4");
  var zonePostal = document.getElementById("T4");

  if (postal.value !== "3000" && postal.value !== "4000") {
    zonePostal.innerHTML = " Erreur: Il faut choisir seulement entre 3000 ou 4000.";
    zonePostal.style.color = "red";
    localite.value = "";
  } else {
    zonePostal.innerHTML = "";
    postal.style.color = "black";

    if (postal.value === "3000") {
      localite.value = "ville1";
    } else if (postal.value === "4000") {
      localite.value = "ville2";
    }
  }
}



// Réponse question 5

function AfficherAlert() {
  // Récupérer les champs
  var nom = document.getElementById("C1").value.trim();
  var adresse = document.getElementById("C2").value.trim();
  var postal = document.getElementById("C3").value.trim();
  var localite = document.getElementById("C4").value.trim();
  var civiliteElems = document.getElementsByName("civilite");
  var materielElems = document.getElementsByName("materiel");
  var pays = document.getElementById("lepays");
  var applications = document.getElementsByName("applications")[0];

  // Vérifier les erreurs
  var erreurs = [];

  if (nom.length < 8 || nom.length > 20) {
    erreurs.push("Nom/Prénom invalide (8-20 caractères)");
  }
  if (adresse.length < 20) {
    erreurs.push("Adresse invalide (au moins 20 caractères)");
  }
  if (postal !== "3000" && postal !== "4000") {
    erreurs.push("Code postal invalide (3000 ou 4000)");
  }

  if (erreurs.length > 0) {
    alert("Veuillez corriger les erreurs suivantes :\n- " + erreurs.join("\n- "));
    return; // stoppe la fonction si erreurs
  }

  // Récupérer la civilité sélectionnée
  var civilite = "";
  for (var i = 0; i < civiliteElems.length; i++) {
    if (civiliteElems[i].checked) {
      civilite = civiliteElems[i].value;
      break;
    }
  }

  // Récupérer les plateformes sélectionnées
  var plateformes = [];
  for (var i = 0; i < materielElems.length; i++) {
    if (materielElems[i].checked) {
      plateformes.push(materielElems[i].value);
    }
  }

  // Récupérer les applications sélectionnées
  var appsSelected = [];
  for (var i = 0; i < applications.options.length; i++) {
    if (applications.options[i].selected) {
      appsSelected.push(applications.options[i].value);
    }
  }

  // Construire le message
var message = "\n";
message += "Bonjour " + civilite + " " + nom + "\n";
message += "Votre adresse est : " + adresse + "\n";
message += "CP : " + postal + "\n";
message += "Votre localité : " + localite + "\n";
message += "Pays : " + pays.value + "\n";
message += "Plateformes : " + plateformes.join(", ") + "\n";
message += "Applications : " + appsSelected.join(", ");

alert(message);

  alert(message);
}

// Question 6

function EnregistrerLocalStorage() {
    // Récupérer les champs
    var nom = document.getElementById("C1").value.trim();
    var adresse = document.getElementById("C2").value.trim();
    var postal = document.getElementById("C3").value.trim();
    var localite = document.getElementById("C4").value.trim();
    var civiliteElems = document.getElementsByName("civilite");
    var materielElems = document.getElementsByName("materiel");
    var pays = document.getElementById("lepays");
    var applications = document.getElementsByName("applications")[0];

    // Vérifier les erreurs (réutilise la logique de VerifierFormulaire)
    var erreurs = [];
    if (nom.length < 8 || nom.length > 20) {
        erreurs.push("Nom/Prénom invalide (8-20 caractères)");
    }
    if (adresse.length < 20) {
        erreurs.push("Adresse invalide (au moins 20 caractères)");
    }
    if (postal !== "3000" && postal !== "4000") {
        erreurs.push("Code postal invalide (3000 ou 4000)");
    }

    if (erreurs.length > 0) {
        alert("Impossible d'enregistrer. Corrigez les erreurs :\n- " + erreurs.join("\n- "));
        return; // stop si erreurs
    }

    // Civilité
    var civilite = "";
    for (var i = 0; i < civiliteElems.length; i++) {
        if (civiliteElems[i].checked) {
            civilite = civiliteElems[i].value;
            break;
        }
    }

    // Plateformes sélectionnées
    var plateformes = [];
    for (var i = 0; i < materielElems.length; i++) {
        if (materielElems[i].checked) {
            plateformes.push(materielElems[i].value);
        }
    }

    // Applications sélectionnées
    var appsSelected = [];
    for (var i = 0; i < applications.options.length; i++) {
        if (applications.options[i].selected) {
            appsSelected.push(applications.options[i].value);
        }
    }

    // Créer un objet pour stocker toutes les données
    var formData = {
        civilite: civilite,
        nom: nom,
        adresse: adresse,
        postal: postal,
        localite: localite,
        pays: pays.value,
        plateformes: plateformes,
        applications: appsSelected
    };

    // Stocker dans Local Storage
    localStorage.setItem("formulaireClient", JSON.stringify(formData));

    alert("Les données ont été enregistrées dans le Local Storage !");
}

// Question 7

function RecupererLocalStorage() {
    // Récupérer les données depuis Local Storage
    var formDataJSON = localStorage.getItem("formulaireClient");

    if (!formDataJSON) {
        alert("Aucune donnée enregistrée dans le Local Storage.");
        return;
    }

    // Convertir le JSON en objet
    var formData = JSON.parse(formDataJSON);

    // Remplir les champs du formulaire
    document.getElementById("C1").value = formData.nom;
    document.getElementById("C2").value = formData.adresse;
    document.getElementById("C3").value = formData.postal;
    document.getElementById("C4").value = formData.localite;
    document.getElementById("lepays").value = formData.pays;

    // Civilité
    var civiliteElems = document.getElementsByName("civilite");
    for (var i = 0; i < civiliteElems.length; i++) {
        civiliteElems[i].checked = (civiliteElems[i].value === formData.civilite);
    }

    // Plateformes
    var materielElems = document.getElementsByName("materiel");
    for (var i = 0; i < materielElems.length; i++) {
        materielElems[i].checked = formData.plateformes.includes(materielElems[i].value);
    }

    // Applications
    var applications = document.getElementsByName("applications")[0];
    for (var i = 0; i < applications.options.length; i++) {
        applications.options[i].selected = formData.applications.includes(applications.options[i].value);
    }

    alert("Les données ont été récupérées et affichées dans le formulaire !");
}




