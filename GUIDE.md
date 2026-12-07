# 📘 Guide Complet - Relivio

**Guide pas à pas pour utiliser Relivio - Release & Debt Manager**

---

## 📋 Table des matières

1. [Introduction](#-introduction)
2. [Installation et démarrage](#-installation-et-démarrage)
3. [Premiers pas](#-premiers-pas)
4. [Navigation](#-navigation)
5. [Module Release Management](#-module-release-management)
6. [Module Dette Technique](#-module-dette-technique)
7. [Outils et fonctionnalités](#-outils-et-fonctionnalités)
8. [Configuration](#-configuration)
9. [Déploiement](#-déploiement)
10. [Dépannage](#-dépannage)

---

## 🎯 Introduction

### Qu'est-ce que Relivio ?

Relivio est une plateforme DevOps complète qui unifie :
- **Release Management** : Gestion du cycle de vie des releases
- **Dette Technique** : Suivi des migrations d'applications

### À qui s'adresse Relivio ?

- **Release Managers** : Piloter les releases et déploiements
- **DevOps Engineers** : Monitorer les environnements
- **Développeurs** : Suivre l'état des applications
- **Managers** : Avoir une vue d'ensemble des projets

---

## 🚀 Installation et démarrage

### Prérequis

- Node.js 18+ installé
- npm 9+ ou yarn 1.22+
- Git installé

### Étape 1 : Cloner le repository

```bash
git clone https://github.com/votre-org/relivio.git
cd relivio
```

### Étape 2 : Installer les dépendances

```bash
npm install
```

### Étape 3 : Configurer les variables d'environnement (optionnel)

Créez un fichier `.env` à la racine :

```bash
# Configuration GitLab (optionnel)
VITE_GITLAB_URL=https://gitlab.example.com
VITE_GITLAB_TOKEN=your-token

# Configuration GitHub (optionnel)
VITE_GITHUB_TOKEN=your-token

# Configuration IA (optionnel)
VITE_OPENAI_API_KEY=your-key
VITE_ANTHROPIC_API_KEY=your-key
```

### Étape 4 : Lancer l'application en développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

### Étape 5 : Build de production

```bash
npm run build
```

Les fichiers seront générés dans le dossier `dist/`

---

## 👋 Premiers pas

### Première connexion

1. Ouvrez votre navigateur sur `http://localhost:3000`
2. Vous verrez la page de connexion
3. Sélectionnez votre profil :
   - **Jean Dupont** (Administrateur)
   - **Marie Martin** (Utilisateur)
4. Cliquez sur "Se connecter"

### Découverte de l'interface

L'interface se compose de :

1. **Sidebar gauche** : Navigation principale
2. **Header** : Titre de la vue actuelle + actions
3. **Zone de contenu** : Affichage de la vue sélectionnée

---

## 🧭 Navigation

### Structure de la sidebar

La sidebar est organisée en 5 sections :

#### 🚀 Release Management
- **Dashboard** : Vue d'ensemble des releases
- **Releases** : Liste complète des releases
- **Registry Versions** : Versions par environnement
- **Planning** : Calendrier des déploiements
- **Équipes** : Gestion des équipes

#### 📦 Dette Technique
- **Vue d'ensemble** : Dashboard migration
- **Applications** : Applications à migrer
- **Environnements** : Monitoring temps réel
- **Progression** : Suivi de l'avancement
- **Calendrier** : Planning de migration
- **Prédictions** : Estimations IA
- **Rapports** : Analyses et exports

#### 🔧 Outils
- **Assistant IA** : Chatbot intelligent
- **Notifications** : Configuration des alertes
- **Jira** : Intégration tickets
- **Import/Export** : Gestion des données

#### 👤 Personnel
- **Mon profil** : Informations et préférences
- **Mes connexions Git** : GitLab/GitHub
- **Mon assistant IA** : Configuration LLM

#### 🔐 Administration (Admin uniquement)
- **Administration** : Gestion des utilisateurs

### Sidebar adaptative

**Mode ouvert (256px)** :
- Affiche tous les labels et icônes
- Sections repliables
- Navigation complète

**Mode fermé (80px)** :
- Affiche uniquement les icônes
- Tooltips au survol
- Accès rapide aux vues principales

**Basculer entre les modes** :
- Cliquez sur le bouton ☰ (hamburger) en haut à gauche
- Ou utilisez le raccourci `Ctrl + F`

---

## 🚀 Module Release Management

### Dashboard Release

**Accès** : Sidebar → Release Management → Dashboard

**Fonctionnalités** :
- KPIs en temps réel (releases, taux de succès, temps moyen)
- Releases en cours avec statut
- Équipe on-call 24/7
- Prochains déploiements
- Santé des services

**Utilisation** :
1. Consultez les KPIs en haut de page
2. Vérifiez les releases en cours
3. Identifiez l'équipe on-call
4. Planifiez les prochains déploiements

### Gestion des Releases

**Accès** : Sidebar → Release Management → Releases

**Fonctionnalités** :
- Liste filtrable des releases
- Vue détaillée de chaque release
- Pipeline de déploiement (DEV → STAGING → PREPROD → PROD)
- Workflow d'approbation
- Tickets Jira liés

**Utilisation** :

#### Voir la liste des releases
1. Utilisez les filtres en haut (statut, priorité)
2. Cliquez sur une release pour voir les détails

#### Créer une nouvelle release
1. Cliquez sur "Nouvelle release"
2. Remplissez les informations :
   - Version (ex: v2.5.0)
   - Nom
   - Description
   - Priorité (critical, high, medium, low)
   - Équipes impliquées
   - Date prévue
3. Ajoutez les features et fixes
4. Sauvegardez

#### Suivre le pipeline de déploiement
1. Ouvrez une release
2. Consultez la section "Pipeline de déploiement"
3. Vérifiez le statut de chaque environnement
4. Validez les approbations nécessaires

### Registry des Versions

**Accès** : Sidebar → Release Management → Registry Versions

**Fonctionnalités** :
- Tableau des versions par environnement
- Santé de chaque service
- Dépendances entre services
- Comparaison des versions

**Utilisation** :
1. Consultez le tableau des versions
2. Identifiez les services avec des versions différentes entre environnements
3. Vérifiez la santé des services
4. Analysez les dépendances

### Planning des Releases

**Accès** : Sidebar → Release Management → Planning

**Fonctionnalités** :
- Calendrier mensuel
- Types d'événements (release, hotfix, maintenance, rollback)
- Modal de détails
- Liste des événements à venir

**Utilisation** :
1. Naviguez entre les mois avec les flèches
2. Cliquez sur un événement pour voir les détails
3. Planifiez de nouveaux déploiements
4. Gérez les fenêtres de maintenance

### Gestion des Équipes

**Accès** : Sidebar → Release Management → Équipes

**Fonctionnalités** :
- Équipe on-call 24/7
- Organisation par équipes
- Rôles et responsabilités
- Contact direct

**Utilisation** :
1. Consultez l'équipe on-call en haut
2. Parcourez les équipes par département
3. Contactez directement un membre
4. Vérifiez les rôles et responsabilités

---

## 📦 Module Dette Technique

### Vue d'ensemble

**Accès** : Sidebar → Dette Technique → Vue d'ensemble

**Fonctionnalités** :
- Statistiques globales
- Progression par application
- Alertes et problèmes
- Historique des événements

**Utilisation** :
1. Consultez les statistiques en haut
2. Vérifiez la barre de progression globale
3. Identifiez les applications critiques
4. Consultez les alertes Helm

### Gestion des Applications

**Accès** : Sidebar → Dette Technique → Applications

**Fonctionnalités** :
- Liste des applications à migrer
- Détail de chaque application
- Monitoring des environnements
- Charts Helm

**Utilisation** :

#### Voir la liste
1. Parcourez les applications
2. Utilisez les filtres si nécessaire
3. Cliquez sur une application pour voir les détails

#### Ajouter une application personnelle
1. Cliquez sur "Ajouter une application"
2. Remplissez :
   - Nom
   - Description
   - Équipe
   - Criticité
3. Cliquez sur "Ajouter"

#### Voir les détails d'une application
1. Cliquez sur une application
2. Consultez les onglets :
   - **Environnements** : État des déploiements
   - **Charts Helm** : Vérification des ressources
   - **Historique** : Timeline des événements

### Monitoring des Environnements

**Accès** : Sidebar → Dette Technique → Environnements

**Fonctionnalités** :
- État en temps réel
- Statut des pods
- Détection d'incidents
- Filtrage par environnement

**Utilisation** :
1. Sélectionnez un environnement (DEV, STAGING, PREPROD, PROD)
2. Consultez les statistiques
3. Vérifiez l'état des déploiements
4. Identifiez les incidents

### Suivi de la Progression

**Accès** : Sidebar → Dette Technique → Progression

**Fonctionnalités** :
- Pipeline de migration en 6 phases
- Barres de progression
- Calendrier prévisionnel
- Statistiques globales

**Utilisation** :
1. Consultez la progression globale
2. Vérifiez le pipeline de migration
3. Analysez le calendrier prévisionnel
4. Identifiez les retards

### Calendrier de Migration

**Accès** : Sidebar → Dette Technique → Calendrier

**Fonctionnalités** :
- Vue calendrier mensuel
- Timeline des migrations
- Gestion des dépendances
- Code couleur par statut

**Utilisation** :
1. Naviguez entre les mois
2. Cliquez sur un événement pour voir les détails
3. Planifiez les migrations
4. Gérez les dépendances

### Prédictions IA

**Accès** : Sidebar → Dette Technique → Prédictions

**Fonctionnalités** :
- Estimation de la durée restante
- Analyse des facteurs de risque
- Score de confiance
- Recommandations

**Utilisation** :
1. Cliquez sur "Lancer l'analyse"
2. Attendez l'analyse (2-3 secondes)
3. Consultez les prédictions par application
4. Analysez les facteurs de risque
5. Suivez les recommandations

### Rapports

**Accès** : Sidebar → Dette Technique → Rapports

**Fonctionnalités** :
- Génération de rapports PDF, Excel, CSV
- Aperçu avec statistiques
- Sélection de période
- Export automatique

**Utilisation** :
1. Sélectionnez le format (PDF, Excel, CSV)
2. Choisissez la période
3. Cliquez sur "Générer le rapport"
4. Téléchargez le fichier

---

## 🔧 Outils et fonctionnalités

### Assistant IA

**Accès** : Sidebar → Outils → Assistant IA

**Fonctionnalités** :
- Chatbot intelligent
- Réponses contextuelles
- Analyse de la migration
- Recommandations

**Utilisation** :
1. Posez une question dans la zone de texte
2. Utilisez les suggestions rapides
3. Consultez les réponses de l'IA
4. Exemples de questions :
   - "État de la migration"
   - "Applications bloquées"
   - "Charts Helm"
   - "Environnements"

### Notifications

**Accès** : Sidebar → Outils → Notifications

**Fonctionnalités** :
- Configuration de webhooks
- Alertes Slack, Teams, Email
- Événements configurables
- Test de connexion

**Utilisation** :

#### Ajouter une notification
1. Cliquez sur "Ajouter une notification"
2. Sélectionnez le type (Slack, Teams, Email)
3. Entrez le nom et l'URL
4. Sélectionnez les événements :
   - Application bloquée
   - Migration terminée
   - Erreur chart Helm
   - Échéance proche
   - Résumé quotidien
5. Cliquez sur "Ajouter"

#### Tester une notification
1. Cliquez sur "Tester" à côté d'une notification
2. Vérifiez que le message est reçu

### Intégration Jira

**Accès** : Sidebar → Outils → Jira

**Fonctionnalités** :
- Configuration de la connexion
- Synchronisation des tickets
- Affichage des tickets liés
- Création de nouveaux tickets

**Utilisation** :

#### Configurer Jira
1. Cliquez sur "Configuration"
2. Entrez :
   - URL Jira
   - Clé du projet
   - Email
   - Token API
3. Cliquez sur "Connecter"

#### Voir les tickets
1. Consultez la liste des tickets
2. Filtrez par statut
3. Cliquez sur un ticket pour voir les détails

### Import/Export

**Accès** : Sidebar → Outils → Import/Export

**Fonctionnalités** :
- Export JSON ou CSV
- Import JSON ou CSV
- Validation automatique
- Mapping intelligent

**Utilisation** :

#### Exporter
1. Sélectionnez le format (JSON ou CSV)
2. Cliquez sur "Exporter X applications"
3. Le fichier se télécharge automatiquement

#### Importer
1. Sélectionnez le format (JSON ou CSV)
2. Cliquez sur "Choisir un fichier"
3. Sélectionnez votre fichier
4. L'application valide et importe les données

**Format CSV attendu** :
```csv
ID,Nom,Description,Équipe,Source,Cible,Statut,Progression,Criticité,Échéance
app-1,mon-application,Description,Platform,K8s 1.24,OCP 4.14,in_progress,50,high,2026-02-01
```

---

## ⚙️ Configuration

### Mon profil

**Accès** : Sidebar → Personnel → Mon profil

**Fonctionnalités** :
- Modification des informations personnelles
- Préférences (thème, langue, notifications)

**Utilisation** :
1. Cliquez sur "Modifier"
2. Changez vos informations
3. Cliquez sur "Sauvegarder"

### Mes connexions Git

**Accès** : Sidebar → Personnel → Mes connexions Git

**Fonctionnalités** :
- Configuration GitLab/GitHub
- Tokens d'accès personnels
- Test de connexion

**Utilisation** :

#### Ajouter une connexion
1. Cliquez sur "Ajouter une connexion Git"
2. Sélectionnez le provider (GitLab ou GitHub)
3. Entrez :
   - URL
   - Token d'accès
   - Organisation
4. Cliquez sur "Ajouter"

#### Tester une connexion
1. Cliquez sur "Tester"
2. Vérifiez que la connexion est établie

### Mon assistant IA

**Accès** : Sidebar → Personnel → Mon assistant IA

**Fonctionnalités** :
- Configuration du modèle LLM
- Choix du provider (OpenAI, Anthropic, Ollama)
- Paramètres (température, max tokens)
- Test de l'assistant

**Utilisation** :

#### Configurer l'IA
1. Sélectionnez le provider
2. Choisissez le modèle
3. Entrez votre clé API
4. Ajustez les paramètres :
   - Température (0 = précis, 1 = créatif)
   - Tokens maximum
5. Cliquez sur "Sauvegarder"

#### Tester l'assistant
1. Entrez un message de test
2. Cliquez sur "Envoyer"
3. Vérifiez la réponse

---

## 🌐 Déploiement

### Déploiement Docker

#### Build de l'image

```bash
docker build -t relivio:latest .
```

#### Lancement du conteneur

```bash
docker run -d -p 8080:80 --name relivio relivio:latest
```

#### Avec Docker Compose

```bash
docker-compose up -d
```

### Déploiement Kubernetes

#### Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: relivio
spec:
  replicas: 3
  selector:
    matchLabels:
      app: relivio
  template:
    metadata:
      labels:
        app: relivio
    spec:
      containers:
      - name: relivio
        image: ghcr.io/votre-org/relivio:latest
        ports:
        - containerPort: 80
```

#### Service

```yaml
apiVersion: v1
kind: Service
metadata:
  name: relivio
spec:
  selector:
    app: relivio
  ports:
  - port: 80
    targetPort: 80
  type: LoadBalancer
```

### Déploiement statique

```bash
# Build
npm run build

# Copier dist/ vers votre serveur web
scp -r dist/* user@server:/var/www/relivio/
```

---

## 🔧 Dépannage

### Page blanche

**Problème** : L'application affiche une page blanche

**Solutions** :
1. Vérifiez que le build a réussi : `npm run build`
2. Vérifiez la console du navigateur (F12)
3. Videz le cache du navigateur
4. Vérifiez que `vite.config.js` contient `base: './'`

### Icônes non affichées

**Problème** : Les icônes Font Awesome ne s'affichent pas

**Solution** :
Vérifiez que Font Awesome est chargé dans `index.html` :
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
```

### Sidebar disparaît

**Problème** : La sidebar disparaît quand on clique sur le hamburger

**Solution** :
- Vérifiez que `minWidth` est défini sur la sidebar
- Vérifiez que `zIndex` est configuré
- Rechargez la page

### Raccourcis clavier ne fonctionnent pas

**Problème** : Les raccourcis clavier ne réagissent pas

**Solutions** :
1. Vérifiez que vous n'êtes pas dans un champ de texte
2. Vérifiez que la modale n'est pas déjà ouverte
3. Rechargez la page

### Build échoue

**Problème** : `npm run build` échoue

**Solutions** :
1. Supprimez `node_modules` et `package-lock.json`
2. Exécutez `npm cache clean --force`
3. Réinstallez : `npm install`
4. Relancez le build

### Erreur Docker

**Problème** : Le build Docker échoue

**Solutions** :
1. Vérifiez que le Dockerfile est correct
2. Vérifiez que `npm install` fonctionne dans le conteneur
3. Vérifiez les logs : `docker logs relivio`

---

## 📚 Ressources

- **[README.md](./README.md)** : Documentation principale
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** : Architecture technique
- **[FEATURES.md](./FEATURES.md)** : Guide des fonctionnalités
- **[CHANGELOG.md](./CHANGELOG.md)** : Historique des versions
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** : Guide de contribution

---

## 📞 Support

Pour toute question ou problème :
- Ouvrez une issue sur GitHub
- Consultez la documentation
- Vérifiez la section dépannage

---

**Version** : 2.2.0  
**Dernière mise à jour** : Janvier 2026  
**Auteur** : Équipe Relivio

**Développé avec ❤️ pour faciliter la gestion des releases et de la dette technique**
