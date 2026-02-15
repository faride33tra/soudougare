# Structure Modulaire du Projet

Le projet a été refactorisé en une architecture modulaire pour améliorer la maintenabilité et la scalabilité.

## 📁 Structure des Répertoires

```
src/
├── components/
│   ├── common/                 # Composants réutilisables
│   │   ├── Modal.tsx
│   │   ├── StatCard.tsx
│   │   ├── PaymentSelector.tsx
│   │   └── index.ts
│   ├── auth/                   # Composants d'authentification
│   │   ├── LoginView.tsx
│   │   ├── StationSelector.tsx
│   │   └── index.ts
│   ├── views/                  # Vues principales
│   │   ├── DashboardView.tsx
│   │   ├── FleetView.tsx
│   │   ├── RoutesView.tsx
│   │   ├── TripsView.tsx       # Planning des voyages
│   │   ├── TicketingView.tsx   # Vente des billets
│   │   ├── ParcelsView.tsx     # Gestion des colis
│   │   ├── UsersView.tsx       # Gestion des utilisateurs
│   │   ├── ReportsView.tsx     # Rapports & analyses
│   │   └── index.ts
│   └── index.ts
├── utils/
│   └── constants.ts            # Constantes et données initiales
├── App.tsx                     # Composant principal (routeur)
├── index.tsx                   # Point d'entrée React
├── index.css                   # Styles globaux
└── types.ts                    # Définitions TypeScript
```

## 📦 Modules

### Composants Communs (`components/common/`)
- **Modal.tsx** : Composant modal réutilisable
- **StatCard.tsx** : Carte statistique avec icône
- **PaymentSelector.tsx** : Sélecteur de mode de paiement

### Authentification (`components/auth/`)
- **LoginView.tsx** : Formulaire de connexion
- **StationSelector.tsx** : Sélection de la station pour les admins

### Vues Métier (`components/views/`)
- **DashboardView.tsx** : Tableau de bord avec statistiques
- **FleetView.tsx** : Gestion des bus et chauffeurs
- **RoutesView.tsx** : Configuration des lignes et tarifs
- **TripsView.tsx** : Programmation des voyages etgestion des horaires
- **TicketingView.tsx** : Vente de billets avec gestion d'historique
- **ParcelsView.tsx** : Gestion du fret
- **UsersView.tsx** : Gestion des utilisateurs et leurs droits
- **ReportsView.tsx** : Rapport financier et statistiques

## 🔄 Flux de Données

Le composant principal `App.tsx` gère l'état global et passe les données en props aux vues. 
Chaque vue gère son propre état local si nécessaire.

```
App.tsx (État global & Routage)
  ├── LoginView (Authentification)
  ├── StationSelector (Sélection station)
  └── [Vues métier]
      ├── DashboardView
      ├── FleetView
      ├── RoutesView
      ├── TripsView
      ├── TicketingView
      ├── ParcelsView
      ├── UsersView
      └── ReportsView
```

## 🎯 Avantages de la Structure Modulaire

✅ **Maintenabilité** : Chaque composant a une responsabilité unique
✅ **Réutilisabilité** : Les composants communs peuvent être utilisés partout
✅ **Scalabilité** : Facile d'ajouter de nouvelles fonctionnalités
✅ **Testabilité** : Chaque module peut être testé indépendamment
✅ **Performance** : Code-splitting et lazy loading possibles

## 🚀 Comment Ajouter une Nouvelle Fonctionnalité

1. **Créer un nouveau fichier** dans `src/components/views/`
2. **Importer les dépendances** (types, icônes, composants communs)
3. **Implémenter le composant** avec son interface props
4. **Exporter** dans `src/components/views/index.ts`
5. **Ajouter la route** dans `App.tsx`

## 📦 Dépendances Principales

- **React** : Framework UI
- **TypeScript** : Typage statique
- **Tailwind CSS** : Styles utilitaires
- **Lucide React** : Icônes SVG
- **Vite** : Bundler rapide
