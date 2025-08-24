<template>
  <div class="flex flex-col min-h-screen font-urbanist bg-white">
    <!-- Navbar y BackBtn -->
    <Navbar class="hidden sm:flex" />
    
    <BackBtn />
    

    <div class="flex flex-col w-full justify-center gap-8 items-center my-auto">
      <div class="flex flex-col w-full justify-center gap-8 items-center my-auto">
        <!-- Título -->
        <h1 class="text-center text-3xl font-normal text-[#1f2937]">Mapa De Disponibilidad</h1>

        <!-- Filtros de fecha y hora -->
        <div class="flex justify-center items-center space-x-4 mt-6 px-4">
          <input
            v-model="selectedDate"
            :min="minDate"
            type="date"
            class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1f2937]"
            @change="updateMinTime"
            />
          <input
            v-model="selectedTime"
            :min="minTime"
            type="time"
            class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1f2937]"
            @change="validateTime"
            />
          <button
            @click="onSearch"
            :disable="loading"
            class=" text-white px-4 py-2 bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue"
          >
          <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
          </svg>
          <div v-else>
            <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
          </div>
            
          </button>
        </div>
      </div>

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

      <!-- Botón para enviar formulario -->
      <div class="flex w-96 justify-center items-center">
          <RouterLink 
              type="button"
              @click="onSearch"
              :to="{ name: 'booking-view', params: { id: parkingId } }"
              class="w-full p-3 text-white text-center font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors"
          >   
              Reservar Ahora
          </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter , useRoute  } from 'vue-router';
import { useReservationStore } from '@/stores/reservationStore';
import { handleGetAvailabilityMap, parkingMap} from '@/composables/client/useGetAvailabilityMap';


const router = useRouter();
const route = useRoute();
const loading = ref(false);
const reservationStore = useReservationStore(); 
const parkingId = ref(route.params.id);
const selectedDate = ref('');
const selectedTime = ref('');
const minDate = ref(
  new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).split('/').reverse().join('-')
);
const minTime = ref("");

// console.log(`MinDate ${JSON.stringify(minDate.value)}`);

const getCurrentTime = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

const updateMinTime = () => {
  minTime.value = selectedDate.value === minDate.value ? getCurrentTime() : "00:00";
}

const validateTime = () => {
  if (selectedDate.value === minDate.value && selectedTime.value < minTime.value) {
    selectedTime.value = minTime.value;
  }
}

// Observa cambios en la fecha seleccionada
watch(selectedDate, updateMinTime);

const onSearch = async () => {
    loading.value = true;

    reservationStore.entryDate = selectedDate;
    reservationStore.entryTime = selectedTime;
  if(parkingId){
    await handleGetAvailabilityMap(parkingId, selectedDate, selectedTime);
    setTimeout(() => {
      loading.value = false;
    },700)
    // console.log(`ParkingId ${JSON.stringify(parkingId.value)}`);
  }
}

const rows = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.columnas || 0);

const parkingSpaces = computed(() => {
  if (!parkingMap.value?.mapaParqueadero?.espacios) return [];
  return parkingMap.value.mapaParqueadero.espacios.map(space => ({
      ...space,
      estado: space.estado.toLowerCase()
  }));
});


onMounted(async () => {
  const now = new Date();
  const currentDate = ref(
  new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).split('/').reverse().join('-')
  ); // YYYY-MM-DD
  const currentTime = ref(now.toTimeString().slice(0, 5));  // HH:MM
  selectedDate.value = currentDate.value;
  selectedTime.value = currentTime.value;

  // const result = `date=${currentDate}&time=${currentTime}`;
  // console.log(result);

  const parkingId = ref(route.params.id);

  if (!parkingId) {
    // console.error('No se recibió un ID de parqueadero.');
    return;
  }

  // console.log('ID del parqueadero:', parkingId.value);
  await handleGetAvailabilityMap(parkingId, currentDate, currentTime);
});
</script>
