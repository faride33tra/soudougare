# Logiciel de gestion pour une société de transport : billetterie et expédition de colis

## Guide d'Hébergement Local (XAMPP + MySQL)

Ce guide présente les étapes pour héberger localement l'interface et préparer une base de données MySQL.

## 1. Installation XAMPP

1. Téléchargez et installez **XAMPP**.
2. Lancez **Apache** et **MySQL** via le panneau de contrôle XAMPP.

## 2. Déploiement des Fichiers

1. Naviguez vers `C:\xampp\htdocs` (ou `/Applications/XAMPP/htdocs`).
2. Créez un dossier nommé `soudou_baaba`.
3. Dans le projet, installez les dépendances et générez le bundle avec `npm install` puis `npm run build`.
4. Copiez le contenu du dossier `dist` dans `C:\xampp\htdocs\soudou_baaba`.

## 3. Base de Données (MySQL)

1. Allez sur `http://localhost/phpmyadmin`.
2. Créez une base de données nommée `soudou_baaba_db`.
3. Importez ou créez les tables suivantes : `tickets`, `parcels`, `trips`, `users`, `routes`.

**Remarque :** l'application actuelle conserve ses données dans le navigateur avec `localStorage`. La connexion à MySQL nécessite un backend, qui n'est pas inclus dans le projet.

## 4. Accès

L'application sera accessible sur `http://localhost/soudou_baaba`.

---
*Note : Pour l'hébergement local, assurez-vous que les ports 80 (Apache) et 3306 (MySQL) ne sont pas bloqués par un pare-feu.*

## Licence

Propriétaire : faride33tra
