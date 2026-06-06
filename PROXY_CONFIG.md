# Configuration du Proxy CORS pour Steam API

## Problème

L'API Steam a des restrictions CORS qui empêchent les requêtes directes depuis le plugin Stream Deck (qui fonctionne dans un navigateur).

## Solution

Un serveur proxy local peut être utilisé pour contourner ce problème.

## Installation du Proxy

### 1. Prérequis

- Node.js 14+ installé sur votre ordinateur
- npm (inclus avec Node.js)

### 2. Installation des dépendances

Dans le dossier du plugin, exécutez:

```bash
npm install
```

Cela installera:
- `express` - Framework web
- `axios` - Client HTTP
- `cors` - Middleware CORS
- `nodemon` - Utilitaire de développement (optionnel)

### 3. Démarrer le serveur proxy

```bash
# Production
npm start

# Ou avec auto-reload en développement
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

## Configuration du Plugin

### Option 1: Utiliser le proxy (recommandé)

Modifiez `js/action.js` ou utilisez `js/action-with-proxy.js`:

```javascript
const PROXY_URL = 'http://localhost:3000';
const USE_PROXY = true;
```

Puis remplacez la ligne dans `code.html`:
```html
<script src="js/action.js"></script>
```

Par:
```html
<script src="js/action-with-proxy.js"></script>
```

### Option 2: Utiliser directement l'API (sans proxy)

Si votre navigateur/Stream Deck accepte les requêtes CORS:

```javascript
const USE_PROXY = false;
```

## Points de terminaison du proxy

### Récupérer les jeux Steam
```
GET http://localhost:3000/api/steam/IPlayerService/GetOwnedGames/v1/?key=YOUR_KEY&steamid=YOUR_ID
```

### Télécharger les couvertures de jeux
```
GET http://localhost:3000/cdn/steam/[APP_ID]/logo.png
```

### Vérifier l'état du serveur
```
GET http://localhost:3000/health
```

## Dépannage du Proxy

### Le proxy ne démarre pas
```bash
# Vérifier les dépendances
npm list

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 déjà utilisé
Changez le port dans `server.js`:
```javascript
const PORT = process.env.PORT || 8080; // Changez 3000 en 8080
```

Puis mettez à jour `action.js`:
```javascript
const PROXY_URL = 'http://localhost:8080';
```

### Erreurs de timeout
Augmentez le timeout dans `server.js`:
```javascript
timeout: 30000, // 30 secondes au lieu de 10
```

### Logs du serveur
Le serveur affiche les logs des requêtes:
```
Proxying request to: https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=...
Proxying CDN request to: https://steamcdn-a.akamaihd.net/steam/apps/570/logo.png
```

## Déploiement en production

Pour déployer le proxy en production:

### Option 1: Heroku
```bash
# Créer une application Heroku
heroku create your-app-name

# Déployer
git push heroku main

# Mettre à jour le PROXY_URL dans action.js
const PROXY_URL = 'https://your-app-name.herokuapp.com';
```

### Option 2: Railway
```bash
# Connecter votre repo
railway init

# Déployer
railway up

# Récupérer l'URL publique
railway domain
```

### Option 3: VPS personnel
```bash
# Sur votre VPS
npm install pm2 -g
pm2 start server.js --name steam-proxy
pm2 startup
pm2 save
```

## Sécurité

⚠️ **Important**: Le proxy expose votre clé API Steam. 

### Recommandations:
1. N'exposez PAS le proxy sur Internet
2. Utilisez-le en local uniquement
3. Limitez l'accès au localhost
4. Ajoutez une authentification si vous le déployez en ligne:

```javascript
app.use((req, res, next) => {
    const token = req.headers['x-api-token'];
    if (token !== process.env.API_TOKEN) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
});
```

## Alternatives

### Utiliser une API Gateway tiers
Certains services proposent des proxies CORS publics, mais cela expose votre clé API.

### Backend dédié
Créez un backend Node.js/Python qui gère les appels API et la mise en cache:
- Plus sûr
- Meilleures performances
- Permet le caching
- Support de plusieurs utilisateurs

Exemple structure:
```
/backend
  ├── server.js
  ├── routes/
  │   ├── games.js
  │   └── auth.js
  ├── middleware/
  │   └── auth.js
  └── utils/
      └── steam.js
```
