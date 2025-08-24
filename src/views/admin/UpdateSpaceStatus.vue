<template>
<div class="min-h-screen bg-white font-urbanist flex flex-col items-center relative">
    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn class="self-start ml-4 mt-2" />

    <div class="flex flex-col w-full gap-10 justify-center items-center my-24 md:my-12">
        <!-- Título -->
        <h2 class="text-3xl sm:text-4xl text-center mt-10 sm:mt-4 text-darkblue ml-3">
            Actualizar Estado De Espacios
        </h2>

        <div class="overflow-y-auto max-h-[400px] border rounded p-1 border-2 border-darkblue">
            <div class="grid gap-1"
                :style="{ gridTemplateColumns: `repeat(${columns}, 4rem)`, gridTemplateRows: `repeat(${rows}, 4rem)` }">
                <div v-for="(parkingSpace, index) in parkingSpaces" :key="index"
                    :class="[
                        'w-[60px] h-[60px] font-bold text-center rounded-md border flex items-center justify-center cursor-pointer transition-colors duration-300',
                        parkingSpace.estado === 'deshabilitado' 
                            ? 'text-gray-500 border-gray-500 bg-gray-300' 
                            : parkingSpace.estado === 'disponible'
                            ? 'text-green-900 border-green-900 bg-green-400' 
                            : '',
                        selectedSpaces.has(index) ? 'bg-blue-500 text-blue-900 border-blue-900' : ''
                    ]"
                    :style="{ gridColumnStart: parkingSpace.columna + 1, gridRowStart: parkingSpace.fila + 1 }"
                    @click="toggleSelection(index)">
                    {{ parkingSpace.espacio }}
                </div>
            </div>
        </div>

        <div class="flex flex-col gap-2 justify-center">
            <!-- Botones -->
            <div class="flex gap-4 w-full justify-center">
                <div class="w-60">
                    <button @click="toggleAction"
                            :class="[
                                'w-full flex justify-center items-center p-4 text-white font-semibold rounded-lg border-2 transition-colors',
                                action === 'deshabilitar' 
                                    ? 'bg-green-600 hover:border-green-300 hover:bg-white hover:text-green-600'
                                    : 'bg-red-600 hover:border-red-300 hover:bg-white hover:text-red-600'
                            ]">
                        {{ action === 'deshabilitar' ? 'Habilitar Espacios' : 'Deshabilitar Espacios' }}
                    </button>
                </div>

                <div class="w-60">
                    <button @click="applyChanges"
                            class="w-full flex justify-center items-center p-4 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
                        Aplicar Cambios
                    </button>
                </div>
            </div>

            <!-- ALERTA -->
            <div v-if="alertMessage" class="mt-4 p-3 rounded-lg relative"
                :class="alertType === 'error' 
                    ? 'bg-red-100 text-red-600 w-96 self-center' 
                    : alertType === 'warning' 
                    ? 'bg-yellow-100 text-yellow-600' 
                    : 'bg-green-100 text-green-600'">
                {{ alertMessage }}
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import { ref, onMounted, computed } from 'vue'
import { handleParkingInfo } from '@/composables/admin/useParkingInfo';
import { handleUpdateSpaceStatus } from '@/composables/admin/useUpdateSpaceStatus';
import { handleGetParkingMap, parkingMap } from '@/composables/admin/useGetParkingMap';

// Datos reactivos
const rows = computed(() => parkingMap.value?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaSize?.columnas || 0);

const parkingSpaces = computed(() => {
    if (!parkingMap.value?.espacios) return [];
    return parkingMap.value.espacios.map(space => ({
        ...space,
        estado: space.estado.toLowerCase()
    }));
});

const selectedSpaces = ref(new Set());
const action = ref('habilitar');

// Alertas
const alertMessage = ref("");
const alertType = ref("");
let alertTimeout = null;

const showAlert = (message, type) => {
    if (alertTimeout) clearTimeout(alertTimeout);
    alertMessage.value = message;
    alertType.value = type;
    alertTimeout = setTimeout(() => {
        alertMessage.value = "";
        alertType.value = "";
        alertTimeout = null;
    }, 4000);
};

// Selección de espacios
function toggleSelection(index) {
    if (selectedSpaces.value.has(index)) {
        selectedSpaces.value.delete(index);
    } else {
        selectedSpaces.value.add(index);
    }
}

function toggleAction() {
    action.value = action.value === 'deshabilitar' ? 'habilitar' : 'deshabilitar';
    const accionTexto = action.value === 'habilitar' ? 'Habilitar Espacios' : 'Deshabilitar Espacios';
    showAlert(`Seleccionaste ${accionTexto}`, "warning");
}


// Aplicar cambios
const applyChanges = async () => {
    if (selectedSpaces.value.size === 0) {
        showAlert("Debes seleccionar al menos un espacio.", "error");
        return;
    }

    try {
        const estadoNuevo = action.value === 'habilitar' ? 'Disponible' : 'Deshabilitado';

        const selectedArray = Array.from(selectedSpaces.value).map(index => {
            const space = parkingSpaces.value[index];
            return {
                fila: space.fila,
                columna: space.columna,
                estado: estadoNuevo
            }
        });

        let spacesToUpdate;
        if (selectedArray.length === 1) {
            spacesToUpdate = { espacios: selectedArray[0] };
        } else {
            spacesToUpdate = { espacios: selectedArray };
        }

        // console.log("Resultado a enviar:", JSON.stringify(spacesToUpdate, null, 2));

        // Aplicamos los cambios visualmente (esto sería temporal hasta enviar al backend)
        selectedSpaces.value.forEach(index => {
            parkingSpaces.value[index].estado = estadoNuevo.toLowerCase();
        });

        selectedSpaces.value.clear();

        const success = await handleUpdateSpaceStatus(spacesToUpdate);
        if(success === true){
            showAlert("Cambios aplicados correctamente.", "success");
        }else{
            showAlert("Parece que algo salió mal al aplicar los cambios. Inténtalo de nuevo en unos segundos o revisa tu conexión. Estamos trabajando para solucionarlo.", "error");
        }
    } catch (error) {
        console.error(error);
        showAlert("Parece que algo salió mal al aplicar los cambios. Inténtalo de nuevo en unos segundos o revisa tu conexión. Estamos trabajando para solucionarlo.", "error");
    }
}

onMounted(async () => {
    await handleParkingInfo();
    await handleGetParkingMap();
});
</script>
