# 🎯 Migration TypeScript

Bienvenue dans la version TypeScript du plugin Steam Game Cover Mosaic !

## ✨ Qu'est-ce qui change ?

Le plugin a été complètement refondu en **TypeScript** pour offrir:

✅ **Typage fort** - Détection des erreurs au build  
✅ **Meilleure maintenabilité** - Code plus lisible et organisé  
✅ **IntelliSense amélioré** - Meilleure autocomplétion dans les IDE  
✅ **Refactoring en toute sécurité** - Les changements sont validés  
✅ **Documentation intégrée** - Types = documentation automatique  

## 📂 Nouvelle structure

```
SteamPlugin/
├── src/                          # Source TypeScript
│   ├── types/
│   │   └── index.ts             # Définitions de types
│   ├── utils/
│   │   ├── streamDeckAPI.ts      # API Stream Deck
│   │   └── steamAPI.ts           # API Steam
│   ├── action.ts                 # Plugin principal
│   ├── propertyInspector.ts      # Configuration
│   └── server.ts                 # Serveur proxy
├── dist/                         # Fichiers compilés (généré)
│   ├── action.js
│   ├── propertyInspector.js
│   └── server.js
├── tsconfig.json                 # Configuration TypeScript
└── ... (autres fichiers)
```

## 🚀 Installation et compilation

### 1️⃣ Installer les dépendances

```bash
npm install
```

Cela installe:
- `typescript` - Compilateur TypeScript
- `@types/express` et `@types/node` - Définitions de types
- `ts-node` - Exécution directe de fichiers TypeScript
- Les autres dépendances du projet

### 2️⃣ Compiler TypeScript

```bash
# Compilation unique
npm run build

# Compilation avec surveillance (auto-compile)
npm run build:watch

# Vérification des types (sans génération de fichiers)
npm run type-check
```

### 3️⃣ Exécuter le serveur

```bash
# Production (compile puis lance)
npm start

# Développement (compilation + relance auto)
npm run dev

# Serveur TypeScript direct (sans compilation)
npm run dev:server
```

## 📝 Structure des types

Les types sont centralisés dans `src/types/index.ts`:

```typescript
export interface SteamGame {
    appid: number;
    name: string;
    playtime: number;
    coverUrl: string;
}

export interface PluginSettings {
    steamApiKey: string;
    steamUserId: string;
    refreshInterval: number;
}
```

## 🔧 Utilitaires TypeScript

### SteamDeckAPI

```typescript
import { streamDeckAPI } from './utils/streamDeckAPI.js';

// Connecter à Stream Deck
streamDeckAPI.connect(port, uuid, 'registerPropertyInspector', info);

// Envoyer des données
streamDeckAPI.sendPayload({ setting: 'value' });

// Vérifier la connexion
if (streamDeckAPI.isConnected()) {
    // ...
}
```

### SteamAPI

```typescript
import { steamAPI } from './utils/steamAPI.js';

// Récupérer les jeux
const games = await steamAPI.fetchGames(apiKey, userId);

// Formater le temps de jeu
const playtime = steamAPI.formatPlaytime(120); // "2h"

// Tester la connexion
const ok = await steamAPI.testConnection(apiKey, userId);
```

## 💡 Avantages TypeScript

### 1. Autocomplétion dans l'IDE

```typescript
interface SteamGame {
    appid: number;
    name: string;
}

const game: SteamGame = {
    appid: 570,
    name: 'Dota 2'
    // IDE suggère les propriétés ✅
};
```

### 2. Détection d'erreurs au build

```typescript
const games: SteamGame[] = [];
games.push("string"); // ❌ Erreur TypeScript avant l'exécution
```

### 3. Meilleure maintenabilité

```typescript
// Refactoriser partout en même temps
function updateSetting(settings: PluginSettings) {
    // TypeScript s'assure que tous les appels sont à jour
}
```

### 4. Callbacks typées

```typescript
interface MessageHandler {
    (data: StreamDeckMessage): void;
}

const handler: MessageHandler = (data) => {
    // data est typé automatiquement
    console.log(data.event); // ✅ Autocomplétion
};
```

## 🔄 Migration depuis JavaScript

Si vous aviez du code JavaScript personnalisé:

### Avant (JavaScript)
```javascript
const steamAPI = {
    fetchGames: async (key, id) => {
        // ...
    }
};
```

### Après (TypeScript)
```typescript
class SteamAPI {
    async fetchGames(apiKey: string, userId: string): Promise<SteamGame[]> {
        // ...
    }
}
```

## 📦 Compilation pour production

Pour créer un build optimisé:

```bash
# Build
npm run build

# Minifier (optionnel)
npm install -D terser
npx terser dist/action.js -o dist/action.min.js

# Copier les fichiers compilés
cp -r dist/* [chemin-stream-deck]/SteamPlugin/
```

## 🐛 Débogage TypeScript

### Lancer avec source maps

```bash
# Les source maps permettent le débogage du TypeScript original
npm run build  # Génère .js.map
```

Puis ouvrir les outils de développement pour déboguer.

### Logs détaillés

```typescript
// Dans src/action.ts
console.log('Setting:', this.settings); // Ici dans le TS
// Voir dans la console du navigateur/Stream Deck
```

## 🎨 Configuration avancée

### Changer la cible de compilation

Dans `tsconfig.json`:

```json
{
    "compilerOptions": {
        "target": "ES2020",      // Quelle version JavaScript
        "lib": ["ES2020", "DOM"] // Quelles APIs disponibles
    }
}
```

### Modes stricts

```json
{
    "compilerOptions": {
        "strict": true,              // Tous les modes stricts
        "noImplicitAny": true,       // Pas de 'any' implicite
        "strictNullChecks": true,    // Gestion stricte de null
        "noUnusedLocals": true,      // Erreur si variable inutilisée
        "noUnusedParameters": true   // Erreur si paramètre inutilisé
    }
}
```

## 📚 Ressources

- [Documentation TypeScript](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) - Types pour les libs

## ⚡ Tips de performance

### 1. Éviter les types génériques complexes

```typescript
// ❌ À éviter
type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

// ✅ Préférer
type PartialGame = Partial<SteamGame>;
```

### 2. Utiliser les littérales de type

```typescript
// ✅ Bon
type Status = 'success' | 'error' | 'loading';

// ❌ À éviter
type Status = string;
```

### 3. Inférence de type

```typescript
// TypeScript infère automatiquement
const games = [
    { appid: 570, name: 'Dota 2' },
    { appid: 730, name: 'CS:GO' }
]; // games est typé en SteamGame[]

// Pas besoin de: const games: SteamGame[] = [...]
```

## 🔗 Prochaines étapes

1. ✅ Build du projet: `npm run build`
2. ✅ Tester les types: `npm run type-check`
3. ✅ Copier dans Stream Deck
4. ✅ Profiter d'une meilleure expérience de développement!

## Questions ?

Consultez:
- [ADVANCED_CONFIG.md](ADVANCED_CONFIG.md) - Personnalisation
- [README.md](README.md) - Documentation générale
- [TypeScript docs](https://www.typescriptlang.org/) - Aide officielle

Bienvenue dans le futur! 🚀
