<template>
  <div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
    
    <!-- Componente de navegación -->
    <Navbar class="hidden sm:flex"/>

    <!-- Botón de retroceso -->
    <BackBtn/>

    <!-- Contenedor Principal -->
    <div v-if="!successfulSend" class="flex-grow flex items-center justify-center px-4">
      <div class="w-full max-w-md space-y-4">

        <!-- Título -->
        <div class="text-center space-y-8">
          <h2 class="text-3xl font-medium text-center text-darkblue font-urbanist">¿Olvidaste Tu Contraseña?</h2>
          <p class="text-gray-400 text-lg font-medium">
            ¡No te preocupes! Por favor, ingresa la dirección de correo electrónico vinculada a tu cuenta.
          </p>
        </div>

        <!-- Formulario -->
        <form @submit.prevent="onSubmit"  class="w-full max-w-sm md:max-w-md p-5 sm:p-8 bg-white rounded-2xl space-y-8">
          <input 
            type="email" 
            v-model="email" 
            placeholder="Correo Electrónico"
            class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
            required
            />
          <button
            type="submit"
            :disable="loading"
            class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
            <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
            <span>{{ loading ? "Cargando..." : "Restablecer" }}</span>
            </button>
        </form>
          <div v-if="alerts && alerts.length">
              <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                  {{ alert }}
              </div>
          </div>
      </div>
    </div>
    <!-- ModalSuccess -->
    <ModalSuccess v-else />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { watchEffect } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
import ModalSuccess from '@/components/ModalSuccess.vue';

import { handleSendResetCode, alerts, email, successfulSend } from '@/composables/shared/useSendResetCode';

const loading = ref(false);
const router = useRouter();

const onSubmit = () => {
  loading.value = true;

  setTimeout(()=>{
    handleSendResetCode()
    .finally(() => {
              loading.value = false;
          });
  },2000)
};

watchEffect(() => {
  if (successfulSend.value) { // 🔹 Usamos .value para acceder a la variable reactiva
    setTimeout(() => {
      router.push('/verification');
    }, 6000);
  }
});


</script>
