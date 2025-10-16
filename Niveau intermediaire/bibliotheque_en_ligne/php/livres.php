<?php
include 'config.php';

try {
    $stmt = $pdo->query("SELECT * FROM livres");
    $livres = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($livres);  // on renvoie en JSON pour tester facilement
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
