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

### Analyse photo

L'analyse passe par `worker/analyse.js`, un Cloudflare Worker. Par défaut, il utilise l'IA de Cloudflare (Workers AI, modèle Gemma 3, quota gratuit quotidien) : aucune clé à gérer. En option, il peut utiliser Claude si le secret `ANTHROPIC_API_KEY` est posé.

Il n'accepte que les requêtes du site, limite à 10 analyses par minute et par adresse, contrôle les images, ne garde aucune photo et ne renvoie que des clés d'ingrédients connues.

Mise en ligne automatique (GitHub Actions, `.github/workflows/worker.yml`) :

1. Cloudflare → Mon profil → Jetons d'API → Créer un jeton → modèle « Modifier les Workers Cloudflare ».
2. GitHub → dépôt PMapp → Settings → Secrets and variables → Actions : ajouter `CLOUDFLARE_API_TOKEN` (le jeton) et `CLOUDFLARE_ACCOUNT_ID` (l'identifiant du compte, visible sur la page d'accueil Cloudflare).
3. Onglet Actions → « Publier le serveur d'analyse photo » → Run workflow.
4. Reporter l'adresse obtenue (`https://panier-malin-analyse.<sous-domaine>.workers.dev`) dans `ANALYZE_URL` (`src/ui.js`) et dans `connect-src` (CSP de `src/head.html`).
