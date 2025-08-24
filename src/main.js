import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { faFacebook, faApple, faGoogle } from '@fortawesome/free-brands-svg-icons'
import { faEye, faEyeSlash, faCircleCheck, faUserXmark, faCalendarDays, faCheck, faCircleInfo, faSquareParking, faTrashCan, faMagnifyingGlass, faLocationDot, fas  } from '@fortawesome/free-solid-svg-icons'

library.add(faFacebook, faGoogle, faApple, faEye, faEyeSlash, faCircleCheck, faUserXmark, faCalendarDays, faCheck, faCircleInfo, faSquareParking, faTrashCan, faMagnifyingGlass, faLocationDot, fas)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(router)

app.mount('#app')
