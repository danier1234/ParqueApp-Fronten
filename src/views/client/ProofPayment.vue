<template>
  <div class="min-h-screen bg-white font-urbanist flex flex-col items-center relative">
    
    <!-- Botón de compartir fijo en la esquina superior derecha -->
    <button
  @click="share"
  aria-label="Compartir"
  class="fixed right-4 top-10 sm:top-20 z-50 text-darkblue text-2xl hover:text-blue-600 transition-colors"
>
  <i class="fa-solid fa-share-alt"></i>
</button>



    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn class="self-start ml-4 mt-2" />

    <!-- Título -->
    <h1 class="text-2xl sm:text-3xl text-center mt-10 sm:mt-4 text-darkblue ml-3">Comprobante De Pago</h1>

    <!-- Tarjeta principal -->
    <div class="w-[75%] sm:w-[90%] bg-white rounded-2xl shadow-md mt-10 overflow-hidden border border-black">
      
      <!-- Imagen -->
      <img
        :src="exito"
        alt="Parqueadero Éxito"
        class="w-full h-48 object-cover rounded-t-2xl"
      />

      <!-- Contenido -->
      <div class="p-4 space-y-4">
        <div>
          <h2 class="text-3xl font-bold text-darkblue">Éxito</h2>
          <p class="text-sm text-gray-600">Calle 2a # 66–86 Km 11</p>
        </div>

        <!-- Detalles -->
        <div class="grid grid-cols-2 gap-2 text-sm">
          <!-- Plaza -->
          <div class="flex px-2 pt-2 pb-1 rounded-xl border items-center gap-3" style="border-width: 1.5px; border-color: #000;">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <div class="flex flex-col items-center">
              <span class="font-bold text-darkblue">Plaza</span>
              <span class="font-bold text-black">06</span>
            </div>
          </div>

          <!-- Tiempo -->
          <div class="flex px-2 pt-2 pb-1 rounded-xl border items-center gap-3" style="border-width: 1.5px; border-color: #000;">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-clock"></i>
            </div>
            <div class="flex flex-col items-center">
              <span class="font-bold text-darkblue">Tiempo</span>
              <span class="font-bold text-black">4 h</span>
            </div>
          </div>

          <!-- Desde -->
          <div class="flex px-2 pt-2 pb-1 rounded-xl border items-center gap-3" style="border-width: 1.5px; border-color: #000;">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-to-bracket"></i>
            </div>
            <div class="flex flex-col items-center">
              <span class="font-bold text-darkblue">Desde</span>
              <span class="font-bold text-black">7:00 AM</span>
            </div>
          </div>

          <!-- Hasta -->
          <div class="flex px-2 pt-2 pb-1 rounded-xl border items-center gap-3" style="border-width: 1.5px; border-color: #000;">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-right-from-bracket"></i>
            </div>
            <div class="flex flex-col items-center">
              <span class="font-bold text-darkblue">Hasta</span>
              <span class="font-bold text-black">11:00 AM</span>
            </div>
          </div>

          <!-- Fecha -->
          <div class="flex px-2 pt-2 pb-1 rounded-xl border items-center gap-3" style="border-width: 1.5px; border-color: #000;">
            <div class="bg-darkblue text-white rounded-lg px-5 py-2 flex items-center justify-center">
              <i class="fa-solid fa-calendar-days"></i>
            </div>
            <div class="flex flex-col items-center">
              <span class="font-bold text-darkblue">Fecha</span>
              <span class="font-bold text-black">02-04-25</span>
            </div>
          </div>

          <!-- Precio -->
          <div class="flex items-center justify-center px-4 pt-2 pb-1 rounded-xl border" style="background-color: #121923;">
            <span class="font-bold text-white text-lg">$20.000</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import exito from '@/assets/estaciones/exito.jpg';

function share() {
  if (navigator.share) {
    navigator.share({
      title: 'Comprobante de Pago',
      text: 'Mira este comprobante de pago',
      url: window.location.href
    }).catch((error) => console.log('Error compartiendo', error));
  } else {
    alert('Tu navegador no soporta la función de compartir');
  }
}
</script>

<style scoped>
.text-darkblue {
  color: #121923;
}
.bg-darkblue {
  background-color: #121923;
}
</style>
