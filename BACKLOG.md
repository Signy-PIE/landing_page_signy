# Backlog – Landing page Signy

État au 2 décembre 2026. Stack : Vue 3 + Vite, deux pages (`index.html`, `mentions-legales.html`).
Lancer en local : `npm install` puis `npm run dev`. Build : `npm run build` → `dist/`.

---

## 1. Bloquant avant la mise en ligne

- [ ] **Faire relire la page légale** (`src/Legal.vue`) : tous les champs sont remplis. Ajouter le numéro de téléphone d'OVH, à relever sur son site officiel.
- [ ] **Vérifier que `contact@signy.site` reçoit bien les emails** : l'adresse est publiée dans la page légale pour les demandes de suppression.
- [ ] **Mettre en ligne chez OVH.**
  Lancer `npm run build`, puis envoyer le contenu de `dist/` à la racine web de l'hébergement. Si l'hébergeur change, mettre à jour `src/Legal.vue`.
  *Fait quand* : le site répond sur le domaine final.
- [ ] **Déployer à la racine d'un domaine**: les liens sont absolus (`/mentions-legales.html`, `/#waitlist`, `/favicon.png`).
  Un déploiement dans un sous-dossier (ex. GitHub Pages `user.github.io/signy/`) casse ces liens. Dans ce cas, définir `base` dans `vite.config.js`.
  *Fait quand* : les liens du bas de page, le favicon et la page légale marchent en production.

## 2. À fournir / décider par le porteur du projet (pas des tâches dev)

- [ ] Supprimer la liste Brevo au plus tard 12 mois après le lancement (durée annoncée dans `src/Legal.vue`).
- [ ] Traitement des vidéos dans l'app (sur l'appareil ou serveur, enregistrement, durée, destinataires, mineurs) : à décider, puis à détailler dans la politique de confidentialité de l'app avant son lancement. La page légale l'annonce (section 7 de `src/Legal.vue`).
- [ ] URLs des réseaux sociaux. Les ajouter dans `socials` en haut de `src/App.vue` : une icône s'affiche dès que son `href` est rempli.
- [ ] Double opt-in Brevo (optionnel) : actuellement en inscription simple. S'il est activé, changer le message de succès dans `src/components/WaitlistForm.vue`.
- [ ] Supprimer de la liste Brevo le contact de test `pas-un-email`, s'il existe.
- [ ] Confirmer la police de la maquette Figma. Le site utilise `Helvetica Neue` en priorité (Mac/iOS), puis `Inter Tight` (embarquée, utilisée partout ailleurs) : le rendu diffère légèrement selon l'appareil.

## 3. À corriger / améliorer (dev)

- [ ] **Contraste insuffisant (accessibilité WCAG)** : `src/style.css`, variable `--pink: #ff62bb`.
  - « la LSF » rose sur fond crème : **2,1:1** (minimum 3:1 pour un grand titre).
  - Texte blanc sur les boutons roses (`.btn-pink`, bloc final) : **2,72:1** (minimum 4,5:1).
  À arbitrer avec le design : rose plus foncé, ou texte du bouton en violet foncé `--ink`.
  *Fait quand* : les ratios sont conformes (vérifier avec un outil de contraste).
- [ ] **Images floues sur écrans Retina** : `src/assets/hands-blue.png`, `hands-heart.png`, `hands-small.png`, `flower.png`, `logo.png` et les icônes sont exportées en 1×. Seul `phone.png` est en 2×.
  Ré-exporter en @2x depuis Figma, de préférence en WebP, et garder les mêmes noms de fichiers.
- [ ] **Illustrations du haut de page en positions fixes (px)**, calées pour 1512px (`.art-blue`, `.art-pink`, `.hero-flower` dans `src/style.css`).
  Rendu propre de 320 à 1920px, mais moins fidèle entre les deux. Pas de largeur maximale du contenu au-delà de 1920px.
- [ ] **Menu burger mobile** (`<details class="menu">` dans `src/App.vue`) : avec les réseaux masqués, il ne contient plus qu'un bouton. *À vérifier* : le panneau reste-t-il ouvert après un clic sur « Rejoindre la waitlist » ?
  À décider : le garder, le refermer au clic, ou le remplacer par un simple bouton tant qu'il n'y a pas de réseaux.
- [ ] **URL du formulaire Brevo codée en dur** dans `src/components/WaitlistForm.vue` (`BREVO_FORM_URL`). Pas de risque, l'URL est publique.
  Optionnel : la passer en variable d'environnement `VITE_BREVO_FORM_URL` pour avoir une liste de test séparée.
- [ ] **Icônes non utilisées** : `public/icon-512.png` (et le logo 138px fourni) ne servent à rien pour l'instant. Soit ajouter un `manifest.webmanifest`, soit les supprimer.
  `public/apple-touch-icon.png` a un fond transparent : iOS l'affichera sur fond noir. Prévoir une version 180×180 sur fond crème.
- [ ] **Outillage** : pas de lint, de tests ni de CI. Au minimum, un `npm run build` en CI sur chaque PR.

## 4. Écarts volontaires avec la maquette (pour mettre à jour le Figma)

- Fautes corrigées : « Un suivi », « Choisis ta leçon », « Apprends avec des vidéos », « des signes qui s'adaptent ».
- Cartes desktop : la maquette répète « Des leçons interactives » sur trois cartes. Le site utilise les titres de la version mobile.
- Bandeau violet du bas : les deux coins du haut sont arrondis sur ordinateur (la maquette n'arrondit que le gauche).
- Dégradé de la section « 3 étapes » refait en CSS, sans le grain de l'image d'origine (2,4 Mo).
- Texte du bloc final : « Reçois ton accès en avant-première pour être le premier à tester Signy. » (remplace le Lorem ipsum).
- Ajouts hors maquette : mention RGPD sous chaque formulaire, bandeau légal en bas de page, page mentions légales.

## 5. Plus tard (décidé, pas prioritaire)

- [ ] **PostHog** (suivi des visites et des inscriptions). ⚠️ Avant activation : mettre à jour la section « Cookies » de `src/Legal.vue`. Selon la configuration (cookies ou non), il faudra peut-être aussi une bannière de consentement.
- [ ] Balises Open Graph + image de partage 1200×630 (aperçu sur WhatsApp, LinkedIn…).
- [ ] Vidéo de démo (un signe ou l'app en action).
- [ ] Preuve sociale (nombre d'inscrits, témoignages, partenaires).
- [ ] FAQ (prix, date de sortie, iOS/Android, implication de personnes sourdes).

---

## Repères dans le code

| Fichier | Rôle |
|---|---|
| `src/App.vue` | Landing page (listes `socials`, `features`, `steps` en haut) |
| `src/components/WaitlistForm.vue` | Formulaire email → Brevo (états envoi / succès / erreur) |
| `src/Legal.vue` | Page mentions légales et confidentialité |
| `src/style.css` | Tous les styles ; breakpoints à 1100px (tablette), 760px (mobile), 380px (petits mobiles) |
| `public/` | Favicons (servis tels quels) |
| `vite.config.js` | Build multi-pages (`index.html` + `mentions-legales.html`) |
