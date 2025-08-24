<template>
  <div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
    <!-- Componente de navegación -->
    <Navbar class="hidden sm:flex"/>

    <!-- Botón de retroceso -->
    <BackBtn/>

    <div v-if="!passwordReset" class="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl m-auto">
      <h2 class="text-4xl font-medium text-center text-darkblue font-urbanist">
        Cambia Tu Contraseña
      </h2>
      <p class="text-gray-400 text-lg font-medium text-center">
        Tu nueva contraseña debe ser única y diferente de las utilizadas anteriormente.
      </p>

      <form @submit.prevent="onSubmit" class="space-y-8 pt-4">
        
          <!-- Campo Nueva Contraseña -->
            <input
              v-model="newPassword"
              :type="showPassword ? 'text' : 'password'"
              id="new-password"
              class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
              placeholder="Nueva Contraseña"
              required
            />

            <!-- Campo Confirmar Contraseña -->
            <input
              v-model="confirmPassword"
              :type="showPassword ? 'text' : 'password'"
              id="confirm-password"
              class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
              placeholder="Confirmar Contraseña"
              required
            />
        
        <!-- Checkbox para mostrar/ocultar contraseña -->
        <div class="flex items-center space-x-2 mb-2">
          <input 
            type="checkbox" 
            id="showPassword" 
            v-model="showPassword"
            class="w-4 h-4 text-darkblue bg-lightgray focus:ring-darkblue border-gray-300 rounded"
          />
          <label for="showPassword" class="text-sm text-darkblue font-poppins">
            Mostrar Contraseña
          </label>
        </div>
        <button
            type="submit"
            :disable="loading"
            class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
            <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
            </svg>
            <span>{{ loading ? "Cargando..." : "Restablecer Contraseña" }}</span>
          </button>
      </form>

      <div v-if="alerts && alerts.length">
              <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                  {{ alert }}
              </div>
      </div>
    </div>

    <ModalSuccess v-else/>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { watchEffect } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import ModalSuccess from '@/components/ModalSuccess.vue';
import { handleResetPassword, alerts, newPassword, confirmPassword, passwordReset } from '@/composables/shared/useResetPassword';


const router = useRouter();
const loading = ref(false);
const showPassword = ref(false);


const onSubmit = () => {
  loading.value = true;

    setTimeout(()=>{
      handleResetPassword()
        .finally(() => {
                  loading.value = false;
              });
    },2000);
  };

  watchEffect(() => {
    if (passwordReset.value) { 
      setTimeout(() => {
        router.push('/login');
      }, 6000);
    }
  });


// Función para cambiar contraseña
function resetPassword() {
  if (newPassword.value && confirmPassword.value) {
    if (newPassword.value === confirmPassword.value) {
      console.log('Contraseña actualizada:', newPassword.value);
      passwordResetSuccess.value = true; // Mostrar mensaje de éxito
    } else {
      alert('Las contraseñas no coinciden.');
    }
  } else {
    alert('Por favor completa ambos campos.');
  }
}

</script>
