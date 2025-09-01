# O-Lync - Plateforme de Mise en Relation pour Créateurs de Contenu

O-Lync est une application moderne de mise en relation dédiée à la création de contenu, conçue pour connecter créateurs, influenceurs, freelances créatifs, étudiants et spectateurs actifs qui veulent se lancer dans la création.

## 🚀 Concept

O-Lync transforme un besoin précis (filmer un vlog, faire des photos, monter une vidéo, écrire un script, trouver un figurant, réunir une équipe) en annonce structurée, puis fait matcher cette annonce avec des profils proches, disponibles et pertinents.

### 📋 Formats d'Annonces

1. **Annonce simple** : Demande ou offre ponctuelle
2. **Annonce "projet"** : Recrutement de plusieurs rôles au sein d'un même projet, avec postes à pourvoir, candidatures par rôle et statut "occupé / disponible" affiché en temps réel

### 🧭 Navigation

- **Création** → Photo/Vidéo
- **Service** → Éditer/Copyright
- **Figurant** → Modèle/Personnage
- **Projet** → Collaboration/Association

## 🎨 Design System

L'application utilise un système de design cohérent avec :
- **Palette de couleurs OKLCH** : Couleurs modernes et accessibles
- **Typographie** : Roboto (sans-serif), Playfair Display (serif), Fira Code (monospace)
- **Composants réutilisables** : Boutons, cartes, inputs, badges, etc.
- **Thème adaptatif** : Support du mode sombre/clair

## 🛠️ Technologies

- **Frontend** : React 18 + TypeScript
- **Styling** : Tailwind CSS avec configuration personnalisée
- **Routing** : React Router v6
- **Icônes** : Lucide React
- **Utilitaires** : clsx + tailwind-merge

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd o-lync-app
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 🏗️ Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── ui/             # Composants UI de base
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Badge.tsx
│   ├── Header.tsx      # En-tête de l'application
│   ├── AnnouncementCard.tsx  # Carte d'annonce
│   └── UserCard.tsx    # Carte utilisateur
├── pages/              # Pages de l'application
│   ├── Home.tsx        # Page d'accueil
│   └── Discover.tsx    # Page de découverte des annonces
├── types/              # Types TypeScript
│   └── index.ts
├── utils/              # Utilitaires
│   └── cn.ts           # Fonction de combinaison de classes
├── App.tsx             # Composant principal
├── index.tsx           # Point d'entrée
└── index.css           # Styles globaux
```

## 🎯 Fonctionnalités Implémentées

### ✅ Page d'Accueil
- Section hero avec présentation d'O-Lync
- Catégories principales (Création, Service, Figurant, Projet)
- Annonces récentes avec aperçu
- Statistiques de la communauté
- Appel à l'action pour l'inscription

### ✅ Page de Découverte
- Recherche d'annonces par titre, description, compétences
- Filtres par catégories et types de rémunération
- Affichage en grille ou liste
- Cartes d'annonces avec actions (J'aime, Sauvegarder, Partager, Candidater, Message)

### ✅ Page de Recherche Avancée
- Barre de recherche avec mots-clés et localisation
- Filtres avancés (catégorie, rémunération, période, tri)
- Filtres supplémentaires (urgent, rayon de recherche)
- Affichage des résultats avec statistiques
- Bouton "Voir plus" pour pagination

### ✅ Page de Catégorie Création
- Sous-catégories (Photo, Vidéo, Montage, VFX)
- Statistiques de la catégorie
- Filtrage par sous-catégorie
- Affichage des annonces de la catégorie

### ✅ Page de Détail d'Annonce
- Informations complètes de l'annonce
- Profil de l'utilisateur qui a publié
- Rôles de projet avec statuts (disponible/occupé)
- Actions (Candidater, Contacter)
- Statistiques (vues, likes, candidatures)
- Médias associés

### ✅ Page de Publication d'Annonce
- Formulaire multi-étapes (3 étapes)
- Choix du type d'annonce (simple/projet)
- Gestion des catégories et sous-catégories
- Ajout de compétences et tags
- Upload de médias
- Gestion des rôles de projet
- Validation des étapes

### ✅ Composants UI
- Boutons avec variantes (primary, secondary, ghost, destructive, success, warning)
- Cartes avec header, content, footer
- Inputs avec labels et gestion d'erreurs
- Badges pour catégories et statuts
- Header responsive avec navigation et recherche

### ✅ Design System
- Variables CSS personnalisées (OKLCH)
- Support du mode sombre
- Typographie cohérente
- Espacement et ombres standardisés

## 🔮 Fonctionnalités à Développer

- [ ] **Authentification** : Système de connexion/inscription
- [ ] **Profils utilisateurs** : Création et édition de profils publics/privés
- [ ] **Messagerie** : Chat 1-to-1 avec échange de médias
- [ ] **Candidatures** : Système de candidature aux annonces
- [ ] **Notifications** : Système de notifications push
- [ ] **Géolocalisation** : Intégration Google Maps avec rayon de recherche
- [ ] **Système de notation** : Notes et avis utilisateurs
- [ ] **Intégration réseaux sociaux** : Connexion avec Instagram, TikTok, etc.
- [ ] **Publication d'annonces** : Formulaire de création d'annonces
- [ ] **Gestion des projets** : Interface pour les annonces multi-rôles

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `src/index.css` avec des variables CSS OKLCH :
- `--primary` : Couleur principale de l'application
- `--secondary` : Couleur secondaire
- `--accent` : Couleur d'accent
- `--success` : Couleur de succès
- `--warning` : Couleur d'avertissement
- `--destructive` : Couleur de destruction
- `--background` : Couleur de fond
- `--foreground` : Couleur de texte

### Thème Sombre
Le thème sombre est automatiquement appliqué avec la classe `.dark` sur l'élément `html`.

## 📱 Responsive Design

L'application est entièrement responsive avec :
- **Mobile First** : Design optimisé pour mobile
- **Breakpoints** : sm (640px), md (768px), lg (1024px), xl (1280px)
- **Navigation mobile** : Menu hamburger pour les petits écrans
- **Recherche adaptative** : Barre de recherche dans le header desktop et mobile

## 🚀 Déploiement

### Build de Production
```bash
npm run build
```

### Variables d'Environnement
Créer un fichier `.env` pour les variables d'environnement :
```env
REACT_APP_API_URL=your-api-url
REACT_APP_GOOGLE_MAPS_KEY=your-google-maps-key
REACT_APP_ENVIRONMENT=production
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :
- 📧 Email : support@o-lync.com
- 💬 Discord : [Serveur O-Lync](https://discord.gg/o-lync)
- 📖 Documentation : [docs.o-lync.com](https://docs.o-lync.com)

---

**O-Lync** - Transformez vos idées en collaborations concrètes ✨
