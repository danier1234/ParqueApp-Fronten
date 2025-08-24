<template>
  <div class="flex flex-col min-h-screen font-urbanist bg-white">
    <!-- Navbar y BackBtn -->
    <Navbar class="hidden sm:flex" />
    <BackBtn />

    <div class="flex flex-col w-full gap-8 justify-center items-center my-24 md:my-8">
      <!-- Título -->
      <h1 class="text-center text-3xl font-normal text-[#1f2937]">Elige Tu Espacio</h1>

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
                        parkingSpace.estado === 'ocupado'
                            ? 'text-red-900 border-red-900 bg-red-400 cursor-not-allowed'
                            : parkingSpace.estado === 'deshabilitado'
                            ? 'text-gray-500 border-gray-500 bg-gray-300 cursor-not-allowed'
                            : parkingSpace.clicked
                            ? 'text-blue-900 border-blue-900 bg-blue-400 hover:bg-blue-300 hover:border-blue-700 cursor-pointer'
                            : 'text-green-900 border-green-900 bg-green-400 hover:bg-green-300 hover:border-green-700 cursor-pointer'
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
    </div>



    <div class="flex w-96 justify-center items-center">
          <RouterLink 
              type="button"
              :to="reservationLink"
              class="w-full p-3 text-white text-center font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors"
          >   
              Reservar Espacio
          </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
import { ref, onMounted, computed } from 'vue'
import { useRouter , useRoute  } from 'vue-router';
import { handleGetAvailabilityMap, parkingMap } from '@/composables/client/useGetAvailabilityMap';
import { useReservationStore } from '@/stores/reservationStore';


const router = useRouter();
const route = useRoute();
const parkingId = ref(route.params.id);

const rows = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.filas || 0);
const columns = computed(() => parkingMap.value?.mapaParqueadero?.mapaSize?.columnas || 0);

// ahora los espacios serán un ref reactivo, no un computed
const parkingSpaces = ref([]);
const slotSelected = ref(null);  // aquí guardaremos el ID del espacio seleccionado
const slotSelectedName = ref(null);  // aquí guardaremos el ID del espacio seleccionado

const reservationLink = computed(() => {
  if (slotSelectedName.value == null) {
    return { name: 'reservation-details', params: { id: parkingId.value } };
  } else {
    return { name: 'reservation-details', params: { id: parkingId.value, slot: slotSelected.value } };
  }
});

onMounted(async () => {
  const reservationStore = useReservationStore();
  // console.log(`ReservationStore ${JSON.stringify(reservationStore, null, 2)}`);

  const storedData = JSON.parse(localStorage.getItem('reservationData'))
  if (storedData) {
    Object.assign(reservationStore, storedData)
  }

  const now = new Date();
  const selectedDate = ref(reservationStore.entryDate);
  const selectedTime = ref(reservationStore.entryTime);

  const parkingId = ref(route.params.id);
  if (!parkingId) return;

  await handleGetAvailabilityMap(parkingId, selectedDate, selectedTime);

  // después de obtener el mapa, inicializamos los espacios
  if (parkingMap.value?.mapaParqueadero?.espacios) {
    parkingSpaces.value = parkingMap.value.mapaParqueadero.espacios.map(space => ({
      ...space,
      estado: space.estado.toLowerCase(),
      clicked: false
    }));
  }
});

function handleClick(space) {
  if (space.estado !== 'disponible') return;

  // primero desmarcamos todos
  parkingSpaces.value.forEach(s => (s.clicked = false));

  // marcamos el que seleccionamos
  space.clicked = true;

  // guardamos el ID del espacio
  slotSelected.value = space.id_espacio;
  slotSelectedName.value = space.espacio;

  // console.log('Espacio seleccionado:', JSON.stringify(space));
  // console.log('ID del espacio seleccionado:', slotSelected.value);
}
</script>


