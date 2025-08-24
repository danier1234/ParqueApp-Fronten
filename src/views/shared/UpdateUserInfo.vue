<template>
    <div class="h-screen flex flex-col items-center bg-white font-urbanist">
      <!-- Navbar visible solo en pantallas sm o mayores -->
      <Navbar class="hidden sm:flex" />
      
      <!-- Botón de retroceso -->
      <BackBtn/>
      
    <div class="flex flex-col w-full justify-center items-center my-28 sm:my-auto">

    <div v-if="!updateSuccess" class="w-full max-w-md p-8 space-y-14 bg-white rounded-2xl">
        <h2 class="text-2xl md:text-3xl font-medium text-center text-darkblue font-urbanist">Actualiza Tu Información</h2>
        <div class="w-full max-w-sm md:max-w-md bg-white rounded-2xl">
        <form class="space-y-4 sm:space-y-5" @submit.prevent="onSubmit">
          
          <!-- Campos para Nombre y Apellido -->
            <div class="flex gap-3">
                <input 
                    v-model="userData.name"
                    type="text"
                    id="name"
                    class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                    placeholder="Nombre"
                    required
                />
                <input 
                    v-model="userData.lastName"
                    type="text"
                    id="lastName"
                    class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                    placeholder="Apellido"
                    required
                />
            </div>

            <!-- Campo para Correo Electrónico -->
            <div>
                <input 
                    v-model="userData.email"
                    type="email"
                    id="email"
                    class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                    placeholder="Correo Electrónico"
                    required
                />
            </div>

            <!-- Campo para Número de Teléfono -->
            <div>
                <input 
                    v-model="userData.phoneNumber"
                    type="tel"
                    id="phoneNumber"
                    class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                    placeholder="Número De Teléfono"
                    required
                />
            </div>
            <!-- Botón de guardar cambios -->
            <button
                type="submit"
                :disable="loading"
                class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
                <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
                </svg>
                <span>{{ loading ? "Cargando..." : "Guardar Cambios" }}</span>
            </button>
        </form>
        <div v-if="alerts && alerts.length" class="mt-4">
            <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                {{ alert }}
            </div>
        </div>
        </div>
      </div>
      <ModalSuccess v-else/>
    </div>
  </div>
  </template>
  
<script setup>
  import { ref, onMounted } from 'vue';
  import { useUserStore } from '@/stores/userStore';
  import { handleUserInfo } from '@/composables/shared/useUserInfo';
  import { handleUpdateUserInfo, updateSuccess } from '@/composables/shared/useUpdateUserInfo';

  import Navbar from '@/components/Navbar.vue';
  import ModalSuccess from '@/components/ModalSuccess.vue';
  import BackBtn from '@/components/BackBtn.vue';
  
  const alerts = ref([]);
  const loading = ref(false);
  
  const originalData = ref({});
  const userData = ref({ 
        name: '',
        lastName: '', 
        email: '',
        phoneNumber: ''
    });

  onMounted( async () => {
      await handleUserInfo();

      const userStore = useUserStore(); 
    // Obtener datos del usuario desde userStore
    userData.value.name = userStore.user_name;
    userData.value.lastName = userStore.user_lastName ;
    userData.value.email = userStore.user_email;
    userData.value.phoneNumber = userStore.user_phoneNumber;
    // Guardar los datos originales para comparar cambios
    originalData.value = { ...userData.value };
  });

  const hasChanges = () => {
      return JSON.stringify(userData.value) !== JSON.stringify(originalData.value);
  };

  const onSubmit = () => {
    if (!hasChanges()) {
        alerts.value = [];
        alerts.value.push('No has realizado ninguna modificación.');
        return;
    }else{
    loading.value = true;
    
      setTimeout(() => {
        handleUpdateUserInfo(userData)
        .finally(() => {
              loading.value = false;
          });
      },3000)
    }
  }

</script>
