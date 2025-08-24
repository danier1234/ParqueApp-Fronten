<template>
    <div class="flex h-screen w-16 flex-col justify-between border-e border-gray-100 bg-white overflow-visible">
        <div class="border-t border-gray-100">
        <div class="px-2">
            <div class="py-4">
            <router-link
                to="/admin-home"
                class="group relative flex justify-center rounded-sm px-2 py-1.5 overflow-visible"
                :class="isActive('/admin-home')"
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
                Panel De Administración
                </span>
            </router-link>
            </div>

            <ul class="space-y-1 border-t border-gray-100 pt-4">
            <li>
                <router-link
                to="/parking-management"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/parking-management')"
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
                    Gestión Del Parqueadero
                </span>
                </router-link>
            </li>

            <li>
                <router-link
                to="/operator-register"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/operator-register')"
                >
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-users-round">
                    <path d="M18 21a8 8 0 0 0-16 0"/>
                    <circle cx="10" cy="8" r="5"/>
                    <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>
                </svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                    Gestión Del Operario
                </span>
                </router-link>
            </li>

            <li>
                <router-link
                to="/reservations"
                class="group relative flex justify-center rounded-sm px-2 py-1.5"
                :class="isActive('/reservations')"
                >
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-ticket-check">
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
                    <path d="m9 12 2 2 4-4"/>
                </svg>
                <span
                    class="absolute left-full self-center mx-2 -translate-y-1/2 rounded-sm bg-gray-900 px-2 py-1.5 text-xs font-medium text-white 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 whitespace-nowrap"
                >
                    Reservas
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
