# Panier Malin

Appli web pour planifier 7 dîners selon un budget, avec la liste de courses par rayon, les recettes pas à pas et un minuteur.

## Structure

- `src/head.html` : styles et structure de la page
- `src/logic.js` : ingrédients, recettes et calcul du plan
- `src/ui.js` : affichage et interactions
- `build.sh` : assemble le tout dans `_site/index.html`

## Publication

Chaque envoi sur `main` publie le site avec GitHub Actions (`.github/workflows/pages.yml`).

## Hors ligne et sauvegarde

- `src/sw.js` met l'appli en cache : elle s'ouvre et fonctionne sans réseau (pratique au magasin), puis se met à jour quand le réseau revient.
- `src/manifest.webmanifest` et les icônes permettent l'installation sur l'écran d'accueil.
- Profil → Mes données : « Sauvegarder » crée un fichier, « Restaurer » le recharge. Safari peut effacer les données d'un site peu utilisé : gardez une copie.

## Sécurité

- Aucune clé secrète dans le code. La seule clé est la clé publique `pk_` de logo.dev, prévue pour être visible.
- Une politique de sécurité du contenu (CSP) limite les sources autorisées : polices Google, logos logo.dev et rien d'autre.
- Les données restent sur l'appareil (localStorage). Aucun envoi vers un serveur, aucune photo.
- Le workflow n'a que les droits nécessaires à la publication.

## Stock, repas et courses

- **Mon frigo et placards** : le stock avec les quantités (+, −, « Fini »), une recherche et l'ajout d'un produit en un toucher (un paquet). Gardé sur le téléphone, même après « Recommencer ».
- **Repas** : « Repas prêt » en mode cuisine, ou « Déjà cuisiné », retire les ingrédients utilisés du stock.
- **Courses** : la liste ne montre que ce qui manque, avec le format d'achat (« 1 × paquet de 500 g »). On peut ajouter un produit à la main. « J'ai fait les courses » range les articles cochés dans le stock, en paquets entiers.
- **Menus** : ils favorisent les recettes qui utilisent le stock.

Catalogue : 78 produits et 91 recettes originales (78 dîners, 13 midis), avec étapes.
