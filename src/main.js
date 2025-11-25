
import { createApp } from 'vue'
import i18n from './i18n.js'
import App from './App.vue'
import router from './router' // Import the router instance

const app = i18n(createApp(App))
app.use(router) // Use the router
app.mount('#app')