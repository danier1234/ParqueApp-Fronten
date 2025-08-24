<template>
    <div class="h-screen flex flex-col bg-white font-urbanist">
        
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>

        <div class="flex flex-row w-full justify-center items-start">
            <SideBar />

            <div class="flex-1 overflow-y-auto flex flex-col items-center p-6">

                    <!-- Botón ParkingPreview-->
                <RouterLink to="/parking-preview" class="absolute top-6 sm:top-20 right-6">
                    <font-awesome-icon :icon="['fas', 'square-parking']" class="w-8 h-8 sm:w-10 sm:h-10 text-darkblue" />
                </RouterLink>
                <div class="flex flex-col w-full gap-14 sm:justify-center items-center mt-20 sm:mt-16">
                    <h2 class="text-2xl sm:text-3xl md:text-4xl font-medium text-center text-darkblue font-urbanist">Gestión Del Parqueadero</h2>
                    <!-- Contenedor ParkingInfo -->
                    <div class="flex justify-center items-center w-full">
                        <RouterLink to="/parking-info" class="m-auto w-full max-w-2xl px-4">
                            <div class="space-y-4">
                                <div class="flex bg-white shadow-md rounded-xl overflow-hidden border-2 border-darkblue relative">
                                    <div class="relative w-20 sm:w-40 sm:h-24">
                                        <img :src="parkingStore.image" alt="parqueadero" class="w-full h-full object-cover" />
                                    </div>
                                    <div class="flex-1 py-2 px-2 flex flex-col justify-between sm:justify-center sm:px-0">
                                        <h3 class="text-2xl sm:text-3xl lg:text-4xl text-darkblue font-bold ml-1 sm:ml-3">{{ parkingStore.name }}</h3>
                                        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                            <p class="text-xs sm:text-lg text-gray-600 whitespace-normal sm:whitespace-nowrap overflow-hidden sm:text-ellipsis ml-1 sm:ml-3">
                                            {{ parkingStore.address }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="flex justify-center items-center w-12 sm:w-20">
                                        <font-awesome-icon :icon="['fas', 'circle-info']" class="w-6 h-6 sm:w-10 sm:h-10 text-darkblue" />
                                    </div>
                                </div>
                            </div>
                        </RouterLink>
                    </div>

                    <!-- Boton hacia CreateParkingMap -->
                    <div v-if="!hasMap" class="w-auto">
                        <RouterLink to="/create-parking-map" class="w-full flex justify-center items-center p-4 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">Crear Mapa Del Parqueadero</RouterLink>
                    </div>

                    <!-- Contenedor Map_Management -->
                    <div v-else class="flex justify-center items-center w-full">
                        <RouterLink to="/map-management" class="m-auto w-full max-w-2xl px-4">
                            <div class="space-y-4">
                                <div class="flex bg-white shadow-md rounded-xl overflow-hidden border-2 border-darkblue relative">
                                    <div class="flex justify-center w-20 sm:w-40 sm:h-24">
                                        <img :src="mapManagement" alt="mapa" class="h-full object-cover" />
                                    </div>
                                    <div class="flex-1 py-2 px-2 flex flex-col justify-between sm:justify-center sm:px-0">
                                        <h3 class="text-2xl sm:text-3xl lg:text-4xl text-darkblue font-bold ml-1 sm:ml-3">Gestión Del Mapa </h3>
                                    </div>
                                    <div class="flex justify-center items-center w-12 sm:w-20">
                                        <font-awesome-icon :icon="['fas', 'circle-info']" class="w-6 h-6 sm:w-10 sm:h-10 text-darkblue" />
                                    </div>
                                </div>
                            </div>
                        </RouterLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import SideBar from '@/components/SideBar.vue'
import mapManagement from '@/assets/icons/Map_management.png'
import { useRoute, useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { useParkingStore } from '@/stores/parkingStore';
import { handleParkingInfo, hasMap } from '@/composables/admin/useParkingInfo'

const route = useRoute();
const router = useRouter();
const parkingStore = useParkingStore();

onMounted(async () => {
    await handleParkingInfo();
})
</script>