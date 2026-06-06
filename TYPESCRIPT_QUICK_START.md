# ⚡ Démarrage avec TypeScript - Mode rapide

## 🚀 3 étapes pour démarrer

### 1️⃣ Installer les dépendances
```bash
npm install
```

### 2️⃣ Compiler TypeScript
```bash
npm run build
```

### 3️⃣ Utiliser le serveur
```bash
npm start
```

✅ **C'est tout!** Le plugin est compilé et prêt.

---

## 📂 Où est le code?

| Fichier | Description |
|---------|-------------|
| `src/action.ts` | 🎮 Logique principale du plugin |
| `src/propertyInspector.ts` | ⚙️ Interface de configuration |
| `src/server.ts` | 🔧 Serveur proxy |
| `src/types/index.ts` | 📋 Définitions de types |
| `src/utils/steamAPI.ts` | 🎯 API Steam |
| `src/utils/streamDeckAPI.ts` | 📡 API Stream Deck |

Les fichiers compilés se trouvent dans `dist/`.

---

## 💻 Mode développement

### Auto-compilation + relance serveur
```bash
# Terminal 1
npm run build:watch

# Terminal 2  
npm run dev:server
```

### Vérifier les erreurs TypeScript
```bash
npm run type-check
```

---

## 🎨 Modifier le code

### Exemple: Ajouter une feature

1. **Modifier le type** (`src/types/index.ts`):
```typescript
export interface SteamGame {
    appid: number;
    name: string;
    playtime: number;
    coverUrl: string;
    // 🆕 Ajouter un champ
    genre?: string;
}
```

2. **Utiliser dans le code** (`src/utils/steamAPI.ts`):
```typescript
async fetchGames(apiKey: string, userId: string): Promise<SteamGame[]> {
    // ...
    const games: SteamGame[] = data.response.games.map(game => ({
        appid: game.appid,
        name: game.name,
        playtime: game.playtime_forever,
        coverUrl: this.getCoverImageUrl(game.appid),
        // 🆕 Nouveau champ
        genre: game.genres?.[0]?.description
    }));
    return games;
}
```

3. **Compiler**:
```bash
npm run build
```

4. **Erreurs?** TypeScript les affichera pendant la compilation ✅

---

## 📚 Apprendre TypeScript

### Types basiques
```typescript
// Chaîne
const name: string = "Dota 2";

// Nombre
const appid: number = 570;

// Booléen
const isInstalled: boolean = true;

// Tableau
const games: SteamGame[] = [];

// Union
type Status = 'success' | 'error' | 'loading';

// Optionnel
interface Game {
    name: string;
    playtime?: number;  // Optionnel
}
```

### Fonctions typées
```typescript
// Paramètres + retour typés
function formatTime(minutes: number): string {
    return minutes > 60 ? `${Math.floor(minutes/60)}h` : `${minutes}m`;
}

// Async/await
async function getGames(apiKey: string): Promise<SteamGame[]> {
    const response = await fetch('...');
    return response.json();
}
```

### Classes
```typescript
class GameRepository {
    private cache: SteamGame[] = [];

    async fetchGames(apiKey: string): Promise<SteamGame[]> {
        this.cache = await this.getFromAPI(apiKey);
        return this.cache;
    }

    private async getFromAPI(apiKey: string): Promise<SteamGame[]> {
        // ...
    }
}
```

---

## 🐛 Débogage

### Voir les erreurs
```bash
npm run type-check
```

### Voir plus de détails
```bash
# Compilation détaillée
npx tsc --noEmit --pretty
```

### Déboguer dans VSCode

1. Créer `.vscode/launch.json`:
```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "type": "node",
            "request": "launch",
            "name": "Debug",
            "program": "${workspaceFolder}/dist/server.js",
            "preLaunchTask": "build",
            "sourceMaps": true
        }
    ]
}
```

2. Appuyer sur F5

---

## 📊 Fichiers générés

Après `npm run build`, le dossier `dist/` contient:

```
dist/
├── action.js              # Plugin compilé
├── action.js.map          # Source map pour débogage
├── action.d.ts            # Définitions de types
├── propertyInspector.js   # Configuration compilée
├── propertyInspector.js.map
├── propertyInspector.d.ts
├── server.js              # Serveur compilé
├── server.js.map
├── server.d.ts
├── types/
│   ├── index.js
│   ├── index.d.ts
│   └── index.js.map
└── utils/
    ├── streamDeckAPI.js
    ├── steamAPI.js
    └── ...
```

---

## 🎯 Scripts disponibles

```bash
npm run build           # Compiler une fois
npm run build:watch    # Compiler automatiquement
npm run type-check     # Vérifier les types sans compiler
npm start              # Build + Run production
npm run dev            # Build watch + Dev server avec relance
npm run dev:server     # Dev serveur TypeScript direct
```

---

## ❓ Questions fréquentes

### Q: Puis-je utiliser du JavaScript?
**R:** Oui, mélanger TS et JS fonctionne, mais ce n'est pas recommandé.

### Q: Comment importer une librairie?
**R:**
```bash
npm install ma-lib
npm install --save-dev @types/ma-lib  # Types (si dispo)
```

### Q: Mon IDE n'a pas d'autocomplétion?
**R:**
```bash
# Redémarrer VSCode
Ctrl+Shift+P -> TypeScript: Restart TS Server
```

### Q: Erreur "Cannot find module"?
**R:**
```bash
npm install
npm run build
```

### Q: Port 3000 déjà utilisé?
**R:** Dans `src/server.ts`, changer:
```typescript
const PORT = process.env.PORT || 8080;
```

---

## 🚀 Prochaines étapes

1. ✅ `npm install` - Dépendances
2. ✅ `npm run build` - Compiler
3. ✅ `npm start` - Serveur
4. ✅ Copier dans Stream Deck
5. ✅ Profiter!

---

## 📖 Documentation

- 📚 [TYPESCRIPT_GUIDE.md](TYPESCRIPT_GUIDE.md) - Guide complet
- 🔄 [MIGRATION_TYPESCRIPT.md](MIGRATION_TYPESCRIPT.md) - Détails migration
- 📊 [CODE_STRUCTURE.md](CODE_STRUCTURE.md) - Architecture
- 🎨 [ADVANCED_CONFIG.md](ADVANCED_CONFIG.md) - Personnalisation

---

**Ready to code?** 🚀

Bienvenue dans TypeScript! 🎯

