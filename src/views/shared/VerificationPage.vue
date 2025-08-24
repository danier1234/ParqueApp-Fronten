<template>
  <div class="h-screen flex flex-col items-center bg-white font-urbanist relative">
    
    
    <!-- Componente de navegación -->
    <Navbar class="hidden sm:flex"/>

    <!-- Botón de retroceso -->
    <BackBtn/>

    <!-- Contenido principal -->
    <div class="flex flex-col items-center px-6 space-y-9 w-full max-w-sm md:max-w-md p-5 sm:p-8 bg-white rounded-2xl m-auto">
      <h2 class="text-4xl font-medium text-center text-darkblue font-urbanist">Verificación</h2>
      <p class="text-gray-400 text-lg font-medium text-center">
        Ingresa el código de verificación que acabamos de enviar a tu dirección de correo electrónico.
      </p>

      <!-- Inputs del código -->
      <form @submit.prevent="onSubmit" class="flex flex-col justify-center items-center gap-8">
        <div class="w-full space-x-4">
          <input
            v-for="(input, index) in 4"
            :key="index"
            v-model="code[index]"
            ref="codeInputs"
            type="text"
            maxlength="1"
            class="w-16 h-16 border-2 border-teal-400 rounded-lg text-center text-2xl font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-aqua"
            @input="moveToNext(index, $event)"
          />
        </div>
        <div class="w-full">
        <!-- Botón verificar -->
          <button
            type="submit"
            :disable="loading"
            class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
            <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
            <span>{{ loading ? "Cargando..." : "Verificar" }}</span>
          </button>
        </div>
    </form>

      <div v-if="alerts && alerts.length">
              <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                  {{ alert }}
              </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue';

import { ref, onMounted } from 'vue'
import { watchEffect } from 'vue';
import { useRouter } from 'vue-router'
import { handleVerifyResetCode, alerts, verifiedCode  }from '@/composables/shared/useVerifyResetCode';

const router = useRouter()
const code = ref(['', '', '', ''])
const codeInputs = ref([])
const loading = ref(false)

const onSubmit = () => {
  loading.value = true;

  const enteredCode = code.value.join('');

    setTimeout(()=>{
      handleVerifyResetCode(enteredCode)
        .finally(() => {
                  loading.value = false;
              });
    },2000);
  };

  watchEffect(() => {
    if (verifiedCode.value) { 
      setTimeout(() => {
        router.push('/reset-password');
      }, 2000);
    }
  });

// Función para mover automáticamente al siguiente input
function moveToNext(index, event) {
  if (event.inputType === 'deleteContentBackward') {
    if (index > 0) {
      codeInputs.value[index - 1].focus();
    }
  } else if (event.target.value.length === 1) {
    if (index < codeInputs.value.length - 1) {
      codeInputs.value[index + 1].focus();
    }
  }
}

// Guardar referencias de inputs
onMounted(() => {
  codeInputs.value = document.querySelectorAll('input[type="text"]');
});
</script>
