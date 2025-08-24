<template>
  <div class="h-dvh sm:h-screen flex flex-col items-center bg-white size-[40%] font-urbanist">
    
    <!-- Componente de navegación -->
    <Navbar class="hidden sm:flex"/>

    <!-- Botón de retroceso -->
    <BackBtn/>

    <div v-if="!showModal" class="w-full flex flex-col max-w-md p-8 space-y-6 bg-white rounded-2xl my-24 sm:my-auto">
      <h2 class="text-4xl font-medium text-center text-darkblue font-urbanist">Inicia Sesión</h2>
      
      <form @submit.prevent="login" class="space-y-5">
        <!-- Campo para correo electrónico -->
        <input 
          v-model="userData.email"
          type="email"
          id="email"
          class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
          placeholder="Correo Electrónico"
          required
        />

        <!-- Campo para contraseña con "ojito" -->
        <div class="relative">
          <input
            v-model="userData.password"
            :type="showPassword ? 'text' : 'password'"
            id="password"
            class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
            placeholder="Contraseña"
            required
          />
          <!-- Ícono del ojo -->
          <button
            type="button"
            @click="togglePassword"
            class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-darkblue"
          >
            <font-awesome-icon :icon="showPassword ? ['fas', 'eye-slash'] : ['fas', 'eye']" class="w-5 h-5" />
          </button>
        </div>

        <RouterLink to="/forgot-password" class="text-gray-400 flex justify-end hover:text-darkblue">¿Olvidaste Tu Contraseña?</RouterLink>  

        <button
          type="submit"
          :disable="loading"
          class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
          <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
          </svg>
          <span>{{ loading ? "Cargando..." : "Ingresar" }}</span>
        </button>
      </form>
      
      <!-- Componente de integración -->
      <btnsIntegration />

      <!-- Sección de registro -->
      <div class="flex justify-center gap-1 self-center w-3/4 sm:hidden">
        <p>¿No Tienes Una Cuenta?</p>
        <RouterLink to="/register" class="text-aqua font-bold">Regístrate</RouterLink>
      </div>

      <!-- Mostrar errores -->
      <div v-if="alerts.length" class="mt-4 p-3 bg-red-100 text-red-600 rounded-lg">
        <ul>
          <li v-for="(alert, index) in alerts" :key="index">{{ alert }}</li>
        </ul>
      </div>
    </div>

    <!-- ModalSuccess -->
    <ModalSuccess v-else />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/userStore';

import { userData, handleLogin, isAuthenticated, alerts, loading } from '@/composables/shared/useAuth';
import Navbar from '@/components/Navbar.vue';
import btnsIntegration from '@/components/BtnsIntegration.vue';
import ModalSuccess from '@/components/ModalSuccess.vue';
import BackBtn from '@/components/BackBtn.vue';


const route = useRoute();
const router = useRouter();

const showPassword = ref(false);
const showModal = ref(false);

// **Si el usuario ya está autenticado, redirigir al dashboard**
const userStore = useUserStore(); 
onMounted(() => {

  userStore.setUserName(localStorage.getItem('user_name') || '') //Busca el nombre del usuario
  redirect(); // Redirigir según el tipo de usuario
  // Mostrar modal si se redirige tras la activación de cuenta
  if (route.query.activado === "true") {
    showModal.value = true;
    setTimeout(() => {
      showModal.value = false;
    }, 3000);
  }
});

// Alternar visibilidad de la contraseña
function togglePassword() {
  showPassword.value = !showPassword.value;
}

async function login() {
  alerts.value = []; // Limpiar errores previos
  loading.value = true; // Activar estado de carga

  await handleLogin(userStore);
  redirect();
  loading.value = false; // Desactivar estado de carga  
}

const redirect = async () => {
  if (await isAuthenticated()) {
    let tipoUsuario = localStorage.getItem('user_role') || 'Cliente'; // Obtener el tipo de usuario

    // Redirigir según el tipo de usuario
    switch (tipoUsuario) {
      case 'Operario':
        router.push('/operator-home');
        break;
      case 'Admin':
        router.push('/admin-home');
        break;
      default:
      router.push('/client-home');
    }
  } else { return }
}
</script>
