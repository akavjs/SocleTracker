# 🎯 Prompt Skill - Reproduction de Relivio

**Prompt complet pour reproduire l'application Relivio avec une autre IA**

---

## 📋 Instructions pour l'IA

Tu es un développeur expert React/TypeScript. Tu dois reproduire l'application **Relivio** en suivant exactement les spécifications ci-dessous. L'application est une plateforme DevOps de gestion des releases et de la dette technique.

---

## 🎯 Description de l'application

**Relivio** est une plateforme web qui combine :
1. **Release Management** : Gestion du cycle de vie des releases, déploiements, équipes
2. **Dette Technique** : Suivi des migrations d'applications Kubernetes

### Caractéristiques principales
- Application monopage (SPA) React
- Interface responsive avec sidebar adaptative
- Mode sombre/clair
- Raccourcis clavier
- Recherche globale
- Système de favoris
- Export PDF
- Multi-utilisateurs avec rôles

---

## 🏗️ Architecture technique

### Stack technologique

```
Frontend:
- React 18.2
- TypeScript 5.0
- Vite 6.4 (build tool)
- Styles inline (pas de CSS framework)
- Font Awesome 6 (icônes)
- localStorage (persistance)

Backend:
- Aucun (application frontend uniquement)
- Données mockées dans des fichiers TypeScript

Déploiement:
- Docker multi-stage
- Nginx pour servir les fichiers statiques
- GitHub Actions pour CI/CD
```

### Structure du projet

```
relivio/
├── src/
│   ├── components/           # Composants React
│   ├── context/              # Context API (UserContext)
│   ├── hooks/                # Hooks personnalisés
│   ├── data/                 # Données mockées
│   ├── App.tsx               # Composant principal
│   ├── main.tsx              # Point d'entrée
│   └── index.css             # Styles globaux
├── public/                   # Assets statiques
├── .github/workflows/        # GitHub Actions
├── Dockerfile                # Configuration Docker
├── docker-compose.yml        # Docker Compose
├── nginx.conf                # Configuration Nginx
├── vite.config.js            # Configuration Vite
├── package.json              # Dépendances
└── tsconfig.json             # Configuration TypeScript
```

---

## 📦 Composants à créer

### 1. Composants Release Management (5 composants)

