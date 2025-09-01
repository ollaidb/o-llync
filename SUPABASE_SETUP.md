# Configuration Supabase pour O-Lync

Ce guide vous explique comment configurer Supabase pour l'application O-Lync.

## 🚀 Étapes de Configuration

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez votre URL et vos clés API

### 2. Configurer l'Authentification

1. Dans votre dashboard Supabase, allez dans **Authentication > Settings**
2. Configurez les providers OAuth :
   - **Google** : Ajoutez votre Client ID et Client Secret
   - **Apple** : Ajoutez votre Client ID et Client Secret
3. Configurez les URLs de redirection :
   - `http://localhost:3000/auth/callback` (développement)
   - `https://votre-domaine.com/auth/callback` (production)

### 3. Créer les Tables

1. Allez dans **SQL Editor**
2. Copiez et exécutez le contenu du fichier `supabase-schema.sql`
3. Cela créera toutes les tables nécessaires avec les politiques de sécurité

### 4. Configurer les Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet :

```env
REACT_APP_SUPABASE_URL=https://abmtxvyycskskmnmlniq.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFibXR4dnl5Y3Nsc2ttbm1sbmlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyOTAyNDYsImV4cCI6MjA2Mzg2NjI0Nn0.oUz9VQxd5waFJ6Hoj1c5AcvrcqnqYnGYa6iMTUOYumU
```

### 5. Configurer le Storage (Optionnel)

Si vous voulez gérer l'upload de fichiers :

1. Allez dans **Storage**
2. Créez un bucket `announcements` avec les politiques suivantes :

```sql
-- Politique pour permettre l'upload d'images d'annonces
CREATE POLICY "Users can upload announcement images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'announcements' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Politique pour permettre la lecture d'images d'annonces
CREATE POLICY "Anyone can view announcement images" ON storage.objects
  FOR SELECT USING (bucket_id = 'announcements');
```

## 📊 Structure des Tables

### Profiles
- Informations utilisateur (nom, email, avatar, bio, etc.)
- Liens sociaux et paramètres de visibilité

### Announcements
- Annonces simples et projets
- Catégories, compétences, rémunération
- Statistiques (vues, likes, candidatures)

### Project Roles
- Rôles pour les annonces de type "projet"
- Statuts (disponible/occupé)
- Exigences et rémunération

### Applications
- Candidatures aux annonces
- Messages et statuts

### Likes & Favorites
- Système de likes et favoris
- Relations utilisateur-annonce

### Conversations & Messages
- Messagerie privée
- Support multimédia

### Notifications
- Notifications en temps réel
- Différents types (message, candidature, like, etc.)

## 🔐 Sécurité

Le schéma inclut :
- **Row Level Security (RLS)** activé sur toutes les tables
- **Politiques de sécurité** pour contrôler l'accès aux données
- **Triggers** pour maintenir la cohérence des données
- **Index** pour optimiser les performances

## 🚀 Fonctionnalités Disponibles

### Authentification
- ✅ Connexion/Inscription par email
- ✅ OAuth Google et Apple
- ✅ Gestion des sessions
- ✅ Création automatique de profil

### Annonces
- ✅ CRUD complet
- ✅ Recherche et filtres
- ✅ Système de likes/favoris
- ✅ Statistiques

### Messagerie
- ✅ Conversations privées
- ✅ Messages multimédia
- ✅ Notifications en temps réel

### Applications
- ✅ Système de candidature
- ✅ Gestion des statuts
- ✅ Notifications

## 🔧 Développement

### Commandes Utiles

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm start

# Build pour production
npm run build
```

### Variables d'Environnement

| Variable | Description | Exemple |
|----------|-------------|---------|
| `REACT_APP_SUPABASE_URL` | URL de votre projet Supabase | `https://xxx.supabase.co` |
| `REACT_APP_SUPABASE_ANON_KEY` | Clé anonyme Supabase | `eyJ...` |

## 🐛 Dépannage

### Erreurs Courantes

1. **Erreur de CORS** : Vérifiez les URLs de redirection dans Supabase
2. **Erreur de politique RLS** : Vérifiez que les politiques sont bien créées
3. **Erreur de connexion** : Vérifiez vos clés API

### Logs

Activez les logs dans Supabase :
1. Allez dans **Settings > Logs**
2. Configurez les niveaux de log souhaités

## 📱 Production

Pour déployer en production :

1. Configurez les URLs de redirection dans Supabase
2. Mettez à jour les variables d'environnement
3. Configurez un domaine personnalisé si nécessaire
4. Activez les notifications push (optionnel)

## 🔗 Liens Utiles

- [Documentation Supabase](https://supabase.com/docs)
- [Guide d'authentification](https://supabase.com/docs/guides/auth)
- [Guide de sécurité](https://supabase.com/docs/guides/auth/row-level-security)
- [API Reference](https://supabase.com/docs/reference/javascript)
