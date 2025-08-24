<template>
<div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>
    
        <div class="flex flex-row w-full justify-center items-start">
            <SideBar />
            <div class="flex flex-row w-full justify-center items-start my-8">
                <h2 class="text-2xl sm:text-3xl font-medium text-center text-darkblue font-urbanist">Panel De Administración</h2>
            </div>
            
    </div>
</div>  
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { handleParkingInfo, handleHasParqueadero } from '@/composables/admin/useParkingInfo'
import Navbar from '@/components/Navbar.vue'
import SideBar from '@/components/SideBar.vue'

const router = useRouter()
const route = useRoute()

onMounted(async () => {
    // Valida si el admin posee un parqueadero
    await handleParkingInfo();
    // Permite redireccionar a ParkingRegister mientras hasParqueadero sea false
    await handleHasParqueadero(router);
})
</script>