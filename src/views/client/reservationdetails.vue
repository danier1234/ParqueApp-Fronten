<template>
  <div class="min-h-screen bg-white font-urbanist flex flex-col items-center">
    
    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn />

    <div class="flex flex-col  w-full justify-center items-center gap-12 my-24 md:my-14">
    <!-- Título -->
    <h1 class="text-2xl sm:text-3xl text-center text-darkblue">Detalles de Reserva</h1>

    <!-- Tarjeta principal -->
    <div class="w-[75%] sm:w-[90%] bg-white rounded-2xl shadow-md  overflow-hidden border-2 border-darkblue">

      <!-- Imagen -->
      <img
        :src="detailsPreReservation.imagen"
        alt="Parqueadero Éxito"
        class="w-full h-48 object-cover rounded-t-2xl"
      />

      <!-- Contenido -->
      <div class="p-4 space-y-4">
        <div class="flex flex-col justify-center items-start">
          <h2 class="text-4xl md:text-5xl font-bold text-darkblue">{{ detailsPreReservation.parqueadero }}</h2>
          <p class="text-xl text-gray-600">{{ detailsPreReservation.direccion }}</p>
        </div>


        <!-- Detalles -->
        <div class="grid grid-cols-2 gap-2">
        
        <!-- Fecha -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-calendar-days"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Desde</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ detailsPreReservation.fecha_inicio }}</span>
            </div>
          </div>

          
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-calendar-days"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Hasta</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ detailsPreReservation.fecha_fin }}</span>
            </div>
          </div>

          <!-- Desde -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-to-bracket"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Desde</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ detailsPreReservation.hora_inicio }}</span>
            </div>
          </div>

          <!-- Hasta -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-from-bracket"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Hasta</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ detailsPreReservation.hora_fin }}</span>
            </div>
          </div>

          

          <!-- Plaza -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <p class="text-md md:text-lg font-bold text-darkblue">Plaza</p>
              <p class="text-base md:text-md font-base text-darkblue">{{ detailsPreReservation.plaza }}</p>
            </div>
          </div>

          <!-- Precio -->
          <div class="flex items-center justify-center px-4 pt-2 pb-1 rounded-xl border" style="background-color: #121923;">
            <span class="font-bold text-white text-2xl">{{ new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(detailsPreReservation.monto_total) }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex w-96 justify-center items-center">
          <RouterLink 
              type="button"
              :to="reservationLink"
              class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors"
          >   
              Pagar
          </RouterLink>
      </div>
  </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
// import exito from '@/assets/estaciones/exito.jpg';
import { ref, onMounted, computed } from 'vue'
import { useRouter , useRoute  } from 'vue-router';
import { handleReservation, detailsPreReservation } from '@/composables/client/useReservation';

const router = useRouter();
const route = useRoute();
const parkingId = ref(route.params.id);
const slotId = ref(route.params.slot);

const reservationLink = computed(() => {
  if (slotId.value == null) {
    return { name: 'payment-methods', params: { id: parkingId.value } };
  } else {
    return { name: 'payment-methods', params: { id: parkingId.value, slot: slotId.value } };
  }
});

onMounted(async () => {
  await handleReservation(parkingId, slotId, false);
})
</script>

<style scoped>
.text-darkblue {
  color: #121923;
}
.bg-darkblue {
  background-color: #121923;
}
</style>
