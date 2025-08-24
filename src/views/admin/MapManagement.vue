<template>
    <div class="min-h-screen bg-white font-urbanist flex flex-col items-center relative">
        
        <!-- Navbar y botón de retroceso -->
        <Navbar class="hidden sm:flex" />
        <BackBtn class="self-start ml-4 mt-2" />

        <div class="flex flex-col w-full gap-16 justify-center items-center my-24 md:my-8">
            <!-- Título -->
            <h2 class="text-3xl sm:text-4xl text-center mt-10 sm:mt-4 text-darkblue ml-3">Gestión Del Mapa </h2>
        
        <!-- <div class="flex justify-center items-center bg-red-500"> -->
            <div class="overflow-y-auto max-h-[400px] border rounded p-1 boder-2 border-darkblue ">
                <div
                class="grid gap-1"
                :style="{
                    gridTemplateColumns: `repeat(${columns}, 4rem)`,
                    gridTemplateRows: `repeat(${rows}, 4rem)`,
                }"
                >
                <div
                    v-for="(parkingSpace, index) in parkingSpaces"
                    :key="index"
                    :class="[
                    'w-[60px] h-[60px] font-bold text-center rounded-md border flex items-center justify-center',
                    parkingSpace.estado === 'deshabilitado'
                        ? 'text-gray-500 border-gray-500 bg-gray-300'
                        : parkingSpace.estado === 'disponible'
                        ? 'text-green-900 border-green-900 bg-green-400'
                        : '' // Sin estilos para 'ocupado' u otros
                    ]"
                    :style="{
                    gridColumnStart: parkingSpace.columna + 1,
                    gridRowStart: parkingSpace.fila + 1
                    }"
                >
                    {{ parkingSpace.espacio }}
                </div>
                </div>
            </div>

            <div class="flex justify-center items-center w-full gap-4">
            <!-- Boton hacia CreateParkingMap -->
                    <div class="w-80">
                        <RouterLink to="/update-parking-map" class="w-full flex justify-center items-center p-4 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">Editar Mapa</RouterLink>
                    </div>
                    <div class="w-80">
                        <RouterLink to="/update-space-status" class="w-full flex justify-center items-center p-4 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">Actualizar Estado</RouterLink>
                    </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import { ref, computed, onMounted } from 'vue'
import { handleParkingInfo } from '@/composables/admin/useParkingInfo';
import { handleGetParkingMap, parkingMap } from '@/composables/admin/useGetParkingMap';

// Computed que dependen de parkingMap.value
const rows = computed(() => parkingMap.value?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaSize?.columnas || 0);

const parkingSpaces = computed(() => {
    if (!parkingMap.value?.espacios) return [];
    return parkingMap.value.espacios.map(space => ({
        ...space,
        estado: space.estado.toLowerCase()
    }));
});

onMounted(async () => {
    await handleParkingInfo();
    await handleGetParkingMap();
});
</script>
