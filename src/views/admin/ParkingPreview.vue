<template>
<div class="min-h-screen bg-white font-urbanist flex flex-col items-center relative">
    
    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn class="self-start ml-4 mt-2" />

    <div class="flex flex-col  w-full justify-center items-center my-24 md:my-14">
    <!-- Título -->
    <h1 class="text-3xl sm:text-4xl text-center mt-10 sm:mt-4 text-darkblue ml-3">Previsualización Del Parqueadero</h1>

    <!-- Tarjeta principal -->
    <div class="w-full max-w-md mx-auto bg-white rounded-2xl shadow-md mt-16 overflow-hidden border border-black relative">
    
        <!-- Imagen -->
        <img
        :src="parkingStore.image"
        alt="Parqueadero"
        class="w-full h-40 object-cover rounded-t-2xl"
        />

        <!-- Contenido -->
        <div class="p-4 space-y-2">
        <!-- Nombre y dirección con íconos a la derecha -->
        <div class="flex justify-between items-center mx-1">
            <div>
                <h2 class="text-4xl font-bold text-darkblue">{{ parkingStore.name }}</h2>
                <p class="text-md text-gray-600">{{ parkingStore.address }}</p>
            </div>
            <div class="self-start ">
                <RouterLink :to="{
                    path: '/map-directions',
                    query: {
                        lat: Number(parkingStore.latitude) ,
                        lng: Number(parkingStore.longitude) ,
                        name: parkingStore.city 
                    }
                }" class=" w-20 sm:w-40 sm:h-24">
                    <img src="@/assets/icons/ubi.png" alt="Ícono ubicación" class="w-10 h-10" />
                </RouterLink>
            </div>
        </div>

        <!-- Descripción -->
        <p class="text-sm text-gray-700 leading-snug mx-1">{{ parkingStore.description }}</p>

        <!-- Precio -->
        <div class="text-right">
            <span class="text-2xl font-bold text-darkblue">{{ new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(parkingStore.hourlyRate) }} <span class="text-base font-normal">Hora</span></span>
        </div>
        </div>
    </div>
    </div>

</div>
</template>

<script setup>
import { ref, onMounted, watchEffect } from 'vue'; 
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import { useRouter } from 'vue-router';
import { useParkingStore } from '@/stores/parkingStore';
import { handleParkingInfo } from '@/composables/admin/useParkingInfo';

const router = useRouter();
const parkingStore = useParkingStore();


onMounted(async () => {
    await handleParkingInfo();
});
</script>



