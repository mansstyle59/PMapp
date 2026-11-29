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

## Frigo et placards

L'écran « Mon frigo et placards » garde le stock et les appareils sur le téléphone. Le stock est conservé même après « Recommencer ». Les menus favorisent les recettes qui utilisent ce stock. Dans la liste de courses, ce que vous avez déjà est mis à part.

### Analyse photo (à brancher)

L'analyse des photos passe par `worker/analyse.js`, un Cloudflare Worker qui garde la clé IA secrète. Il n'accepte que les requêtes du site, limite à 10 analyses par minute et par adresse, contrôle les images, ne garde aucune photo et ne renvoie que des clés d'ingrédients connues.

Mise en route :

1. `cd worker && npx wrangler deploy`
2. `npx wrangler secret put ANTHROPIC_API_KEY`
3. Dans `src/ui.js`, mettre l'adresse du Worker dans `ANALYZE_URL`.
4. Dans `src/head.html`, ajouter cette adresse à `connect-src` dans la règle CSP.

Pensez à fixer une limite de dépense mensuelle dans la console Anthropic.
