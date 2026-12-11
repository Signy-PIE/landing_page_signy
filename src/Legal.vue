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
    <h1>Mentions légales et politique de confidentialité</h1>

    <section>
      <h2>1. Éditeur du site</h2>
      <p>Le présent site est édité par&nbsp;:</p>
      <p>{{ editor.name }}<br>{{ editor.address }}<br>Adresse électronique&nbsp;: <a :href="`mailto:${editor.email}`">{{ editor.email }}</a></p>
      <p>Directeur de la publication&nbsp;: {{ editor.director }}</p>
    </section>

    <section>
      <h2>2. Hébergement</h2>
      <p>Le site est hébergé par&nbsp;:</p>
      <p>{{ host.name }}<br>{{ host.address }}</p>
      <p>Les serveurs sont situés en France, dans le centre de données d'OVHcloud à Gravelines (Nord).</p>
    </section>

    <section>
      <h2>3. Protection des données personnelles</h2>
      <p>
        L'équipe du projet Signy, responsable du traitement, traite les données personnelles collectées sur ce site conformément
        au Règlement (UE) 2016/679 (RGPD) et à la loi n°&nbsp;78-17 du 6&nbsp;janvier&nbsp;1978 modifiée, dite «&nbsp;Informatique et Libertés&nbsp;».
      </p>
      <ul>
        <li><strong>Donnée collectée&nbsp;:</strong> l'adresse électronique renseignée dans le formulaire d'inscription à la liste d'attente.</li>
        <li><strong>Finalités&nbsp;:</strong> informer les personnes inscrites du lancement de Signy, leur transmettre un accès en avant-première et leur adresser les actualités du projet.</li>
        <li><strong>Base légale&nbsp;:</strong> le consentement de la personne concernée, recueilli lors de l'inscription (article 6.1.a du RGPD).</li>
        <li><strong>Destinataires&nbsp;:</strong> les membres de l'équipe Signy et la société Brevo (Sendinblue SAS), sous-traitant chargé de la gestion de la liste d'attente. Les adresses ne sont ni vendues, ni louées, ni cédées à des tiers.</li>
        <li><strong>Lieu de stockage&nbsp;:</strong> les serveurs de Brevo, situés dans l'Union européenne.</li>
        <li><strong>Durée de conservation&nbsp;:</strong> jusqu'à la désinscription de la personne concernée et, au plus tard, douze mois après le lancement de Signy.</li>
      </ul>
    </section>

    <section>
      <h2>4. Inscription des mineurs</h2>
      <p>
        L'inscription à la liste d'attente est réservée aux personnes âgées de 15&nbsp;ans et plus.
        Si un mineur de moins de 15&nbsp;ans s'est inscrit, lui-même ou ses représentants légaux peuvent demander la suppression
        de son adresse en écrivant à <a :href="`mailto:${editor.email}`">{{ editor.email }}</a>.
      </p>
    </section>

    <section>
      <h2>5. Exercice de vos droits</h2>
      <p>
        Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et de portabilité de vos données.
        Vous pouvez également retirer votre consentement à tout moment, au moyen du lien de désinscription figurant dans chaque message.
        Ce retrait ne remet pas en cause la licéité des traitements effectués auparavant.
      </p>
      <p>
        Ces droits s'exercent par courrier électronique à l'adresse <a :href="`mailto:${editor.email}`">{{ editor.email }}</a>.
        Une réponse vous sera apportée dans un délai d'un mois à compter de la réception de votre demande.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la Commission nationale
        de l'informatique et des libertés (<a href="https://www.cnil.fr" target="_blank" rel="noopener">CNIL</a>).
      </p>
    </section>

    <section>
      <h2>6. Cookies</h2>
      <p>Le site ne dépose aucun cookie publicitaire, de suivi ou de mesure d'audience.</p>
    </section>

    <section id="politique-video">
      <h2>7. Politique vidéo et utilisation de la caméra</h2>
      <p>
        L'utilisation de l'application Signy nécessitera l'accès à la caméra de l'appareil de l'utilisateur, afin de lui permettre
        de pratiquer les signes. Cet accès sera soumis à son autorisation préalable, qu'il pourra retirer à tout moment dans les
        réglages de son appareil. Sans cette autorisation, les fonctionnalités reposant sur la caméra ne seront pas disponibles.
      </p>
      <p>
        Le présent site n'accède pas à la caméra et ne collecte aucune image ni vidéo des visiteurs.
        L'inscription à la liste d'attente ne vaut pas autorisation d'accès à la caméra.
      </p>
      <p>
        Les conditions de traitement des images, notamment leur éventuel enregistrement, leur durée de conservation et leurs
        destinataires, seront précisées dans la politique de confidentialité de l'application, portée à la connaissance des
        utilisateurs avant toute activation de la caméra.
      </p>
    </section>

    <section>
      <h2>8. Propriété intellectuelle</h2>
      <p>
        L'ensemble des éléments composant le site, notamment les textes, les illustrations, les logos et le nom Signy, est protégé
        au titre de la propriété intellectuelle. Toute reproduction ou représentation, totale ou partielle, sans autorisation
        préalable de l'éditeur est interdite, sous réserve des exceptions prévues par la loi.
      </p>
    </section>

    <p><a href="/">← Retour à l'accueil</a></p>
  </main>
</template>
