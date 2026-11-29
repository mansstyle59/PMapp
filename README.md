# Panier Malin

Appli web pour planifier 7 dîners selon un budget, avec la liste de courses par rayon, les recettes pas à pas et un minuteur.

## Structure

- `src/head.html` : styles et structure de la page
- `src/logic.js` : ingrédients, recettes et calcul du plan
- `src/ui.js` : affichage et interactions
- `build.sh` : assemble le tout dans `_site/index.html`

## Publication

Chaque envoi sur `main` publie le site avec GitHub Actions (`.github/workflows/pages.yml`).

## Sécurité

- Aucune clé secrète dans le code. La seule clé est la clé publique `pk_` de logo.dev, prévue pour être visible.
- Une politique de sécurité du contenu (CSP) limite les sources autorisées : polices Google, logos logo.dev et rien d'autre.
- Les données restent sur l'appareil (localStorage). Aucun envoi vers un serveur.
- Le workflow n'a que les droits nécessaires à la publication.
