import { createApp } from 'vue'
import { installErrorTracking } from './posthog'
import App from './App.vue'
import '@fontsource/inter-tight/400.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource/inter-tight/700.css'
import './style.css'

const app = createApp(App)
installErrorTracking(app)
app.mount('#app')