#### ReleaseDashboard.tsx
**Fonctionnalités** :
- KPIs en temps réel (releases, taux de succès, temps moyen, taux d'échec)
- Releases en cours avec statut et progression
- Équipe on-call 24/7
- Prochains déploiements planifiés
- Santé des services

**Structure** :
```typescript
interface KPI {
  totalReleases: number;
  successfulReleases: number;
  avgDeploymentTime: number;
  changeFailureRate: number;
}

interface Release {
  id: string;
  version: string;
  name: string;
  status: 'planned' | 'in_progress' | 'deploying' | 'released';
  priority: 'critical' | 'high' | 'medium' | 'low';
  releaseManager: string;
  teams: string[];
  plannedDate: string;
  deployments: Deployment[];
}
```

#### ReleasesList.tsx
**Fonctionnalités** :
- Liste filtrable des releases
- Filtres par statut et priorité
- Vue détaillée de chaque release
- Pipeline de déploiement (DEV → STAGING → PREPROD → PROD)
- Workflow d'approbation
- Features, fixes, breaking changes
- Tickets Jira liés

#### ServicesRegistry.tsx
**Fonctionnalités** :
- Tableau des versions par environnement
- Santé de chaque service (healthy, degraded, down)
- Dépendances entre services
- Comparaison des versions

**Structure** :
```typescript
interface Service {
  id: string;
  name: string;
  team: string;
  currentVersion: {
    dev: string;
    staging: string;
    preprod: string;
    prod: string;
  };
  health: 'healthy' | 'degraded' | 'down';
  dependencies: string[];
}
```

#### ReleaseCalendarView.tsx
**Fonctionnalités** :
- Calendrier mensuel interactif
- Types d'événements : release, hotfix, maintenance, rollback
- Modal de détails
- Navigation entre mois
- Code couleur par statut

#### TeamsManagement.tsx
**Fonctionnalités** :
- Équipe on-call 24/7
- Organisation par équipes
- Rôles : Release Manager, Tech Lead, QA Lead, Ops Lead, Developer, QA, Ops
- Contact direct

**Structure** :
```typescript
interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'release_manager' | 'dev_lead' | 'qa_lead' | 'ops_lead' | 'developer' | 'qa' | 'ops';
  team: string;
  onCall?: boolean;
}
```

### 2. Composants Dette Technique (7 composants)

#### Dashboard.tsx
**Fonctionnalités** :
- Statistiques globales
- Progression par application
- Alertes et problèmes
- Historique des événements

#### ApplicationList.tsx
**Fonctionnalités** :
- Liste des applications à migrer
- Filtres par statut
- Barre de progression
- Criticité

**Structure** :
```typescript
interface Application {
  id: string;
  name: string;
  description: string;
  team: string;
  sourceSocle: string;
  targetSocle: string;
  migrationStatus: 'not_started' | 'in_progress' | 'completed' | 'blocked';
  migrationProgress: number;
  criticality: 'high' | 'medium' | 'low';
  deployments: Deployment[];
  helmChart: HelmChart;
}
```

#### ApplicationDetail.tsx
**Fonctionnalités** :
- Détail d'une application
- Onglets : Environnements, Charts Helm, Historique
- Monitoring des pods
- Vérification des ressources Helm

#### EnvironmentMonitor.tsx
**Fonctionnalités** :
- État en temps réel des déploiements
- Statut des pods (running, failed, crashloop)
- Filtrage par environnement
- Détection d'incidents

#### MigrationProgress.tsx
**Fonctionnalités** :
- Pipeline de migration en 6 phases
- Barres de progression par application
- Calendrier prévisionnel
- Statistiques globales

#### MigrationCalendar.tsx
**Fonctionnalités** :
- Vue calendrier mensuel
- Timeline des migrations
- Gestion des dépendances
- Code couleur par statut

#### AIPredictions.tsx
**Fonctionnalités** :
- Estimation de la durée restante
- Analyse des facteurs de risque
- Score de confiance
- Recommandations

### 3. Composants Outils (4 composants)

#### LLMChat.tsx
**Fonctionnalités** :
- Chatbot intelligent
- Réponses contextuelles
- Suggestions rapides
- Historique des conversations

#### Notifications.tsx
**Fonctionnalités** :
- Configuration de webhooks
- Types : Slack, Teams, Email
- Événements configurables
- Test de connexion

#### JiraIntegration.tsx
**Fonctionnalités** :
- Configuration de la connexion Jira
- Synchronisation des tickets
- Affichage des tickets liés
- Création de nouveaux tickets

#### ImportExport.tsx
**Fonctionnalités** :
- Export JSON ou CSV
- Import JSON ou CSV
- Validation automatique
- Mapping intelligent des colonnes

### 4. Composants Personnel (4 composants)

#### UserProfile.tsx
**Fonctionnalités** :
- Modification des informations personnelles
- Préférences (thème, langue, notifications)

#### MyGitConfig.tsx
**Fonctionnalités** :
- Configuration GitLab/GitHub
- Tokens d'accès personnels
- Test de connexion

#### MyLLMConfig.tsx
**Fonctionnalités** :
- Configuration du modèle LLM
- Choix du provider (OpenAI, Anthropic, Ollama)
- Paramètres (température, max tokens)

#### AdminDashboard.tsx
**Fonctionnalités** :
- Gestion des utilisateurs
- Rôles et permissions
- Statistiques

### 5. Composants globaux (4 composants)

#### GlobalSearch.tsx
**Fonctionnalités** :
- Recherche instantanée
- Navigation au clavier
- Résultats en temps réel

#### ShortcutsModal.tsx
**Fonctionnalités** :
- Affichage des raccourcis clavier
- Liste complète des raccourcis

#### FavoriteButton.tsx
**Fonctionnalités** :
- Bouton favori réutilisable
- Persistance localStorage

---

## 🎨 Design System

### Couleurs

```typescript
const colors = {
  primary: '#6366f1',      // Violet
  primaryDark: '#4f46e5',
  success: '#10b981',      // Vert
  warning: '#f59e0b',      // Orange
  error: '#ef4444',        // Rouge
  info: '#3b82f6',         // Bleu
  
  // Grays
  gray50: '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray300: '#d1d5db',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
};
```

### Typographie

```typescript
const typography = {
  h1: 'clamp(24px, 4vw, 32px)',
  h2: 'clamp(20px, 3vw, 24px)',
  h3: '18px',
  body: '14px',
  small: '12px',
};
```

### Composants UI

#### Card
```typescript
const cardStyle = {
  background: 'white',
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
};
```

#### Button
```typescript
const buttonStyle = {
  padding: '10px 20px',
  borderRadius: '8px',
  border: 'none',
  background: '#4f46e5',
  color: 'white',
  cursor: 'pointer',
  fontWeight: 500,
  fontSize: '14px',
};
```

#### Badge
```typescript
const badgeStyle = {
  padding: '4px 12px',
  borderRadius: '12px',
  fontSize: '12px',
  fontWeight: 600,
};
```

---

## 🎯 Fonctionnalités globales

### 1. Raccourcis clavier

```typescript
const shortcuts = [
  { key: 'k', ctrl: true, action: 'openSearch', description: 'Ouvrir la recherche' },
  { key: 'd', ctrl: true, action: 'toggleDarkMode', description: 'Mode sombre' },
  { key: 'f', ctrl: true, action: 'toggleFocusMode', description: 'Mode focus' },
  { key: '?', shift: true, action: 'showShortcuts', description: 'Afficher les raccourcis' },
];
```

**Implémentation** :
```typescript
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
    // ... autres raccourcis
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

### 2. Mode sombre

```typescript
const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem('relivio-dark-mode');
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    localStorage.setItem('relivio-dark-mode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  return { isDarkMode, toggleDarkMode: () => setIsDarkMode(!isDarkMode) };
};
```

### 3. Favoris

```typescript
const useFavorites = () => {
  const [favorites, setFavorites] = useState<Favorite[]>(() => {
    const stored = localStorage.getItem('relivio-favorites');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('relivio-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (item: Favorite) => {
    const exists = favorites.some(f => f.id === item.id);
    if (exists) {
      setFavorites(favorites.filter(f => f.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  return { favorites, toggleFavorite };
};
```

### 4. Recherche globale

```typescript
const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query) {
      // Rechercher dans releases et applications
      const filtered = [...releases, ...applications].filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {results.map(result => <div key={result.id}>{result.name}</div>)}
    </div>
  );
};
```

### 5. Export PDF

```typescript
const useExportPDF = () => {
  const exportToPDF = (title: string) => {
    const printStyles = `
      @media print {
        .sidebar, .header { display: none !important; }
        main { margin: 0 !important; padding: 20px !important; }
      }
    `;
    // Ajouter les styles et lancer window.print()
  };
  return { exportToPDF };
};
```

---

## 📊 Structure des données

### Données Release Management

```typescript
// src/data/releases.ts

export const releases: Release[] = [
  {
    id: 'rel-001',
    version: 'v2.5.0',
    name: 'Release Janvier 2026',
    description: 'Release majeure avec nouvelles fonctionnalités',
    status: 'released',
    priority: 'high',
    releaseManager: 'Jean Dupont',
    teams: ['Platform', 'Identity'],
    plannedDate: '2026-01-15',
    deployedDate: '2026-01-15',
    environments: ['dev', 'staging', 'preprod', 'prod'],
    features: ['Dashboard monitoring', 'SSO amélioré'],
    fixes: ['Correction fuite mémoire', 'Fix timeout'],
    breakingChanges: ['API v1 dépréciée'],
    approvals: [
      { id: '1', approver: 'Marie Martin', role: 'Tech Lead', status: 'approved' }
    ],
    deployments: [
      { id: 'd1', environment: 'dev', status: 'success', deployedAt: '2026-01-13' }
    ],
    jiraTickets: ['MIGRATION-123', 'MIGRATION-124'],
    riskLevel: 'high',
    estimatedDuration: 45,
  }
];

export const services: Service[] = [
  {
    id: '1',
    name: 'api-gateway',
    team: 'Platform',
    currentVersion: { dev: '2.6.0', staging: '2.5.0', preprod: '2.5.0', prod: '2.5.1' },
    health: 'healthy',
    dependencies: ['user-service', 'notification-service']
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Jean Dupont',
    email: 'jean.dupont@company.com',
    role: 'release_manager',
    team: 'Platform',
    onCall: true
  }
];
```

### Données Dette Technique

```typescript
// src/data/applications.ts

export const applications: Application[] = [
  {
    id: '1',
    name: 'api-gateway',
    description: 'API Gateway principal',
    team: 'Platform',
    sourceSocle: 'Kubernetes 1.24 (Legacy)',
    targetSocle: 'Kubernetes 1.28 (OCP 4.14)',
    migrationStatus: 'in_progress',
    migrationProgress: 72,
    criticality: 'high',
    deployments: [
      {
        environment: 'dev',
        version: '2.4.1-migration',
        status: 'running',
        replicas: 2,
        pods: [{ name: 'api-gateway-xxx', status: 'running' }]
      }
    ],
    helmChart: {
      repository: 'gitlab.internal/platform/helm-charts',
      status: 'valid',
      resources: [
        { name: 'deployment.yaml', type: 'Deployment', status: 'present' }
      ]
    }
  }
];
```

---

## 🔐 Système d'authentification

### Context API

```typescript
// src/context/UserContext.tsx

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  team: string;
  applications: Application[];
  gitConfigs: GitConfig[];
  llmConfig: LLMConfig;
  preferences: {
    theme: 'light' | 'dark';
    language: 'fr' | 'en';
    notifications: boolean;
  };
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState<User[]>(defaultUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(defaultUsers[0]);

  return (
    <UserContext.Provider value={{ currentUser, users, setCurrentUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};
```

---

## 🧭 Navigation

### Sidebar adaptative

```typescript
// App.tsx

const [sidebarOpen, setSidebarOpen] = useState(true);
const [expandedSections, setExpandedSections] = useState({
  release: true,
  debt: true,
  tools: false,
  personal: false,
  admin: false
});

const toggleSection = (section: string) => {
  setExpandedSections(prev => ({
    ...prev,
    [section]: !prev[section]
  }));
};

// Mode ouvert (256px)
<aside style={{ width: sidebarOpen ? '256px' : '80px', minWidth: sidebarOpen ? '256px' : '80px' }}>
  {sidebarOpen ? (
    // Afficher tous les labels
    <button onClick={() => toggleSection('release')}>
      <span>Release Management</span>
      <i className={`fas fa-chevron-${expandedSections.release ? 'down' : 'right'}`}></i>
    </button>
  ) : (
    // Afficher uniquement les icônes
    <button title="Release Dashboard">
      <i className="fas fa-rocket"></i>
    </button>
  )}
</aside>
```

---

## 📱 Responsive Design

### Stratégie

```typescript
// Polices fluides
fontSize: 'clamp(20px, 3vw, 24px)'

// Grilles adaptatives
gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))'

// Largeurs fluides
width: '100%'  // Au lieu de maxWidth: '1200px'
```

---

## 🐳 Configuration Docker

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm cache clean --force && npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### docker-compose.yml

```yaml
version: '3.8'
services:
  relivio:
    build: .
    ports:
      - "8080:80"
    restart: unless-stopped
```

### nginx.conf

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## 🔄 CI/CD GitHub Actions

### Workflow docker-build.yml

```yaml
name: Docker Build and Push

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v5
        with:
          push: true
          tags: ghcr.io/${{ github.repository }}:latest
```

---

## 📝 Instructions de reproduction

### Étape 1 : Initialiser le projet

```bash
npm create vite@latest relivio -- --template react-ts
cd relivio
npm install
```

### Étape 2 : Installer les dépendances

```bash
npm install @fortawesome/fontawesome-free
```

### Étape 3 : Créer la structure

Crée les dossiers :
- `src/components/`
- `src/context/`
- `src/hooks/`
- `src/data/`

### Étape 4 : Créer les composants

Commence par les composants de base :
1. `App.tsx` (composant principal avec routing)
2. `UserContext.tsx` (gestion d'état)
3. `ReleaseDashboard.tsx` (premier module)
4. `Dashboard.tsx` (deuxième module)

### Étape 5 : Ajouter les fonctionnalités globales

1. Raccourcis clavier (`useKeyboardShortcuts.ts`)
2. Mode sombre (`useDarkMode.ts`)
3. Favoris (`useFavorites.tsx`)
4. Recherche globale (`GlobalSearch.tsx`)
5. Export PDF (`useExportPDF.ts`)

### Étape 6 : Créer les données mockées

1. `data/releases.ts` (données Release Management)
2. `data/applications.ts` (données Dette Technique)

### Étape 7 : Configurer le déploiement

1. `Dockerfile`
2. `docker-compose.yml`
3. `nginx.conf`
4. `.github/workflows/docker-build.yml`

### Étape 8 : Tester et déployer

```bash
npm run dev      # Développement
npm run build    # Production
docker build -t relivio .
docker run -p 8080:80 relivio
```

---

## ✅ Checklist de reproduction

- [ ] Projet initialisé avec Vite + React + TypeScript
- [ ] Structure de dossiers créée
- [ ] UserContext implémenté
- [ ] Composants Release Management créés (5)
- [ ] Composants Dette Technique créés (7)
- [ ] Composants Outils créés (4)
- [ ] Composants Personnel créés (4)
- [ ] Composants globaux créés (4)
- [ ] Raccourcis clavier implémentés
- [ ] Mode sombre fonctionnel
- [ ] Système de favoris opérationnel
- [ ] Recherche globale fonctionnelle
- [ ] Export PDF fonctionnel
- [ ] Sidebar adaptative implémentée
- [ ] Responsive design vérifié
- [ ] Dockerfile créé
- [ ] docker-compose.yml créé
- [ ] nginx.conf créé
- [ ] GitHub Actions configuré
- [ ] Build réussi
- [ ] Tests effectués

---

## 🎯 Bonnes pratiques

### Code
- ✅ Utiliser des composants fonctionnels avec hooks
- ✅ Typage TypeScript strict
- ✅ Styles inline pour la simplicité
- ✅ localStorage pour la persistance
- ✅ Context API pour l'état global

### Performance
- ✅ Code splitting avec React.lazy
- ✅ Memoization avec useMemo et useCallback
- ✅ Optimisation des re-renders
- ✅ Lazy loading des images

### UX
- ✅ Feedback visuel immédiat
- ✅ Transitions fluides
- ✅ Messages d'erreur clairs
- ✅ Tooltips informatifs
- ✅ Raccourcis clavier

### Sécurité
- ✅ Pas de données sensibles dans le code
- ✅ Tokens API stockés localement
- ✅ Validation des entrées
- ✅ Headers de sécurité

---

## 📚 Ressources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Font Awesome Icons](https://fontawesome.com/icons)

---

**Fin du prompt skill**

Utilise ce document pour reproduire l'application Relivio de manière complète et fonctionnelle.
