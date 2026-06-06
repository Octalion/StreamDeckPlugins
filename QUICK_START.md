# ⚡ Démarrage Rapide

## Installation en 5 minutes

### 1️⃣ Préparation

**Obtenir la clé API Steam:**
1. Allez sur https://steamcommunity.com/dev/apikey
2. Copiez votre clé API

**Obtenir votre Steam User ID:**
1. Allez sur https://steamid.io/
2. Cherchez votre compte
3. Copiez votre SteamID64 (le gros nombre)

### 2️⃣ Installation du plugin

**Windows:**
1. Téléchargez/clonez le plugin
2. Copiez le dossier `SteamPlugin` vers:
   ```
   C:\Users\[VOTRE_NOM]\AppData\Roaming\Elgato\StreamDeck\Plugins\
   ```
3. Redémarrez Stream Deck

**macOS:**
```bash
cp -r SteamPlugin ~/Library/Application\ Support/Elgato/StreamDeck/Plugins/
```

### 3️⃣ Configuration

1. **Ajoutez l'action:** Dans Stream Deck, ajoutez "Steam Game Mosaic"
2. **Configurez:** Dans le panneau de propriétés:
   - Collez votre clé API Steam
   - Collez votre Steam User ID
3. **Testez:** Cliquez sur "Test Connection"
4. **C'est tout!** ✅ La grille devrait afficher vos jeux

---

## Première utilisation

### Affichage du plugin
- **Grille**: 4x3 des couvertures de vos 12 jeux les plus joués
- **Actualisation**: Automatique chaque 5 secondes
- **Clic**: Sur une couverture pour lancer le jeu

### Messages d'erreur courants

| Erreur | Solution |
|--------|----------|
| "Invalid API key" | Vérifiez la clé Steam |
| "No games found" | Votre profil Steam doit être public |
| "Connection error" | Vérifiez votre connexion internet |

---

## Configuration du Proxy (Optionnel)

Si vous avez des problèmes CORS:

```bash
# 1. Installer Node.js (si pas installé)
# https://nodejs.org/

# 2. Installer les dépendances
npm install

# 3. Compiler TypeScript
npm run build

# 4. Démarrer le serveur proxy
npm start

# 5. Redémarrer Stream Deck
```

Pour utiliser le proxy, modifier `src/utils/steamAPI.ts` et changer:
```typescript
const useProxy: boolean = false;  // → true
```

Puis recompiler: `npm run build`

---

## Commandes utiles

```bash
# Compiler TypeScript
npm run build

# Compiler avec surveillance (auto-recompile)
npm run build:watch

# Lancer le serveur (production)
npm start

# Mode développement (relance auto)
npm run dev

# Vérifier les erreurs TypeScript
npm run type-check
```

---

## Troubleshooting rapide

### Le plugin ne s'affiche pas
```bash
# Vérifier la syntaxe JSON du manifest
# Redémarrer Stream Deck
# Vérifier les logs dans: 
# C:\Users\[VOTRE_NOM]\AppData\Roaming\Elgato\StreamDeck\
```

### Pas d'images
- Les images prennent quelques secondes à charger
- Vérifiez votre connexion internet
- Attendez l'actualisation suivante (5 sec)

### Le jeu ne démarre pas
- Assurez-vous que Steam est en cours d'exécution
- Vérifiez que le jeu n'est pas déjà lancé
- Essayez de lancer manuellement depuis Steam

---

## Prochaines étapes

📚 **Pour plus de détails:**
- Lire [START_HERE.md](START_HERE.md) pour l'index complet
- Lire [TYPESCRIPT_QUICK_START.md](TYPESCRIPT_QUICK_START.md) pour TypeScript
- Lire [README.md](README.md) pour la documentation complète
- Lire [PROXY_CONFIG.md](PROXY_CONFIG.md) pour le proxy
- Lire [ADVANCED_CONFIG.md](ADVANCED_CONFIG.md) pour la personnalisation

🎨 **Personnaliser:**
- Modifier `src/action.ts` pour la logique du plugin
- Modifier `css/action.css` pour les styles
- Ajouter des features en TypeScript

🚀 **Déployer:**
- Compiler avec `npm run build`
- Copier `dist/` + `css/` + `imgs/` dans Stream Deck
- Partager le plugin avec d'autres
- Contribuer au projet

---

## Support rapide

💬 **Questions?**
- Consultez les FAQ dans README.md
- Créez une issue GitHub
- Rejoignez notre Discord

🐛 **Bug?**
- Décrivez le problème
- Joignez les logs
- Spécifiez votre OS

✨ **Feature?**
- Créez une suggestion
- Votez sur les existantes
- Contribuez le code

---

## Points clés à retenir

✅ **Obligatoire:**
- Clé API Steam valide
- Profil Steam public
- Connexion internet

✅ **Recommandé:**
- Mettre à jour Stream Deck
- Utiliser le dernier plugin
- Configurer le proxy pour éviter CORS

⚠️ **À éviter:**
- Partager votre clé API
- Exposer le proxy en ligne
- Désactiver les mises à jour

---

Bienvenue! 🎮 Profitez du plugin! 🚀
