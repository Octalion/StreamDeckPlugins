# Structure du Projet

```
SteamPlugin/
│
├── 📄 manifest.json                 # Configuration du plugin Stream Deck
├── 📄 code.html                     # Interface principale (référence dist/)
├── 📄 propertyinspector.html        # Interface de configuration (référence dist/)
├── 📄 tsconfig.json                 # Configuration TypeScript
├── 📄 package.json                  # Dépendances et scripts npm
│
├── 📁 src/                          # SOURCE - Fichiers TypeScript
│   ├── types/
│   │   └── index.ts                # Définitions de types
│   ├── utils/
│   │   ├── streamDeckAPI.ts        # Classe API Stream Deck
│   │   └── steamAPI.ts             # Classe API Steam
│   ├── action.ts                   # Plugin principal
│   ├── propertyInspector.ts        # Configuration
│   └── server.ts                   # Serveur proxy Express
│
├── 📁 dist/                         # COMPILÉ - Fichiers JavaScript (généré)
│   ├── action.js
│   ├── propertyInspector.js
│   ├── server.js
│   ├── types/
│   ├── utils/
│   └── ...map et .d.ts
│
├── 📁 css/
│   ├── sdpi.css                    # Styles standard Stream Deck
│   ├── action.css                  # Styles de la grille 4x3
│   └── property-inspector.css      # Styles de configuration
│
├── 📁 imgs/
│   └── action_icon.svg             # Icône du plugin
│
├── 📄 README.md                     # Documentation principale
├── 📄 START_HERE.md                 # Index complet (à lire en premier!)
├── 📄 TYPESCRIPT_QUICK_START.md     # Installation rapide TypeScript
├── 📄 TYPESCRIPT_GUIDE.md           # Guide TypeScript complet
├── 📄 CODE_STRUCTURE.md             # Architecture détaillée
├── 📄 MIGRATION_TYPESCRIPT.md       # Changements TypeScript
├── 📄 PROXY_CONFIG.md              # Configuration du proxy
├── 📄 ADVANCED_CONFIG.md           # Customisation avancée
├── 📄 CHANGELOG.md                 # Historique des versions
├── 📄 LICENSE                      # Licence MIT
├── 📄 .gitignore                   # Fichiers ignorés par Git
└── 📄 .env.example                 # Variables d'environnement
```

## Fichiers clés

### Configuration
- **manifest.json**: Décrit le plugin, ses actions, et sa version
- **package.json**: Dépendances et scripts npm
- **.env.example**: Variables d'environnement disponibles

### Interface utilisateur
- **code.html**: HTML principal avec grille 4x3
- **propertyinspector.html**: Panneau de configuration
- **css/action.css**: Styles de la grille
- **css/property-inspector.css**: Styles de configuration
- **css/sdpi.css**: Style standard Elgato

### Logique
- **js/common.js**: Communication avec Stream Deck
- **js/action.js**: Récupération et affichage des jeux
- **js/action-with-proxy.js**: Version avec proxy CORS
- **js/property-inspector.js**: Gestion de la configuration

### Serveur
- **server.js**: Proxy Express pour contourner CORS
  - Route `/api/steam/*` - Proxie les appels API Steam
  - Route `/cdn/steam/*` - Proxie les images Steam
  - Route `/health` - Vérification de l'état

### Documentation
- **README.md**: Guide complet d'installation et d'utilisation
- **QUICK_START.md**: Installation en 5 minutes
- **PROXY_CONFIG.md**: Configuration du serveur proxy
- **ADVANCED_CONFIG.md**: Customisation et intégrations
- **CHANGELOG.md**: Historique des versions

## Flux de données

```
┌──────────────────┐
│   Stream Deck    │
│   (Bureau)       │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────┐
│  Plugin (code.html)          │
│  ├─ Récupère paramètres      │
│  ├─ Appelle Steam API        │
│  └─ Affiche mosaïque         │
└────────┬─────────────────────┘
         │
         ├─────────────────────────────────┐
         │                                 │
         ▼ (Avec proxy)                    ▼ (Sans proxy)
    ┌────────────────┐            ┌────────────────┐
    │ Serveur Proxy  │            │  Steam API     │
    │ (localhost:3000)            │  (directe)     │
    └────────┬───────┘            └────────┬───────┘
             │                             │
             ▼                             ▼
    ┌────────────────────────────────────────┐
    │        Steam Web API                   │
    │  IPlayerService/GetOwnedGames          │
    └────────────────────────────────────────┘
             │
             ▼
    ┌────────────────────────────────────────┐
    │    Steam CDN (Images)                  │
    │  steamcdn-a.akamaihd.net               │
    └────────────────────────────────────────┘
```

## Fichiers à modifier pour personnaliser

### Apparence
- `css/action.css` - Couleurs, layout, animations
- `imgs/action_icon.svg` - Icône du plugin

### Comportement (TypeScript)
- `src/action.ts` - Logique principale du plugin
- `src/utils/steamAPI.ts` - Logique API Steam
- Constants en haut des fichiers:
  - `MAX_GAMES` - Nombre de jeux (12 pour 4x3)
  - `REFRESH_INTERVAL` - Actualisation (5000ms)

### Configuration
- `src/propertyInspector.ts` - Logique de configuration
- `propertyinspector.html` - Interface de configuration

### Serveur proxy
- `src/server.ts` - Routes et middlewares TypeScript
- `package.json` - Dépendances npm

### Types
- `src/types/index.ts` - Définitions de types personnalisées

## Compilation et déploiement

```bash
# Après modification des fichiers src/
npm run build  # Compile TypeScript → JavaScript

# Les fichiers dist/ sont générés et prêts
```

## Installation du développement

```bash
# Cloner/télécharger le projet
git clone https://github.com/yourname/steam-game-cover-mosaic.git
cd SteamPlugin

# Installer les dépendances (optionnel, pour le proxy)
npm install

# Copier dans Stream Deck
cp -r . "C:\Users\[USERNAME]\AppData\Roaming\Elgato\StreamDeck\Plugins\SteamPlugin"

# Si vous utilisez le proxy
npm start
```

## Fichiers à éviter de modifier

- `manifest.json` - Sauf pour les mises à jour de version
- `code.html` - Structure HTML (structure = 12 divs)
- `propertyinspector.html` - IDs des inputs

## Ordre de chargement

1. Stream Deck se connecte via WebSocket
2. `code.html` charge les ressources CSS et JS
3. `js/common.js` établit la connexion
4. `js/action.js` initialise le plugin
5. Premier appel à `updateMosaic()`
6. Boucle d'actualisation (5 sec)

## Communication avec Stream Deck

### Recevoir des paramètres
```javascript
// Dans js/action.js
function settingsUpdated(payload) {
    // payload contient les paramètres sauvegardés
}
```

### Envoyer des données
```javascript
// Dans js/common.js
function sendPayloadToStreamDeck(payload) {
    // Envoie au service Stream Deck
}
```

## Extension du projet

Pour ajouter des fonctionnalités:

1. **Nouvelle page HTML** - Créer `newpage.html`
2. **Nouveau style CSS** - Ajouter dans `css/` 
3. **Nouvelle logique JS** - Ajouter dans `js/`
4. **Mettre à jour manifest.json** si nécessaire

Voir `ADVANCED_CONFIG.md` pour des exemples.
