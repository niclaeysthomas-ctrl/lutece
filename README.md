# LUTÈCE — carto souterraine offline

Application web de cartographie des catacombes, pensée pour fonctionner **sans réseau sous terre**.

## Pour l'utiliser

Ouvre le lien GitHub Pages sur ton téléphone, puis **« Ajouter à l'écran d'accueil »**.

**Avant chaque descente (en surface, avec réseau) :**
1. Ouvre l'app.
2. Onglet **Sécu → « Télécharger la carte pour offline »** (~18 Mo, une seule fois).
3. Vérifie en **mode avion** que la carte s'affiche toujours.

## Fonctionnement

- **Carte** : la carte Nautilus en tuiles (zoom profond), marqueurs de plaques d'accès (ouverte / fermée / soudée) avec date de vérification, dangers, eau, chatières… + itinéraires tracés à la main.
- **Explo** : tableau libre (dessin + texte, zoom infini) et fiches de salles numérotées avec photos.
- **Journal** : historique des sorties.
- **Sécu** : checklist, rappel de légalité, stats.

## Équipe & identités

Chacun choisit son **nom + couleur** au premier lancement. Tout ce que tu ajoutes est signé et coloré à ton nom.

**Il n'y a pas de serveur** (impossible sous terre). Pour partager vos trouvailles :
1. Chacun modifie sa copie hors-ligne.
2. De retour en surface : **Sécu → Exporter (JSON)** → envoie le fichier (AirDrop / WhatsApp).
3. Les autres font **Importer / fusionner** : les données se combinent, la vérification la plus récente gagne sur chaque plaque.

Exportez après chaque sortie : c'est votre sauvegarde ET votre synchro.

## Technique

Fichier unique `index.html` (aucune dépendance), tuiles dans `tiles/`, service worker `sw.js` pour le cache offline. Données locales (localStorage + IndexedDB pour les photos).
