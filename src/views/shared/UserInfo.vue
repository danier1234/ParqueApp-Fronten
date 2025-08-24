<template>
    <div class="h-screen flex flex-col bg-white font-urbanist">
        <!-- Navbar visible solo en pantallas sm o mayores -->
        <Navbar class="hidden sm:flex" />
    
        <div class="flex flex-row w-full justify-center items-start">
          <BackBtn v-if="user_role=='Cliente'"/>
          <SideBar v-else-if="user_role=='Admin'"/>
          <SideBarOperator v-else />

          <!-- Botón de retroceso -->
          
          <div class="flex flex-col w-full justify-center items-center my-20 sm:my-">
        <div class="w-full max-w-md p-8 space-y-14 bg-white rounded-2xl">
          <h2 class="text-2xl sm:text-4xl font-medium text-darkblue text-center mb-8">Tu Información</h2>
    
          <form class="space-y-4 sm:space-y-5">
            <!-- Campos siempre en fila (incluso en móvil) -->
            <div class="flex gap-4">
                <input :value="userData.name || ''" type="text" placeholder="Nombre" disabled class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none font-poppins"/>
                <input :value="userData.lastName || ''" type="text" placeholder="Apellido" disabled class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none font-poppins"/>
            </div>

            <div>
              <input :value="userData.email || ''" type="email" placeholder="Correo Electrónico" disabled  class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none font-poppins"/>
            </div>
            <div>
              <input :value="userData.phoneNumber || ''" type="tel" placeholder="Número De Teléfono" disabled  class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none font-poppins"/>
            </div>
            
              <!-- Botón que navega a UpdateUserInfo.vue -->
              <div class="flex justify-center items-center">
                  <RouterLink to="/update-user-info"
                    type="button"
                    class="w-full p-3 text-white text-center font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors"
                  >   
                    Actualizar
                  </RouterLink>
              </div>
            </form>
          
          <!-- Eliminar cuenta -->
          <div class="flex justify-center items-center gap-2 cursor-pointer" @click="showDeleteModal = true">
            <font-awesome-icon 
              :icon="['fas', 'user-xmark']"
              :style="{ color:'#1E232C'}" class="w-1/6 h-1/6"/>

              <div class="flex flex-col w-2/3 sm:w-3/5 justify-center items-start text-sm text-darkblue">
                <span class="font-bold text-lg ml-2">Eliminar Cuenta</span>
                <p class="text-center text-xs sm:text-md">Una vez elimines tu cuenta, no hay vuelta atrás, por favor asegúrate.</p>
            </div>
        </div>
      </div>
    </div>
        <ModalDelete :show="showDeleteModal" @cancel="showDeleteModal = false" @delete="handleDelete" />
        <ModalSuccess v-if="showSuccessModal" />
    </div>
  </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useRoute } from 'vue-router'
  import { handleUserInfo, userData } from '@/composables/shared/useUserInfo';
  import Navbar from '@/components/Navbar.vue'
  import BackBtn from '@/components/BackBtn.vue';
  import SideBar from '@/components/SideBar.vue';
  import SideBarOperator from '@/components/SideBarOperator.vue'
  import ModalDelete from '@/components/ModalDelete.vue'
  import ModalSuccess from '@/components/ModalSuccess.vue'

  const showDeleteModal = ref(false)
  const showSuccessModal = ref(false)

  const user_role = localStorage.getItem('user_role');
  
  const router = useRouter()
  const route = useRoute()
  
  onMounted(async () => {
    await handleUserInfo();
  })

  function handleDelete() {
  showDeleteModal.value = false
  showSuccessModal.value = true

  // Simula la eliminación con delay (reemplaza por tu lógica real)
  setTimeout(() => {
    showSuccessModal.value = false
  }, 4000)
  
  
}
  </script>
  