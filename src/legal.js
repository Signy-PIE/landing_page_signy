import { createApp } from 'vue'
import { installErrorTracking } from './posthog'
import Legal from './Legal.vue'
import '@fontsource/inter-tight/400.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource/inter-tight/700.css'
import './style.css'

const app = createApp(Legal)
installErrorTracking(app)
app.mount('#app')
