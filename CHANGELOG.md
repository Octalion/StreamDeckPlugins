# CHANGELOG

Tous les changements notables de ce projet seront documentés dans ce fichier.

## [1.0.0] - 2024-01-15

### ✨ Features
- Affichage d'une grille 4x3 des couvertures de jeux Steam
- Tri automatique par temps de jeu
- Actualisation automatique toutes les 5 secondes
- Lancement direct des jeux en cliquant sur leur couverture
- Configuration via interface Property Inspector
- Support du mode sombre
- Proxy CORS local pour contourner les restrictions d'API

### 🛠️ Ajouts
- Interface de configuration avec test de connexion
- Serveur proxy Express pour l'API Steam
- Documentation complète (README, guides avancés)
- CSS personnalisé pour Stream Deck
- Gestion des erreurs et messages de statut

### 📝 Documentation
- Guide d'installation
- Configuration du proxy
- Guide de personnalisation avancée
- Exemples d'utilisation

---

## À venir (Roadmap)

### [1.1.0] - Prochainement
- [ ] Support de multiples appareils Stream Deck
- [ ] Caching des données pour meilleure performance
- [ ] Affichage des jeux actuellement en cours de jeu
- [ ] Paramètres personnalisables (taille de grille, intervalle d'actualisation)
- [ ] Thèmes sombres/clairs
- [ ] Support des tags et filtrage

### [1.2.0] - À explorer
- [ ] Intégration Discord Rich Presence
- [ ] Notifications when friends play games
- [ ] Screenshots et vidéos Steam
- [ ] Statistiques de jeu
- [ ] Mode multi-joueur affichage

### [1.3.0] - Futur
- [ ] Support mobile
- [ ] Application web accompagnante
- [ ] Synchronisation cloud
- [ ] Base de données utilisateurs
- [ ] API publique pour d'autres plugins

---

## Notes de version détaillées

### v1.0.0
**Sortie initiale**

Features stables:
- ✅ Grille 4x3 fonctionnelle
- ✅ API Steam intégrée
- ✅ Interface de configuration complète
- ✅ Proxy CORS inclusdéploiement
- ✅ Documentation complète

Limitations connues:
- ⚠️ CORS peut être un problème sans proxy
- ⚠️ Clé API Steam exposée en local
- ⚠️ Pas de caching intégré
- ⚠️ Support Windows uniquement pour le moment

---

## Politique de versioning

Ce projet suit [Semantic Versioning](https://semver.org/):

- **MAJOR** (x.0.0): Changements incompatibles
- **MINOR** (0.x.0): Nouvelles fonctionnalités compatibles
- **PATCH** (0.0.x): Correctifs de bugs

---

## Comment contribuer

1. Consulter les issues existantes
2. Fork le projet
3. Créer une branche feature
4. Faire les changements
5. Tester localement
6. Soumettre une Pull Request

---

## Support et rapports de bugs

- 🐛 **Bugs**: Créer une issue avec le tag `bug`
- ✨ **Features**: Créer une issue avec le tag `enhancement`
- ❓ **Questions**: Créer une discussion

---

## License

MIT License - voir LICENSE.md

---

## Ressources de mise à jour

Pour rester informé des nouvelles versions:
- Watch le repository GitHub
- S'abonner aux releases
- Consulter les discussions
