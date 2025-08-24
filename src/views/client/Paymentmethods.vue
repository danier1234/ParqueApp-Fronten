<template>
<div class="flex flex-col min-h-screen font-urbanist bg-white">
    <!-- Navbar y BackBtn -->
    <Navbar class="hidden sm:flex" />
      <BackBtn />

  <ModalSuccess v-if="successfulReservation"/>
  <div v-else class="flex flex-col  w-full justify-center items-center gap- my-24 md:my-14">
    <!-- Título y monto -->
    <div>
    <h1 class="text-center text-2xl font-normal text-[#1f2937]">Monto A Pagar</h1>
    <p class="text-center text-3xl font-bold text-green-500 mt-2">{{ new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(detailsPreReservation.monto_total) }}</p>

    <!-- Subtítulo -->
    <p class="text-center text-sm text-gray-500 mt-4">Selecciona Un Medio De Pago</p>
    </div>
    <!-- Opciones de pago -->
    <div class="flex flex-col justify-center items-center mt-6 space-y-6">
      <button @click="onPay"
      :disable="loading">
        <div v-if="loading" class="flex justify-center items-center w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer">
          <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
        </div>
      <img v-else
        src="/src/assets/icons/nequi.png"
        alt="Nequi"
        class="w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer"
      />
      </button>
      <button @click="onPay"
      :disable="loading">
        <div v-if="loading" class="flex justify-center items-center w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer">
          <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
        </div>
      <img v-else
        src="/src/assets/icons/daviplata.png"
        alt="Daviplata"
        class="w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer"
      />
      </button>
      <button @click="onPay"
      :disable="loading">
        <div v-if="loading" class="flex justify-center items-center w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer">
          <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
        </div>
      <img v-else
        src="/src/assets/icons/mercado-pago.png"
        alt="Mercado Pago"
        class="w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer"
      />
      </button>
      <button @click="onPay"
      :disable="loading">
        <div v-if="loading" class="flex justify-center items-center w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer">
          <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
        </div>
      <img v-else
        src="/src/assets/icons/payu.png"
        alt="PayU"
        class="w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer"
      />
      </button>
      <button @click="onPay"
      :disable="loading">
        <div v-if="loading" class="flex justify-center items-center w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer">
          <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
        </div>
      <img v-else
        src="/src/assets/icons/otros.png"
        alt="Otros"
        class="w-72 h-20 object-contain rounded-md border border-black transform transition-transform duration-300 hover:scale-110 cursor-pointer"
      />
      </button>
    </div>
  </div>
</div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
import ModalSuccess from '@/components/ModalSuccess.vue';
import { ref, onMounted, computed } from 'vue'
import { useRouter , useRoute  } from 'vue-router';
import { handleReservation, detailsPreReservation, successfulReservation } from '@/composables/client/useReservation';

const router = useRouter();
const route = useRoute();
const parkingId = ref(route.params.id);
const slotId = ref(route.params.slot);
const loading = ref(false);


const onPay = async () => {
  loading.value = true;
  await handleReservation(parkingId, slotId, true);
  setTimeout(() => {
    loading.value = true;
    },2000);
  if(successfulReservation){
    setTimeout(() => {
    router.push('/client-home');
    },4000);
  }
} 
</script>

