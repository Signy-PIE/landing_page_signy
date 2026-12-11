<script setup>
import WaitlistForm from './components/WaitlistForm.vue'
import iconPlay from './assets/icon-play.png'
import iconProgress from './assets/icon-progress.png'
import iconFlash from './assets/icon-flash.png'
import iconGroup from './assets/icon-group.png'
import instagram from './assets/instagram.png'
import facebook from './assets/facebook.png'
import linkedin from './assets/linkedin.png'

// Fill in each href when the account is ready: icons with an empty href are hidden.
const socials = [
  { name: 'Instagram', icon: instagram, href: '' },
  { name: 'Facebook', icon: facebook, href: '' },
  { name: 'LinkedIn', icon: linkedin, href: '' },
].filter((s) => s.href)

const features = [
  { icon: iconPlay, title: 'Des leçons interactives', text: 'Des vidéos, des signes qui s’adaptent à toi !' },
  { icon: iconProgress, title: 'Un suivi des progressions', text: 'Chaque petit signe est une grande victoire !' },
  { icon: iconFlash, title: 'Ludique et motivant', text: 'Des défis pour apprendre sans t’ennuyer.' },
  { icon: iconGroup, title: 'Accessible à tous', text: 'Débutant ? Aucun souci, Signy est là !' },
]

const steps = ['Choisis ta leçon', 'Apprends avec des vidéos', 'Progresse à ton rythme']
</script>

<template>
  <header class="header">
    <a href="#" class="logo"><img src="./assets/logo.png" alt="Signy" width="189" height="60"></a>
    <nav class="nav">
      <a v-for="s in socials" :key="s.name" :href="s.href" :aria-label="s.name"><img :src="s.icon" alt=""></a>
      <a href="#waitlist" class="btn btn-small">Rejoindre la waitlist</a>
    </nav>
    <details class="menu">
      <summary aria-label="Menu"><span></span><span></span><span></span></summary>
      <div class="menu-panel">
        <a href="#waitlist" class="btn btn-small">Rejoindre la waitlist</a>
        <div v-if="socials.length" class="menu-socials">
          <a v-for="s in socials" :key="s.name" :href="s.href" :aria-label="s.name"><img :src="s.icon" alt=""></a>
        </div>
      </div>
    </details>
  </header>

  <main>
    <section class="hero">
      <img class="hero-flower" src="./assets/flower.png" alt="" aria-hidden="true">
      <div class="hero-text">
        <p class="pill"><img src="./assets/wave.png" alt="" width="23" height="23">Apprendre la LSF, simplement</p>
        <h1>Signy l’app pour apprendre <em>la LSF</em><br> à ton rythme</h1>
        <p class="hero-lead">Apprends la langue des signes française en t'amusant,<br class="br-desktop"> à ton rythme et où tu veux&nbsp;!</p>
        <WaitlistForm class="hero-form" variant="dark" />
      </div>
      <div class="hero-art" aria-hidden="true">
        <img class="art-blue" src="./assets/hands-blue.png" alt="">
        <img class="art-pink" src="./assets/hands-heart.png" alt="">
      </div>
    </section>

    <section class="features">
      <article v-for="f in features" :key="f.title" class="card">
        <img :src="f.icon" alt="" width="55" height="55">
        <div><h3>{{ f.title }}</h3><p>{{ f.text }}</p></div>
      </article>
    </section>

    <section class="how">
      <p class="pill"><img src="./assets/wave.png" alt="" width="23" height="23">Comment ça marche&nbsp;?</p>
      <h2>Apprendre la LSF en 3 étapes</h2>
      <div class="how-body">
        <img class="phone" src="./assets/phone.png" alt="Aperçu de l'app Signy : liste des leçons" width="296" height="382">
        <ol class="steps">
          <li v-for="s in steps" :key="s">{{ s }}</li>
        </ol>
      </div>
    </section>
  </main>

  <section class="cta" id="waitlist">
    <img class="cta-art" src="./assets/hands-small.png" alt="" width="96" height="88">
    <div class="cta-text">
      <h2>Rejoins la waitlist&nbsp;!</h2>
      <p>Reçois ton accès en avant-première pour être le premier à tester Signy.</p>
    </div>
    <WaitlistForm class="cta-form" variant="pink" />
  </section>

  <footer class="legal-bar">
    <p>Ton email sert uniquement à t'envoyer l'annonce du lancement et les actualités de Signy. Il est stocké chez Brevo, en Europe, n'est jamais revendu, et tu peux te désinscrire à tout moment.</p>
    <p>© {{ new Date().getFullYear() }} Signy · <a href="/mentions-legales.html">Mentions légales et confidentialité</a></p>
  </footer>
</template>
