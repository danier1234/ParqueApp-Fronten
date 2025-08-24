<template>
<div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>
    
        <ModalSuccess v-if="successfulChage" />
    <div v-else class="flex flex-row w-full justify-center items-start">
            <SideBarOperator />
            <div class="flex flex-col w-full gap-12 ">
                <h2 class="text-2xl sm:text-3xl font-medium text-center text-darkblue font-urbanist mt-12">Registrar Ocupación</h2>
            
            
                <div class="flex flex-col w-full justify-center items-center">
                
                    <!-- Imagen del parqueadero -->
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
                                            ? 'text-gray-500 border-gray-500 bg-gray-300 cursor-not-allowed'
                                            : actionMode === 'ocupar' && parkingSpace.estado === 'disponible'
                                            ? (parkingSpace.clicked
                                                ? 'text-blue-900 border-blue-900 bg-blue-400 cursor-pointer'
                                                : 'text-green-900 border-green-900 bg-green-400 hover:bg-green-300 hover:border-green-700 cursor-pointer')
                                            : actionMode === 'disponibilizar' && parkingSpace.estado === 'ocupado'
                                            ? (parkingSpace.clicked
                                                ? 'text-blue-900 border-blue-900 bg-blue-400 cursor-pointer'
                                                : 'text-red-900 border-red-900 bg-red-400 hover:bg-red-300 hover:border-red-700 cursor-pointer')
                                            : (parkingSpace.estado === 'disponible')?'text-green-900 border-green-900 bg-green-400 cursor-not-allowed': 'text-red-900 border-red-900 bg-red-400 cursor-not-allowed'
                                        ]"

                                    :style="{
                                    gridColumnStart: parkingSpace.columna + 1,
                                    gridRowStart: parkingSpace.fila + 1
                                    }"
                                    @click="handleClick(parkingSpace)"
                                >
                                    {{ parkingSpace.espacio }}
                                </div>
                                </div>
                    </div>

                <!-- Tarjeta de selección -->
                <div v-if="slotSelectedName" class="flex flex-col items-center mt-6">
                    <p class="text-base md:text-lg text-gray-600 mb-2">Seleccionaste</p>
                    <div class="flex items-center bg-lightgray border-2 border-darkblue rounded-2xl px-4 sm:px-5 py-1  sm:py-2 shadow-sm space-x-2 sm:space-x-4">
                    <!-- Icono dentro de un círculo oscuro -->
                    <div class="bg-darkblue text-white rounded-lg px-4 sm:px-5 py-1  sm:py-2 flex items-center justify-center">
                        <font-awesome-icon :icon="['fas', 'location-dot']" class="text-white" size="2x"  />
                    </div>
                    <!-- Texto de plaza -->
                    <div class="flex flex-col items-center">
                        <span class="text-xl md:text-2xl font-bold text-darkblue">Plaza</span>
                        <span class="text-2xl md:text-3xl font-bold text-darkblue">{{ slotSelectedName }}</span>
                    </div>
                    </div>
                </div>

                <div class="flex justify-center gap-4 mt-4">
                    <button
                        :class="[
                        'px-4 py-2 rounded-md font-semibold border transition-all duration-300',
                        actionMode === 'ocupar'
                            ? 'bg-white text-darkblue border-darkblue': 'bg-darkblue text-white border-darkblue'
                            
                        ]"
                        @click="toggleActionMode"
                    >
                        {{ actionMode === 'ocupar' ? 'Activar Modo Disponibilidad': 'Activar Modo Ocupación' }}
                    </button>
                    <button
                    v-if="slotSelected"
                        :class="[
                        'px-4 py-2 rounded-md font-semibold border transition-all duration-300',
                        actionMode === 'ocupar'
                            ? 'bg-darkblue text-white border-darkblue': 'bg-white text-darkblue border-darkblue'
                            
                        ]"
                        @click="handleChange"
                    >
                        {{ actionMode === 'ocupar' ? 'Registrar Ocupación' :'Registrar Disponibilidad'}}
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>  
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import SideBarOperator from '@/components/SideBarOperator.vue'
import ModalSuccess from '@/components/ModalSuccess.vue';
import { ref, onMounted, computed }  from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { handleGetAvailabilityMap, parkingMap} from '@/composables/operator/useGetAvailabilityMap';
import { handleChangeSpaceStatus, successfulChage } from '@/composables/operator/useChangeSpaceStatus';


const router = useRouter()
const route = useRoute()
const actionMode = ref('ocupar')  // Puede ser 'ocupar' o 'disponibilizar'


const rows = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.columnas || 0);

// ahora los espacios serán un ref reactivo, no un computed
const parkingSpaces = ref([]);
const slotSelected = ref(null);  // aquí guardaremos el ID del espacio seleccionado
const slotSelectedName = ref(null);  // aquí guardaremos el ID del espacio seleccionado
const status = ref({});


onMounted(async () => {
    await handleGetAvailabilityMap();

    // después de obtener el mapa, inicializamos los espacios
    if (parkingMap.value?.mapaParqueadero?.espacios) {
        parkingSpaces.value = parkingMap.value.mapaParqueadero.espacios.map(space => ({
        ...space,
        estado: space.estado.toLowerCase(),
        clicked: false
        }));
    }
})

const handleClick = (space) => {
    if (
        (actionMode.value === 'ocupar' && space.estado !== 'disponible') ||
        (actionMode.value === 'disponibilizar' && space.estado !== 'ocupado')
    ) {
        return; // No permitir selección inválida
    }

    parkingSpaces.value.forEach(s => (s.clicked = false));
    space.clicked = true;
    slotSelected.value = space.id_espacio;
    slotSelectedName.value = space.espacio;
    // console.log('Espacio seleccionado:', JSON.stringify(space));
    // console.log('ID del espacio seleccionado:', slotSelected.value);
}

const handleChange = async () => {
    // (actionMode.value == "ocupar")? alert("Espacio ocupado") : alert("Espacio disponible") ;
    (actionMode.value == "ocupar")? status.value = {estado: "Ocupado"} : status.value = {estado: "Disponible"} ;
    await handleChangeSpaceStatus(slotSelected.value,status.value);
    if(successfulChage){
        slotSelectedName.value = null;
        slotSelected.value = '';
        await handleGetAvailabilityMap();
        // después de obtener el mapa, inicializamos los espacios
        if (parkingMap.value?.mapaParqueadero?.espacios) {
            parkingSpaces.value = parkingMap.value.mapaParqueadero.espacios.map(space => ({
            ...space,
            estado: space.estado.toLowerCase(),
            clicked: false
            }));
        }
    }
}

const toggleActionMode = () => {
    actionMode.value = actionMode.value === 'ocupar' ? 'disponibilizar' : 'ocupar';
}

</script>