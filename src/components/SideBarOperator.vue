<template>
    <div class="flex h-screen w-16 flex-col justify-between border-e border-gray-100 bg-white overflow-visible">
        <div class="border-t border-gray-100">
        <div class="px-2">
            <div class="py-4">
            <router-link
                to="/operator-home"
                class="group relative flex justify-center rounded-sm px-2 py-1.5 overflow-visible"
                :class="isActive('/operator-home')"
            >
                <svg xmlns="http://www.w3.org/2000/svg"
                width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-chart-pie">
                <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/>
                <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                </svg>
                <span
                class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                Panel De Ocupación
                </span>
            </router-link>
            </div>

            <ul class="space-y-1 border-t border-gray-100 pt-4">
            <li>
                <router-link
                to="/register-ocupation"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/register-ocupation')"
                >
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="26" height="26" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-square-parking">
                    <rect width="18" height="18" x="3" y="3" rx="2"/>
                    <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
                </svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                    Registrar Ocupación
                </span>
                </router-link>
            </li>

            <li>
                <router-link
                to="/scan-qr"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/scan-qr')"
                >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scan-qr-code-icon lucide-scan-qr-code"><path d="M17 12v4a1 1 0 0 1-1 1h-4"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M17 8V7"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M7 17h.01"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="5" height="5" rx="1"/></svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                    Escanear QR 
                </span>
                </router-link>
            </li>

            <li>
                <router-link
                to="/user-info"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/user-info')"
                >
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-user-round">
                    <circle cx="12" cy="8" r="5"/>
                    <path d="M20 21a8 8 0 0 0-16 0"/>
                </svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                    Tu Información
                </span>
                </router-link>
            </li>
            </ul>
        </div>
        </div>

        <div class="sticky inset-x-0 bottom-0 border-t border-gray-100 bg-white p-2">
            <button @click="openModal" class="group relative flex justify-center rounded-sm px-2 py-1.5 text-gray-500 hover:bg-gray-50 hover:text-gray-700"
            >
                <svg xmlns="http://www.w3.org/2000/svg"
                width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-log-out">
                <path d="m16 17 5-5-5-5"/>
                <path d="M21 12H9"/>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                </svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                Cerrar Sesión
                </span>
            </button>
        </div>
    </div>

    <ModalLogout
    :show="showModalLogout"
    @close="closeModal"
    @accept="handleAccept"
    />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { handleLogout } from '@/composables/shared/useAuth'
import ModalLogout from "@/components/ModalLogout.vue"

const router = useRouter()
const route = useRoute()
const showModalLogout = ref(false)

const isActive = (path) => {
return route.path === path
    ? 'bg-blue-50 text-blue-700'
    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
}

const openModal = () => {
    showModalLogout.value = true
}

const closeModal = () => {
    showModalLogout.value = false
}

const handleAccept = () => {
    showModalLogout.value = false
    handleLogout(router)
}
</script>
