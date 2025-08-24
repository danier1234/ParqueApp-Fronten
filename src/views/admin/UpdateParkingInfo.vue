<template>
    <div class="h-screen flex flex-col bg-white font-urbanist">
        
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>

        <div class="flex-1 overflow-y-auto flex flex-col items-center p-6">
        <!-- Botón de retroceso -->
        <BackBtn/>

        <div v-if="!successfulUpdate" class="flex flex-col w-full gap-5 sm:gap-0 sm:justify-evenly items-center my-auto">
            <h2 class="text-3xl md:text-4xl font-medium text-center text-darkblue font-urbanist">
            Actualizar Información 
            </h2>
            
            <div class="w-full max-w-sm md:max-w-md p-5 sm:p-8 bg-white rounded-2xl">
            <!-- Formulario -->
            <form @submit.prevent="onSubmit" class="space-y-3 sm:space-y-5">
                
                <!-- Campos para Nombre y Direccion -->
                <div class="flex gap-3">
                    <input v-model="parkingData.name" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Nombre" required/>
                    <input v-model="parkingData.address" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Dirección" required/>
                </div>
                <!-- Campos para Nombre y Direccion -->
                <div class="flex gap-3">
                    <input v-model.number="parkingData.latitude" type="number" :min="-90" :max="90" step="0.0000001" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Latitud" required/>
                    <input v-model.number="parkingData.longitude" type="number" :min="-180" :max="180" step="0.0000001" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Longitud" required/>
                </div>
                <!-- Campos para Nombre y Direccion -->
                <div class="flex gap-3">
                    <input v-model="parkingData.city" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Ciudad" required/>
                    <input v-model.number="parkingData.hourlyRate" type="number" :min="1000" step="100" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Precio Hora" required/>
                </div>
                
                <!-- Campos para Nombre y Direccion -->
                <div class="flex gap-3">
                    <input v-model="parkingData.owner" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Propietario" required/>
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
                            <input type="file" id="File" class="hidden" accept="image/*" @change="handleFileUpload">
                        </label>
                    </div>
                </div>

                <div v-if="imageUrl" class="mt-4 w-full max-w-xs self-center justify-self-center">
                    <img :src="imageUrl" alt="Preview" class="w-full h-auto rounded-lg shadow-lg">
                </div>
                
                <textarea v-model="parkingData.description" type="text" class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins" placeholder="Descripción" required/>

                <!-- Botón para enviar formulario -->
                <button type="submit" :disable="loading" class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
                <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
                </svg>
                <span>{{ loading ? "Cargando..." : "Guardar Cambios" }}</span>
                </button>
            </form>

            <div v-if="alerts && alerts.length" class="mt-4">
                <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                {{ alert }}
                </div>
            </div>
            </div>
        </div>

        <ModalSuccess v-else/>

        </div>
    </div>
</template>


<script setup>
// Importar componentes
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import ModalSuccess from '@/components/ModalSuccess.vue';

import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useParkingStore } from '@/stores/parkingStore';
import { handleParkingInfo } from '@/composables/admin/useParkingInfo'
import { handleUpdateParkingInfo, successfulUpdate, alerts } from '@/composables/admin/useUpdateParkingInfo';

const router = useRouter();
const route = useRoute();
const loading = ref(false);

const imageUrl = ref(null);
const originalData = ref({});

const parkingData = ref({
        parkingId:'',
        name: '',
        address: '',
        longitude: '',
        latitude: '',
        city: '',
        hourlyRate: '',
        owner: '',
        image: '',
        description: ''
    });

onMounted(async () => {
    await handleParkingInfo();

    const parkingStore = useParkingStore();
    parkingData.value.parkingId = parkingStore.parkingId;
    parkingData.value.name = parkingStore.name;
    parkingData.value.address = parkingStore.address;
    parkingData.value.longitude = parkingStore.longitude;
    parkingData.value.latitude = parkingStore.latitude;
    parkingData.value.city = parkingStore.city;
    parkingData.value.hourlyRate = parkingStore.hourlyRate;
    parkingData.value.owner = parkingStore.owner;
    parkingData.value.image = parkingStore.image;
    parkingData.value.description = parkingStore.description;

    // Mostrar la imagen previa si existe
    imageUrl.value = parkingStore.image; 

    originalData.value = { ...parkingData.value };
});

const hasChanges = () => {
    return JSON.stringify(parkingData.value) !== JSON.stringify(originalData.value);
};

const getModifiedFields = () => {
    const modifiedFields = {};
    const fields = ['name', 'address', 'longitude', 'latitude', 'city', 'hourlyRate', 'owner', 'description'];

    fields.forEach(field => {
        if (parkingData.value[field] !== originalData.value[field]) {
            modifiedFields[field] = parkingData.value[field];
        }
    });

    // Comprobación especial para imagen
    if (parkingData.value.image instanceof File) {
        modifiedFields.image = parkingData.value.image;
    }

    return modifiedFields;
};

const handleFileUpload = (event) => {
    const file = event.target.files[0]; 
    if (!file) return;

    parkingData.value.image = file;  // Guardamos el archivo real

    const reader = new FileReader();
    reader.onload = (e) => {
        imageUrl.value = e.target.result; // Cargamos la preview
    };
    reader.readAsDataURL(file);
};


const onSubmit = () => {
    if (!hasChanges()) {
        alerts.value = [];
        alerts.value.push('No has realizado ninguna modificación.');
        return;
    } else {
        loading.value = true;
        const modifiedFields = getModifiedFields();
        setTimeout(() => {
            handleUpdateParkingInfo(parkingData.value.parkingId, modifiedFields)
                .finally(() => {
                    loading.value = false;
                });
        }, 3000);
    }
}
</script>
