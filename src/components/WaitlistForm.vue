<script setup>
import { ref } from 'vue'
import posthog from 'posthog-js'

const props = defineProps({ variant: { type: String, default: 'dark' } })

// Public Brevo subscription form endpoint (no secret: safe to ship in the bundle).
const BREVO_FORM_URL = 'https://f9495f44.sibforms.com/serve/MUIFAPKuhcL0Q8BAy9tYnBNns7Eezs_IIZM9ITDroZm3LqUsbVJ9APn1W-RYLiPTopjHkzzFdXilgRGY-cDlhyMVq3tpn_AUMH5LInEkDY-cvtNlELGbiC56zEIayMtNgRpUJ2RCBA4qi2MwMU1jg50T854rEn6Bj9CqrRnaqIEUObR3944WxDD1H0wJOmac8xy4TKHFy4M5FeQirA=='

const email = ref('')
const status = ref('idle') // idle | sending | done | error

async function submit() {
  status.value = 'sending'
  const body = new FormData()
  body.append('EMAIL', email.value.trim())
  body.append('email_address_check', '') // Brevo honeypot, must stay empty
  body.append('locale', 'fr')
  try {
    const res = await fetch(`${BREVO_FORM_URL}?isAjax=1`, { method: 'POST', body })
    const data = await res.json()
    status.value = res.ok && data.success ? 'done' : 'error'
    if (status.value === 'done') {
      posthog.capture('waitlist_joined', { form_variant: props.variant })
      posthog.logger?.info('waitlist signup accepted', { form_variant: props.variant })
    } else {
      posthog.logger?.warn('waitlist signup rejected by Brevo', { form_variant: props.variant, http_status: res.status })
      posthog.capture('waitlist_signup_failed', { form_variant: props.variant, reason: 'rejected' })
    }
  } catch {
    status.value = 'error'
    posthog.logger?.error('waitlist signup request failed', { form_variant: props.variant, reason: 'network_error' })
    posthog.capture('waitlist_signup_failed', { form_variant: props.variant, reason: 'network_error' })
  }
}
</script>

<template>
  <p v-if="status === 'done'" class="thanks" role="status">
    Merci&nbsp;! Tu es sur la liste, on te prévient dès le lancement 💜
  </p>
  <div v-else class="waitlist">
    <form class="waitlist-form" @submit.prevent="submit">
      <label class="field">
        <img src="../assets/mail.png" alt="" width="24" height="24">
        <input v-model="email" type="email" name="email" placeholder="Ton email" aria-label="Ton email" autocomplete="email" required>
      </label>
      <button :class="['btn', `btn-${variant}`]" type="submit" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Envoi…' : 'Rejoindre la waitlist' }}
        <img src="../assets/arrow.png" alt="" width="23" height="8">
      </button>
    </form>
    <p v-if="status === 'error'" class="form-error" role="alert">Oups, l'inscription n'a pas marché. Réessaie dans un instant.</p>
    <p class="legal">En t'inscrivant, tu confirmes avoir 15 ans ou plus et tu acceptes de recevoir par email l'annonce du lancement et les actualités de Signy. Désinscription possible à tout moment. <a href="/mentions-legales.html">En savoir plus</a></p>
  </div>
</template>
