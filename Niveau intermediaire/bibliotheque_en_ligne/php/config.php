<?php
$host = "localhost";  // ou 127.0.0.1
$user = "root";       // par défaut (si tu n’as pas changé le mot de passe dans phpMyAdmin)
$password = "";       // vide par défaut
$dbname = "bibliotheque_projet_semaine_6";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>
