# Guide Avancé - Personnalisation du Plugin

## Modifications courantes

### Changer la taille de la grille

Modifier la grille de 4x3 à une autre taille (ex: 3x4, 6x2):

**Dans `code.html`:**
```html
<div class="mosaic-grid">
    <!-- Pour 6x2: créer 12 divs (même nombre) -->
    <div class="game-cover" id="game-0"></div>
    <div class="game-cover" id="game-1"></div>
    ...
</div>
```

**Dans `css/action.css`:**
```css
.mosaic-grid {
    grid-template-columns: repeat(6, 1fr);  /* 6 colonnes au lieu de 4 */
    grid-template-rows: repeat(2, 1fr);      /* 2 lignes au lieu de 3 */
}
```

**Dans `js/action.js`:**
```javascript
const MAX_GAMES = 12; // Reste 12 (6*2)
```

### Changer l'intervalle d'actualisation

**Dans `js/action.js`:**
```javascript
const REFRESH_INTERVAL = 10000; // 10 secondes au lieu de 5
```

### Afficher des informations supplémentaires

**Ajouter le temps de jeu sous le titre:**

Dans `js/action.js`, modifiez `displayMosaic()`:
```javascript
const titleDiv = document.createElement('div');
titleDiv.className = 'game-cover-title';
titleDiv.innerHTML = `
    <div>${game.name}</div>
    <small>${formatPlaytime(game.playtime)}</small>
`;
element.appendChild(titleDiv);
```

### Filtrer les jeux

**Afficher uniquement les jeux joués récemment:**

Dans `js/action.js`, modifiez `fetchSteamGames()`:
```javascript
// Ajouter après le tri
return games.filter(game => game.playtime > 60) // Plus de 1 heure
              .sort((a, b) => b.playtime - a.playtime);
```

**Afficher uniquement les jeux avec un certain temps de jeu:**
```javascript
const MIN_PLAYTIME = 120; // Au moins 2 heures
return games.filter(game => game.playtime >= MIN_PLAYTIME);
```

## Intégrations avancées

### Intégrer avec Discord Rich Presence

Ajouter un événement quand un jeu est lancé:

```javascript
function openSteamGame(appId, gameName) {
    // Envoyer à Discord (via webhook ou API)
    fetch('https://discord.com/api/webhooks/YOUR_WEBHOOK', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: `🎮 Lancement de ${gameName}...`
        })
    }).catch(e => console.error('Discord webhook error:', e));
    
    // Lancer le jeu
    window.location.href = `steam://run/${appId}`;
}
```

### Sauvegarder les statistiques

Enregistrer les fois où un utilisateur lance un jeu:

```javascript
function recordGameLaunch(game) {
    const stats = JSON.parse(localStorage.getItem('gameLaunchStats') || '{}');
    stats[game.appid] = (stats[game.appid] || 0) + 1;
    localStorage.setItem('gameLaunchStats', JSON.stringify(stats));
}
```

### Afficher les jeux en tendance

Utiliser l'API Steam pour afficher les jeux populaires:

```javascript
async function fetchTrendingGames() {
    const response = await fetch(
        'https://api.steampowered.com/ISteamApps/GetAppList/v0001/'
    );
    const data = await response.json();
    return data.applist.apps;
}
```

## Styles personnalisés

### Thème sombre avancé

**Dans `css/action.css`:**
```css
.game-cover {
    background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
}

.game-cover:hover {
    box-shadow: 0 0 20px rgba(0, 120, 212, 0.3);
}
```

### Animation au hover

```css
.game-cover {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.game-cover:hover {
    transform: scale(1.1) rotate(2deg);
    filter: brightness(1.2);
}
```

### Affichage responsif

```css
@media (max-width: 600px) {
    .mosaic-grid {
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(6, 1fr);
    }
}
```

## Optimisation des performances

### Caching des images

```javascript
function getCoverImageUrl(appId) {
    const timestamp = Math.floor(Date.now() / 86400000); // Cache par jour
    return `https://steamcdn-a.akamaihd.net/steam/apps/${appId}/logo.png?t=${timestamp}`;
}
```

### Lazy loading des images

```javascript
function displayMosaic(games) {
    games.forEach((game, index) => {
        if (index < MAX_GAMES) {
            const element = document.getElementById(`game-${index}`);
            // Utiliser Intersection Observer pour le lazy loading
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        element.style.backgroundImage = `url('${game.coverUrl}')`;
                        observer.unobserve(element);
                    }
                });
            });
            observer.observe(element);
        }
    });
}
```

### Limiter les requêtes API

```javascript
let lastUpdateTime = 0;
const MIN_UPDATE_INTERVAL = 5000;

async function updateMosaic() {
    const now = Date.now();
    if (now - lastUpdateTime < MIN_UPDATE_INTERVAL) {
        return;
    }
    lastUpdateTime = now;
    
    // ... rest of update logic
}
```

## Débogage

### Logs détaillés

Ajouter dans `js/common.js`:

```javascript
const DEBUG = localStorage.getItem('debug') === 'true';

function log(...args) {
    if (DEBUG) {
        console.log('[Steam Plugin]', ...args);
    }
}
```

### Activer le debug dans la console:

```javascript
localStorage.setItem('debug', 'true');
location.reload();
```

### Inspecter les données chargées

```javascript
window.gameCache = gamesCache; // Accessible via console
```

## Testing

### Test local sans Stream Deck

```html
<!-- En haut de code.html -->
<script>
    window.DEBUG_MODE = true;
    
    // Mock du WebSocket si Stream Deck n'est pas disponible
    if (typeof connectElgatoStreamDeckSocket !== 'function') {
        window.connectElgatoStreamDeckSocket = () => console.log('Mock connected');
        window.sendPayloadToStreamDeck = () => console.log('Mock payload sent');
    }
</script>
```

## Contribution et développement

Pour contribuer au plugin:

1. Fork le repository
2. Créer une branche feature: `git checkout -b feature/ma-feature`
3. Commiter les changements: `git commit -am 'Add feature'`
4. Push vers la branche: `git push origin feature/ma-feature`
5. Ouvrir une Pull Request

## Ressources utiles

- [Stream Deck SDK Documentation](https://developer.elgato.com/documentation)
- [Steam Web API Documentation](https://steamcommunity.com/dev/apidocs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Discussions](https://github.com/yourname/steam-game-cover-mosaic/discussions)
