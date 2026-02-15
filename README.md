
# 🚀 Guide d'Hébergement Local (XAMPP + MySQL)

Ce guide explique comment transformer cette interface React en une application complète connectée à une base de données MySQL locale.

## 1. Installation XAMPP
1. Téléchargez et installez **XAMPP**.
2. Lancez **Apache** et **MySQL** via le panneau de contrôle XAMPP.

## 2. Déploiement des Fichiers
1. Naviguez vers `C:\xampp\htdocs` (ou `/Applications/XAMPP/htdocs`).
2. Créez un dossier nommé `soudou_baaba`.
3. Placez votre fichier `index.html` et le bundle JS (après build) dedans.
   *Note : Pour un usage direct en développement, vous pouvez simplement copier le code source, mais l'usage de fichiers `.php` est nécessaire pour la base de données.*

## 3. Base de Données (MySQL)
1. Allez sur `http://localhost/phpmyadmin`.
2. Créez une base de données nommée `soudou_baaba_db`.
3. Importez ou créez les tables suivantes : `tickets`, `parcels`, `trips`, `users`, `routes`.

## 4. Connexion PHP (Le "Pont")
Créez un fichier `api.php` dans le dossier `soudou_baaba` :

```php
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "soudou_baaba_db");

if ($conn->connect_error) {
    die(json_encode(["error" => "Connexion échouée"]));
}

// Exemple pour récupérer les tickets
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'get_tickets') {
    $result = $conn->query("SELECT * FROM tickets");
    echo json_encode($result->fetch_all(MYSQLI_ASSOC));
}

// Exemple pour enregistrer un ticket
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_GET['action'] === 'save_ticket') {
    $data = json_decode(file_get_contents("php://input"));
    $stmt = $conn->prepare("INSERT INTO tickets (passengerName, cnib, seatNumber, price) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssii", $data->name, $data->cnib, $data->seat, $data->price);
    $stmt->execute();
    echo json_encode(["status" => "success"]);
}
?>
```

## 5. Synchronisation Frontend
Dans `App.tsx`, remplacez les appels `localStorage` par des appels `fetch` :

```javascript
// Exemple de remplacement
const saveTicketToDB = async (ticket) => {
  await fetch('http://localhost/soudou_baaba/api.php?action=save_ticket', {
    method: 'POST',
    body: JSON.stringify(ticket)
  });
};
```

## 6. Accès
L'application sera accessible sur `http://localhost/soudou_baaba`.

---
*Note : Pour la production locale, assurez-vous que les ports 80 (Apache) et 3306 (MySQL) ne sont pas bloqués par un pare-feu.*
