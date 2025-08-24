<template>
  <div class="min-h-screen bg-lightgray font-urbanist">
    <Navbar class="hidden sm:flex" />
    <BackBtn />

    <div class="flex justify-center items-center">
      <h1 class="text-2xl sm:text-4xl font-light text-darkblue mt-6 mb-6 text-center">
        Historial De Reservas
      </h1>
    </div>

    <div class="flex justify-center gap-6 mb-8">
      <button
        :class="[
          'px-5 sm:px-8 py-1 rounded-full text-sm sm:text-xl font-medium transition-all duration-200',
          filtroActivo === 'Activas' ? 'bg-lightgray text-darkblue border border-darkblue' : 'bg-darkblue text-white'
        ]"
        @click="filtroActivo = 'Activas'"
      >
        Activas
      </button>
      <button
        :class="[
          'px-5 sm:px-8 py-1 rounded-full text-sm sm:text-xl font-medium transition-all duration-200',
          filtroActivo === 'Pasadas' ? 'bg-lightgray text-darkblue border border-darkblue' : 'bg-darkblue text-white'
        ]"
        @click="filtroActivo = 'Pasadas'"
      >
        Pasadas
      </button>
      <button
        :class="[
          'px-5 sm:px-8 py-1 rounded-full text-sm sm:text-xl font-medium transition-all duration-200',
          filtroActivo === 'Todas' ? 'bg-lightgray text-darkblue border border-darkblue' : 'bg-darkblue text-white'
        ]"
        @click="filtroActivo = 'Todas'"
      >
        Todas
      </button>
    </div>

    <div v-if="reservationHistory.length >=1" class="px-4 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
      <RouterLink 
        v-for="(reservation, index) in reservasFiltradas"
        :key="index"
        :to="{ name: 'details', params: { id: reservation.reservationId } }"
        class="border border-darkblue rounded-xl bg-white flex items-stretch sm:h-auto h-24 shadow-sm hover:shadow-md transition-transform duration-200 hover:scale-[1.01] relative"
      >
        <img :src="reservation.image" alt="Imagen" class="w-28 sm:w-32 h-auto object-cover rounded-l-xl" />

        <div class="flex-1 p-2 pr-3 relative">
          <span
            v-if="reservation.status"
            :class="[
              'absolute top-0 right-0 text-[10px] px-2 py-[2px] rounded-tr-xl rounded-bl-md font-semibold z-10',
              reservation.status === 'Activa' ? 'bg-darkblue text-white' : 'bg-gray-300 text-darkblue'
            ]"
          >
            {{ reservation.status }}
          </span>

          <h2 class="text-base sm:text-3xl font-bold text-darkblue">{{ reservation.parkingName }}</h2>
          <p class="text-[10px] sm:text-base text-gray-600 mt-[-2px] mb-2 leading-tight">{{ reservation.ParkingAddress }}</p>

          <div class="absolute bottom-2 right-2 flex items-center gap-1 text-darkblue">
            <i class="fa-solid fa-calendar-days"></i>
            <span class="text-base sm:text-lg font-bold">{{ reservation.reservationDate }}</span>
          </div>
        </div>
      </RouterLink>
    </div>
    <div v-else class="flex justify-center items-center w-full">
      <p class="text-md lg:text-xl self-center font-medium p-3 rounded-lg relative border border-yellow-600 text-center bg-yellow-100 text-yellow-600">
          No cuentas con reservas en tu historial hasta el momento.
      </p>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { handleReservationHistory, reservationHistory } from '@/composables/client/useReservationHistory'
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'

const router = useRouter()
const route = useRoute()
const filtroActivo = ref('Todas')

const reservasFiltradas = computed(() => {
  if (filtroActivo.value === 'Activas') {
    return reservationHistory.value.filter((r) => r.status === 'Activa')
  } else if (filtroActivo.value === 'Pasadas') {
    return reservationHistory.value.filter((r) => r.status === 'Pasada')
  }
  return reservationHistory.value
})

onMounted(async ()=>{
  await handleReservationHistory();
  // console.log(`response ${JSON.stringify(reservationHistory.value, null, 2)}`);

})
</script>