
# 🤖 AI Maintenance Log - Soudou Baaba

Ce fichier est destiné à moi-même (l'IA) pour assurer la cohérence et le respect des contraintes lors des futures modifications. Je dois le lire avant chaque modification.

## 📝 État actuel des fonctionnalités (v6)

### 1. Planning Voyages (`TripsView`)
*   **Fonctionnalité :** Les agents gèrent entièrement les créneaux horaires.
*   **Détails (Mise à jour v6) :**
    *   **Cartes Horaires :** Plus d'heures par défaut. Les agents ajoutent des heures (ex: "07:30").
    *   **Interaction :** Un clic sur une carte horaire ouvre directement le modal de configuration (Programmation du voyage).
    *   **Gestion de Date :** Ajout d'un sélecteur de date en haut. Les cartes affichent le nombre de passagers pour cette date spécifique.
    *   **Migration Passagers :** Si des billets ont été vendus sur un créneau "non configuré" (SLOT-date-heure), ils sont automatiquement rattachés au voyage "TRP-..." lors de sa configuration. Les passagers ne sont jamais perdus.
    *   **Modification :** Les cartes horaires sont modifiables (icône crayon) et supprimables (icône poubelle). La mention "Tous les jours" a été retirée.

### 2. Billetterie (`TicketingView`)
*   **Fonctionnalité :** Modification avancée des billets dans l'historique.
*   **Détails :**
    *   Le modal d'édition permet de modifier la **Date** et l'**Heure** du voyage.
    *   **Logique critique :** Lors de la sauvegarde, si la date ou l'heure change, le `tripId` est mis à jour vers le format standard `SLOT-{Date}-{Heure}`.

### 3. Rapports (`ReportsView`)
*   **Fonctionnalité :** Séparation des flux financiers.
*   **Détails :**
    *   Affichage en 3 colonnes distinctes pour Billetterie et Colis : Espèces, Orange Money, Moov Money.

## ⚠️ Contraintes Strictes (DO NOT TOUCH)

1.  **Ne pas modifier la logique de Login.** Les utilisateurs sont stockés dans le `localStorage`.
2.  **Ne pas supprimer la gestion `localStorage`.**
3.  **Ne pas altérer le style visuel global.** (Thème sombre, Tailwind, arrondis prononcés).
4.  **Ne pas modifier les imports.**

## 🔄 Historique des Modifications

*   **v4 :** Interface de base.
*   **v5 :** Ajout modes paiement (CASH/OM/MOOV), modif date billet, rapports détaillés.
*   **v6 :** Refonte Planning (Cartes agents, calendrier, migration billets, suppression auto-heures).
