<?php
echo "Bonjour, monde !";
?>

<?php
$nom = "César"; // variable pour stocker le nom
$age = 24;      // variable pour stocker l'âge

// Affichage des variables dans une phrase
echo "Je m'appelle $nom et j'ai $age ans.<br>";
?>

<?php
$annee_actuelle = date("Y");       // récupère l'année actuelle
$annee_naissance = $annee_actuelle - $age;

echo "Je suis né(e) en $annee_naissance.<br>";
?>


<?php
if ($age >= 18) {
    echo "$nom est majeur.<br>";
} else {
    echo "$nom est mineur.<br>";
}
?>


<?php
for ($i = 1; $i <= 10; $i++) {
    echo $i . " ";
}
echo "<br>";
?>


<?php
function somme($a, $b) {
    return $a + $b;
}

echo "La somme de 5 et 7 est : " . somme(5, 7) . "<br>";
?>


<?php
function genererTableau($personnes) {
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Nom</th><th>Âge</th></tr>";

    foreach ($personnes as $nom => $age) {
        echo "<tr><td>$nom</td><td>$age</td></tr>";
    }

    echo "</table><br>";
}

$personnes = [
    "Alice" => 22,
    "Bob" => 25,
    "César" => 24
];

genererTableau($personnes);
?>

<?php
$fichier = fopen("monfichier.txt", "w");  // "w" = write (écriture)
fwrite($fichier, "Ceci est un message dans le fichier.");
fclose($fichier);

echo "Fichier créé et message écrit avec succès.<br>";
?>

<?php
$fichier = fopen("monfichier.txt", "r");  // "r" = read (lecture)
$contenu = fread($fichier, filesize("monfichier.txt"));
fclose($fichier);

echo "Contenu du fichier : " . $contenu . "<br>";
?>
