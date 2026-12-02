<script setup>
// TODO before going live: replace every "[À compléter]" with the real information.
const editor = {
  name: '[À compléter : nom et prénom, ou raison sociale et forme juridique]',
  address: '[À compléter : adresse postale]',
  email: '[À compléter : email de contact]',
  siret: '[À compléter : SIRET ou RCS, si la structure est immatriculée]',
  director: '[À compléter : nom du directeur de la publication]',
}
const host = {
  name: '[À compléter : hébergeur, ex. Netlify, Inc. ou Vercel Inc.]',
  address: '[À compléter : adresse de l’hébergeur]',
}
</script>

<template>
  <header class="header">
    <a href="/" class="logo"><img src="./assets/logo.png" alt="Signy – retour à l'accueil" width="189" height="60"></a>
    <a href="/#waitlist" class="btn btn-small">Rejoindre la waitlist</a>
  </header>

  <main class="legal-page">
    <h1>Mentions légales et confidentialité</h1>

    <section>
      <h2>Éditeur du site</h2>
      <p>{{ editor.name }}<br>{{ editor.address }}<br>Contact : {{ editor.email }}<br>{{ editor.siret }}</p>
      <p>Directeur de la publication : {{ editor.director }}</p>
    </section>

    <section>
      <h2>Hébergement</h2>
      <p>{{ host.name }}<br>{{ host.address }}</p>
    </section>

    <section>
      <h2>Collecte de ton adresse email</h2>
      <p>Quand tu rejoins la waitlist, nous collectons uniquement ton adresse email.</p>
      <ul>
        <li><strong>Pourquoi :</strong> te prévenir du lancement de Signy et t'envoyer ton accès en avant-première.</li>
        <li><strong>Sur quelle base :</strong> ton consentement, donné en t'inscrivant.</li>
        <li><strong>Où elle est stockée :</strong> chez Brevo (Sendinblue SAS), notre outil d'emailing, sur des serveurs situés dans l'Union européenne.</li>
        <li><strong>Qui y a accès :</strong> uniquement l'équipe Signy. Ton adresse n'est jamais vendue ni partagée.</li>
        <li><strong>Combien de temps :</strong> jusqu'à ta désinscription, et au plus 3 ans après notre dernier échange avec toi.</li>
      </ul>
    </section>

    <section>
      <h2>Tes droits</h2>
      <p>
        Tu peux te désinscrire à tout moment grâce au lien présent dans chacun de nos emails.
        Tu peux aussi demander à accéder à tes données, les corriger ou les supprimer en écrivant à {{ editor.email }}.
        Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la
        <a href="https://www.cnil.fr" target="_blank" rel="noopener">CNIL</a>.
      </p>
    </section>

    <section>
      <h2>Cookies</h2>
      <p>Ce site ne dépose aucun cookie de suivi ni de publicité.</p>
    </section>

    <section>
      <h2>Propriété intellectuelle</h2>
      <p>Les textes, illustrations, logos et la marque Signy sont la propriété de leur éditeur. Toute reproduction sans autorisation est interdite.</p>
    </section>

    <p><a href="/">← Retour à l'accueil</a></p>
  </main>
</template>
