<script setup>
const editor = {
  name: 'Signy, projet étudiant (non immatriculé)',
  address: '47 boulevard de Pesaro, 92000 Nanterre',
  email: 'contact@signy.site',
  director: 'Thomas Candille',
}
const host = {
  name: 'OVH SAS (RCS Lille Métropole 424 761 419)',
  address: '2 rue Kellermann, 59100 Roubaix, France',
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
      <p>{{ editor.name }}<br>{{ editor.address }}<br>Contact : <a :href="`mailto:${editor.email}`">{{ editor.email }}</a></p>
      <p>Directeur de la publication : {{ editor.director }}</p>
    </section>

    <section>
      <h2>Hébergement</h2>
      <p>{{ host.name }}<br>{{ host.address }}</p>
    </section>

    <section>
      <h2>Collecte de ton adresse email</h2>
      <p>Quand tu rejoins la waitlist, l'équipe du projet Signy, responsable du traitement, collecte uniquement ton adresse email.</p>
      <ul>
        <li><strong>Pourquoi :</strong> t'annoncer le lancement de Signy, t'envoyer ton accès en avant-première et te donner des actualités du projet.</li>
        <li><strong>Sur quelle base :</strong> ton consentement, donné en t'inscrivant.</li>
        <li><strong>Où elle est stockée :</strong> chez Brevo (Sendinblue SAS), notre prestataire de gestion de la liste d'attente, sur des serveurs situés dans l'Union européenne.</li>
        <li><strong>Qui y a accès :</strong> uniquement l'équipe Signy, et Brevo en tant que prestataire technique. Ton adresse n'est jamais vendue ni partagée.</li>
        <li><strong>Combien de temps :</strong> jusqu'à ta désinscription, et au plus tard 12 mois après le lancement de Signy.</li>
      </ul>
    </section>

    <section>
      <h2>Si tu as moins de 15 ans</h2>
      <p>
        L'inscription à la waitlist est réservée aux personnes de 15 ans et plus.
        Si un enfant de moins de 15 ans s'est inscrit, lui ou ses parents peuvent nous écrire à
        <a :href="`mailto:${editor.email}`">{{ editor.email }}</a> : nous supprimerons son adresse.
      </p>
    </section>

    <section>
      <h2>Tes droits</h2>
      <p>
        Tu peux retirer ton consentement et te désinscrire à tout moment, grâce au lien présent dans chacun de nos emails.
        Tu peux aussi demander à accéder à tes données, les récupérer, les corriger, en limiter l'utilisation ou les supprimer en écrivant à
        <a :href="`mailto:${editor.email}`">{{ editor.email }}</a>. Nous te répondrons dans un délai d'un mois.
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
