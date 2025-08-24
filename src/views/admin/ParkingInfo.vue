<template>
    <div class="h-screen flex flex-col bg-white font-urbanist">
        
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>

        <div class="flex-1 overflow-y-auto flex flex-col items-center p-6">
            <!-- Botón de retroceso -->
            <BackBtn/>

            <button class="absolute top-6 sm:top-20 right-8">
                <font-awesome-icon :icon="['fas', 'trash-can']" class="w-8 h-7 sm:h-10 text-darkblue"/>
            </button>

            <div class="flex flex-col w-full gap-5 sm:gap-0 sm:justify-evenly items-center my-auto">
                <h2 class="text-3xl md:text-4xl font-medium text-center text-darkblue font-urbanist">
                Información Del Parqueadero
                </h2>
                
                <div class="w-full max-w-sm md:max-w-md p-5 sm:p-8 bg-white rounded-2xl">
                <!-- Formulario -->
                <form @submit.prevent="onSubmit" class="space-y-3 sm:space-y-5">
                    
                    <!-- Campos para Nombre y Direccion -->
                    <div class="flex gap-3">
                        <input :value="parkingStore.name || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Nombre" disabled/>
                        <input :value="parkingStore.address || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Dirección" disabled/>
                    </div>
                    <!-- Campos para Nombre y Direccion -->
                    <div class="flex gap-3">
                        <input :value="parkingStore.latitude || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Latitud" disabled/>
                        <input :value="parkingStore.longitude || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Longitud" disabled/>
                    </div>
                    <!-- Campos para Nombre y Direccion -->
                    <div class="flex gap-3">
                        <input :value="parkingStore.city || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Ciudad" disabled/>
                        <input :value="parkingStore.hourlyRate || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Precio Hora" disabled/>
                    </div>
                    
                    <!-- Campos para Nombre y Direccion -->
                    <div class="flex gap-3">
                        <input :value="parkingStore.owner || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Propietario" disabled/>
                        <!-- Subir Imagen -->
                        <div class="flex flex-col items-center space-y-4">
                            <label for="File" class="cursor-pointer rounded border text-gray-900 shadow-sm py-3 px-2 md:py-3 md:px-6">
                                <div class="flex items-center justify-center gap-2">
                                    <span class="font-medium text-sm w-24 text-center">Subir Imagen</span>
                                    <div class="w-8 h-8">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 7.5h-.75A2.25 2.25 0 0 0 4.5 9.75v7.5a2.25 2.25 0 0 0 2.25 2.25h7.5a2.25 2.25 0 0 0 2.25-2.25v-7.5a2.25 2.25 0 0 0-2.25-2.25h-.75m0-3-3-3m0 0-3 3m3-3v11.25m6-2.25h.75a2.25 2.25 0 0 1 2.25 2.25v7.5a2.25 2.25 0 0 1-2.25 2.25h-7.5a2.25 2.25 0 0 1-2.25-2.25v-.75"/>
                                        </svg>
                                    </div>
                                </div>
                                <input type="file" id="File" class="hidden" accept="image/* " disabled>
                            </label>
                        </div>
                    </div>

                    <div v-if="parkingStore.image" class="mt-4 w-full max-w-xs self-center justify-self-center">
                        <img :src="parkingStore.image" alt="Preview" class="w- h-auto rounded-lg shadow-lg">
                    </div>
                    
                    <textarea :value="parkingStore.description || ''" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Descripción" disabled/>

                    <!-- Botón para enviar formulario -->
                    <div class="flex justify-center items-center">
                        <RouterLink to="/update-parking-info"
                            type="button"
                            class="w-full p-3 text-white text-center font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors"
                        >   
                            Actualizar
                        </RouterLink>
                    </div>
                </form>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
// Importar componentes
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';

import { onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { handleParkingInfo } from '@/composables/admin/useParkingInfo'
import { useParkingStore } from '@/stores/parkingStore';


const router = useRouter();
const route = useRoute();
const parkingStore = useParkingStore();


onMounted(() => {
    // Cada que la vista sea montada realiza la validación para efectuar el evento que corresponda
    handleParkingInfo();
})
</script>