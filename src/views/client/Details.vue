<template>
  <div class="min-h-screen bg-white font-urbanist flex flex-col justify-center items-center">
    
    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn />

    <!-- Título -->
    <h1 class="text-2xl sm:text-3xl text-center mt-4 text-darkblue">Detalles De Reserva</h1>

    <!-- Tarjeta principal -->
    <div class="w-[75%] sm:w-[90%] bg-white rounded-2xl shadow-md mt-10 overflow-hidden border-2 border-darkblue">

      <!-- Imagen -->
      <img
        :src="reservationDetails.imagen"
        alt="Parqueadero Éxito"
        class="w-full h-48 object-cover rounded-t-xl"
      />

      <!-- Contenido -->
      <div class="p-4 space-y-4">
        <div>
          <h2 class="text-4xl md:text-5xl font-bold text-darkblue">{{ reservationDetails.parqueadero }}</h2>
          <p class="text-lg text-gray-600">{{ reservationDetails.direccion }}</p>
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
              <span class="text-base md:text-md font-base  text-darkblue">{{ reservationDetails.fecha_inicio }}</span>
            </div>
          </div>

          
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-calendar-days"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Hasta</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ reservationDetails.fecha_fin }}</span>
            </div>
          </div>

          <!-- Desde -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-to-bracket"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Desde</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ reservationDetails.hora_inicio }}</span>
            </div>
          </div>

          <!-- Hasta -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 items-center gap-3 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-from-bracket"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <span class="font-bold text-darkblue">Hasta</span>
              <span class="text-base md:text-md font-base  text-darkblue">{{ reservationDetails.hora_fin }}</span>
            </div>
          </div>

          

          <!-- Plaza -->
          <div class="flex justify-around items-center px-2 pt-2 pb-1 rounded-xl border-2 border-darkblue">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <div class="flex flex-col justify-center items-center">
              <p class="text-md md:text-lg font-bold text-darkblue">Plaza</p>
              <p class="text-base md:text-md font-base text-darkblue">{{ reservationDetails.plaza }}</p>
            </div>
          </div>

          <!-- Precio -->
          <div class="flex items-center justify-center px-4 pt-2 pb-1 rounded-xl border" style="background-color: #121923;">
            <span class="font-bold text-white text-2xl">{{ new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(reservationDetails.monto_total) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Botón Código De Acceso -->
    <div class="flex justify-center mt-6">
      <div class="w-96">
        <button
          class="bg-darkblue text-white w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md"
        >
          <i class="fa-solid fa-qrcode text-lg"></i>
          Código De Acceso
        </button>
      </div>
    </div>

  <!-- Cancelar Reserva -->
<div class="flex items-center justify-center gap-4 mb-10 mt-8">
  <div class="flex items-center gap-3">
    <!-- Ícono sin fondo azul -->
    <img src="@/assets/icons/cancelartik.png" alt="Cancelar" class="w-6 h-6" />

    <div class="flex flex-col">
      <span class="font-bold text-darkblue text-base">Cancelar Reserva</span>
      <span class="text-xs text-gray-400">Puedes cancelar tu reserva,<br>aplican términos y condiciones.</span>
    </div>
  </div>

  <div class="w-6 h-6 rounded-full border border-darkblue flex items-center justify-center">
    <i class="fa-solid fa-info text-darkblue text-xs"></i>
  </div>
</div>


  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import { ref, onMounted } from 'vue'
import { useRouter , useRoute  } from 'vue-router';
import { handleReservationDetails, reservationDetails } from '@/composables/client/useReservationDetails';


const router = useRouter();
const route = useRoute();

const resevationId = ref(route.params.id);

onMounted(async () => {
  await handleReservationDetails(resevationId);
})
</script>
