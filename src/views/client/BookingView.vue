<template>
  <div class="flex flex-col min-h-screen font-urbanist bg-white">
    <!-- Navbar -->
    <Navbar class="hidden sm:flex" />

    <main class="flex flex-col justify-center items-center">
      <!-- FORMULARIO RESERVA -->
      <section class="space-y-8 w-full max-w-md p-8 bg-white my-24 sm:my-auto">
        <!-- Título con botón de retroceso -->

          <BackBtn />
          <h1 class="text-center text-5xl font-normal text-darkblue">Reserva</h1>
        <form @submit.prevent="onSubmit" class="flex flex-col gap-4">
          <div class="flex justify-center items-center gap-4">
          <!-- Fecha  Entrada -->
          <div>
            <label class="block text-sm text-gray-500 mb-1">Fecha Entrada</label>
            <div class="relative">
              <input
                v-model="reservationData.entryDate"
                :min="minDate"
                type="date"
                class="w-full p-5 border border-gray-200 text-darkblue bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
                @change="updateMinTime"
                required/>
            </div>
          </div>

          <!-- Hora Entrada -->
          <div>
            <label class="block text-sm text-gray-500 mb-1">Hora Entrada</label>
            <div class="relative">
              <input
                v-model="reservationData.entryTime"
                :min="entryMinTime"
                type="time"
                class="w-full p-5 border border-gray-200 text-darkblue bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
                @change="validateEntryTime"
                required/>
            </div>
          </div>
          
        </div>

        <div class="flex justify-center items-center gap-4">
          

          <!-- Fecha Salida -->
          <div>
            <label class="block text-sm text-gray-500 mb-1">Fecha Salida</label>
            <div class="relative">
              <input
                v-model="reservationData.exitDate"
                :min="minDate"
                type="date"
                class="w-full p-5 border border-gray-200 text-darkblue bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
                @change="updateMinTime"
                required/>
            </div>
          </div>

          <div>
            <label class="block text-sm text-gray-500 mb-1">Hora Salida</label>
            <div class="relative">
              <input
                v-model="reservationData.exitTime"
                :min="exitMinTime"
                type="time"
                class="w-full p-5 border border-gray-200 text-darkblue bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
                @change="validateExitTime"
                required/>
            </div>
          </div>
        </div>
        <!-- Hora Entrada -->



        <!-- Icono Vehículo -->
        <div class="flex flex-col items-center">
          <p class="text-sm text-gray-500 mb-2">Selecciona El Icono De Tu Vehículo</p>
          <div class="flex gap-4">
            <button
              v-for="type in vehicleTypes"
              :key="type.value"
              type="button"
              @click="reservationData.vehicleType = type.value"
              
              :class="[reservationData.vehicleType === type.value ? 'border-darkblue' : 'border-gray-200 bg-white',
                      'flex-1 border-2 flex justify-center items-center cursor-pointer p-5 rounded-lg']"
            >
              <font-awesome-icon :icon="type.icon" size="2x" class="text-darkblue" />
            </button>
          </div>
        </div>

        <!-- Datos Vehículo -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            v-model="reservationData.brand"
            type="text"
            placeholder="Marca"
          required  class="w-full p-5 border border-gray-200 text-darkblue bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
          />
          <input
            v-model="reservationData.model"
            type="text"
            placeholder="Modelo"
          required  class="w-full p-5 border border-gray-200 text-red bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
          />
          <input
            v-model="reservationData.color"
            type="text"
            placeholder="Color"
          required  class="w-full p-5 border border-gray-200 text-red bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
          />
          <input
            v-model="reservationData.plate"
            type="text"
            :placeholder="[reservationData.vehicleType === 'Carro'? 'Placa (PHP123)': reservationData.vehicleType === 'Moto'? 'Placa (VUE07H)': reservationData.vehicleType === 'Bicicleta'?'SN(TBI23KJ04876)':'Placa']"
          required  class="w-full p-5 border border-gray-200 text-red bg-lightgray font-poppins focus:outline-none focus:ring-2 focus:ring-darkblue rounded-lg"
          />
        </div>

        <button
          type="submit"
          :disable="loading"
          class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
          <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
          </svg>
          <span>{{ loading ? "Cargando..." : "Elige Tu Espacio" }}</span>
        </button>
        </form>
      </section>
    </main>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
import { ref, watch, onMounted } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { useRouter , useRoute  } from 'vue-router';
import { faCar, faMotorcycle, faBicycle } from '@fortawesome/free-solid-svg-icons'
import { useReservationStore } from '@/stores/reservationStore';


const route = useRoute();
const router = useRouter();
const reservationStore = useReservationStore(); 
const parkingId = ref(route.params.id);
const loading = ref(false);

const minDate = ref(
  new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).split('/').reverse().join('-')
);

const getCurrentTime = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

const entryMinTime = ref(getCurrentTime());
const exitMinTime = ref("00:00");

const reservationData = ref({
  entryTime: '',
  entryDate: '',
  exitTime: '',
  exitDate: '',
  vehicleType: '',
  brand: '',
  model: '',
  color: '',
  plate: ''
})

const updateMinTime = () => {
  if (reservationData.value.entryDate === minDate.value) {
    entryMinTime.value = getCurrentTime();
  } else {
    entryMinTime.value = "00:00";
  }

  if (reservationData.value.exitDate === minDate.value) {
    exitMinTime.value = reservationData.value.entryTime || getCurrentTime();
  } else {
    exitMinTime.value = "00:00";
  }
};

const validateEntryTime = () => {
  if (reservationData.value.entryDate === minDate.value && reservationData.value.entryTime < entryMinTime.value) {
    reservationData.value.entryTime = entryMinTime.value;
  }
};

const validateExitTime = () => {
  if (reservationData.value.exitDate === minDate.value && reservationData.value.exitTime < exitMinTime.value) {
    reservationData.value.exitTime = exitMinTime.value;
  }
};

// Observa cambios en las fechas y actualiza las restricciones de tiempo
watch(() => reservationData.value.entryDate, updateMinTime);
watch(() => reservationData.value.exitDate, updateMinTime);


watch(
  reservationStore,
  (newVal) => {
    localStorage.setItem('reservationData', JSON.stringify(newVal))
  },
  { deep: true }
)


// Vehículos
const vehicleTypes = [
  { value: 'Carro', icon: faCar },
  { value: 'Moto', icon: faMotorcycle },
  { value: 'Bicicleta', icon: faBicycle },
]

function onSubmit() {
  Object.assign(reservationStore, reservationData.value);
  localStorage.setItem('reservationData', JSON.stringify(reservationStore))

  // console.log(`ReservationStore ${JSON.stringify(reservationStore, null, 2)}`);
  loading.value = true
  // Procesar datos y navegar
  setTimeout(() => {
    loading.value = false
    router.push({ name: 'choose-space', params: { id: parkingId.value } })
    // console.log(`ReserveData ${JSON.stringify(reservationData.value, null, 2)}`);
  }, 3000)
}

onMounted(()=>{
  reservationData.value.entryDate = reservationStore.entryDate;
  reservationData.value.entryTime = reservationStore.entryTime;
})
</script>

<style>
/* Elimina las flechitas en Chrome, Edge, Safari */
.no-spinner::-webkit-inner-spin-button,
.no-spinner::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
