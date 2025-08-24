<template>
<div class="min-h-screen bg-[#fefae0] font-urbanist relative">
    
    <!-- Header -->
    <header class="bg-[#f5f5f5] sm:bg-darkblue text-darkblue sm:text-white px-6 py-1 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
    <div>
        <h1 class="text-2xl lg:text-3xl font-bold text-darkblue sm:text-white">Hola, {{ userStore.user_name }} 👋🏼</h1>
        <p class="text-xs sm:text-sm font-bold block sm:inline sm:font-normal">
        Gestiona lugares de estacionamiento fácil.
        </p>
    </div>
    </header>
    

    <div class="flex flex-row w-full justify-center items-start">
        <SideBarOperator />
        <div class="flex flex-col w-full my-8 gap-12">
            <h2 class="text-2xl sm:text-3xl font-medium text-center text-darkblue font-urbanist">Panel De Ocupación</h2>

                <div class="flex flex-col justify-center items-center gap-8">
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
                                : 'text-red-900 border-red-900 bg-red-400' 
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
                <div >
                    <button
                    @click="onSearch"
                    :disable="loading"
                    class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-white hover:font-bold transition-colors"
                    
                    >
                    <div v-if="!loading" >
                        <font-awesome-icon :icon="['fas', 'arrows-rotate']" />
                    </div>
                    <svg v-else  class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
                    </svg>
                    <span>{{ loading ? "Cargando..." : "Refrescar" }}</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore'
import { useRouter, useRoute } from 'vue-router'
import { handleGetAvailabilityMap, parkingMap} from '@/composables/operator/useGetAvailabilityMap';
import SideBarOperator from '@/components/SideBarOperator.vue'

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const loading = ref(false);
userStore.setUserName(localStorage.getItem('user_name'));

const rows = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.columnas || 0);

const parkingSpaces = computed(() => {
if (!parkingMap.value?.mapaParqueadero?.espacios) return [];
    return parkingMap.value.mapaParqueadero.espacios.map(space => ({
        ...space,
        estado: space.estado.toLowerCase()
    }));
});

const onSearch = async () => {
    loading.value = true;
        await handleGetAvailabilityMap();
        setTimeout(() => {
        loading.value = false;
        },700)
        // console.log(`ParkingId ${JSON.stringify(parkingId.value)}`);
}


onMounted(async () => {
    await handleGetAvailabilityMap();
});

</script>

<style scoped>
.bg-darkblue {
background-color: #1D212A;
}

.fade-enter-active,
.fade-leave-active {
transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
opacity: 0;
}

@media (max-width: 768px) {
header .flex {
    justify-content: space-between;
    align-items: center;
}
header button {
    position: absolute;
    top: 0.5rem;
    right: 1rem;
}
}
</style>
