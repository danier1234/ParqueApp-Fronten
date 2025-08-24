<template>
  <div class="min-h-screen bg-[#fefae0] font-urbanist relative">
    <!-- Menú lateral -->
    <transition name="fade">
      <div
        v-if="showMenu"
        class="fixed top-0 right-0 z-50 w-64 h-full bg-white shadow-lg border-l border-gray-300 flex flex-col"
      >
        <!-- Encabezado del menú -->
        <div class="flex justify-between items-center px-4 py-3 border-b border-gray-300">
          <div>
            <p class="text-xs text-gray-400 font-medium">ParqueApp</p>
            <h2 class="text-md font-bold">Menú</h2>
          </div>
          <button
            @click="toggleMenu"
            class="w-6 h-6 flex items-center justify-center rounded bg-black text-white text-sm font-bold hover:bg-gray-800"
          >
            ×
          </button>
        </div>

        <nav class="flex flex-col py-2 px-4 space-y-4">
          <RouterLink to="/user-info" class="flex items-center space-x-3 cursor-pointer hover:font-bold focus:ring-2 focus:ring-darkblue focus:outline-none">
            <img src="@/assets/icons/user.jpg" class="w-5 h-5" />
            <span>Tu Información</span>
          </RouterLink>
          <RouterLink to="/your-vehicles" class="flex items-center space-x-3 cursor-pointer hover:font-bold focus:ring-2 focus:ring-darkblue focus:outline-none">
            <img src="@/assets/icons/car.jpg" class="w-5 h-5" />
            <span>Tus Vehículos</span>
          </RouterLink>
          <RouterLink to="/reservation-history" class="flex items-center space-x-3 cursor-pointer hover:font-bold focus:ring-2 focus:ring-darkblue focus:outline-none">
            <img src="@/assets/icons/time.jpg" class="w-5 h-5" />
            <span>Tu Historial De Reservas</span>
          </RouterLink>
          <hr />
          <button type="button" @click="openModal" class="flex items-center space-x-3 cursor-pointer hover:font-bold focus:ring-2 focus:ring-darkblue focus:outline-none">
            <img src="@/assets/icons/cierre.jpg" class="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </nav>
      </div>
    </transition>

    <ModalLogout
      :show="showModalLogout"
      @close="closeModal"
      @accept="handleAccept"
    />

    <!-- Header -->
    <header class="bg-[#f5f5f5] sm:bg-darkblue text-darkblue sm:text-white px-6 py-1 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
      <div>
        <h1 class="text-2xl lg:text-3xl font-bold text-darkblue sm:text-white">Hola, {{ userStore.user_name }} 👋🏼</h1>
        <p class="text-xs sm:text-sm font-bold block sm:inline sm:font-normal">
          Encuentra un lugar de estacionamiento fácil.
        </p>
      </div>

      <!-- Search + icon -->
      <div class="flex self-center items-center lg:justify-between space-x-4 w-3/4 sm:w-1/2 lg:w-auto">
        <div class="relative flex-1 sm:flex-none mt-5 sm:m-0">
          <img
            src="@/assets/lupa.svg"
            alt="Buscar"
            class="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
          <input
            v-model="searchTerm"
            @input="handleInput"
            type="text"
            placeholder="Buscar Parqueadero"
            class="pl-9 pr-3 py-1 w-full rounded-md text-darkblue placeholder-gray-500 focus:outline-none border border-darkblue sm:border-none"
          />
        </div>
        <button @click="toggleMenu" class="text-darkblue sm:text-white text-4xl my-auto">&#9776;</button>
      </div>
    </header>

    <!-- Subtítulo -->
    <div class="text-center mt-6 mb-4">
      <h2 class="text-md lg:text-xl font-medium">Parqueaderos Más Cercanos</h2>
    </div>
  <div class="flex flex-col justify-center items-center">
      <!-- Contenedor tarjetas -->
      <div v-if="parkings.length>0" class="m-auto w-full max-w-2xl px-4">
        <div class="bg-[#e6dbc3] p-4 rounded-xl border-2 border-darkblue">
          <div class="space-y-4">
            <RouterLink 
            v-for="(parkings) in filteredParks"
            :key="parkings.id"
            class="flex bg-white shadow-md rounded-xl overflow-hidden border-2 border-darkblue relative"
            :to="{ name: 'parking-details', params: { id: parkings.id } }"
            >
              <span 
                v-if="parkings.distance && parseFloat(parkings.distance.replace(' km', '').trim())" class="absolute top-0 right-0 bg-darkblue text-white text-[10px] px-2 py-[1px] rounded-bl-md font-medium"><span>{{ parkings.distance }}</span></span>
              <div class="relative w-28 sm:w-40 sm:h-24">
                <img :src="parkings.image" alt="parqueadero" class="w-full h-full object-cover" />
              </div>

              <div class="flex-1 py-2 px-2 flex flex-col justify-between sm:justify-center sm:px-0">
                <h3 class="text-2xl sm:text-3xl lg:text-4xl text-darkblue font-bold ml-3">{{ parkings.name }}</h3>
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <p class="text-[10px] sm:text-lg text-gray-600 whitespace-normal sm:whitespace-nowrap overflow-hidden sm:text-ellipsis ml-3">
                    {{ parkings.address }}
                  </p>
                  <div class="w-full sm:w-auto flex justify-end items-center mt-1 sm:mt-0">
                    <span class="text-lg sm:text-2xl text-darkblue font-bold mr-1">{{ parkings.price }}</span>
                    <span class="text-[8px] sm:text-lg text-gray-500 sm:mr-3 ">Hora</span>
                  </div>
                </div>
              </div>
            </RouterLink >
          </div>
        </div>
      </div>

      <!-- 1️⃣ Si está buscando (input activo), pero no hay coincidencias -->
      <div v-if="isSearching && !hasFilteredResults" class="flex flex-col gap-5">
        <p class="text-md lg:text-xl font-medium p-3 rounded-lg relative text-center bg-yellow-100 text-yellow-600">
          🔍 No encontramos parqueaderos que coincidan con tu búsqueda.
        </p>
        <p class="text-md lg:text-xl font-medium p-3 rounded-lg relative text-center bg-yellow-100 text-yellow-600">
          📝 Intenta escribir otro nombre o revisa la ortografía.
        </p>
      </div>

      <!-- 2️⃣ Si NO hay parqueaderos en absoluto (y no está buscando) -->
      <div v-else-if="!hasParkings" class="flex flex-col gap-5">
        <p class="text-md lg:text-xl font-medium p-3 rounded-lg relative text-center bg-yellow-100 text-yellow-600">
          🚫 Por ahora no encontramos parqueaderos cerca de tu ubicación.
        </p>
        <p class="text-md lg:text-xl font-medium p-3 rounded-lg relative text-center bg-yellow-100 text-yellow-600">
          🔎 Puedes intentar buscar uno escribiendo su nombre o ciudad en el campo de búsqueda.
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { handleLogout } from '@/composables/shared/useAuth'
import { handleParkingSearch, parkings }from '@/composables/client/useParkingSearch'
import ModalLogout from "@/components/ModalLogout.vue"

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
userStore.setUserName(localStorage.getItem('user_name'))

const showModalLogout = ref(false)

const openModal = () => {
  showModalLogout.value = true
  toggleMenu()
}

const closeModal = () => {
  showModalLogout.value = false
}

const handleAccept = () => {
  showModalLogout.value = false
  handleLogout(router)
}

const showMenu = ref(false)
const toggleMenu = () => {
  showMenu.value = !showMenu.value
}

const hasParkings = computed(() => parkings.value.length > 0);
const hasFilteredResults = computed(() => filteredParks.value.length > 0);
const isSearching = computed(() => searchTerm.value.trim().length > 0);


const filteredParks = computed(() =>
parkings.value.filter((parking) => 
  (parking.name && parking.name.toLowerCase().includes(searchTerm.value.toLowerCase())) ||
  (parking.city && parking.city.toLowerCase().includes(searchTerm.value.toLowerCase()))
)
);

const searchTerm = ref('')

// Busqueda por ubicación
const searchNearbyParkings = async () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const long = position.coords.longitude;

      await handleParkingSearch({ lat, long });
    }, async (error) => {
      console.error("Error al obtener ubicación:", error);
      await searchByTerm();  // si falla GPS, busca por searchTerm
    });
  } else {
    console.log("La geolocalización no es soportada por este navegador.");
    await searchByTerm();
  }
};

// Busqueda por texto
const searchByTerm = async () => {
  const term = searchTerm.value.trim();
  const searchData = term ? { busqueda: term } : {};
  await handleParkingSearch(searchData);
}

// Ejecutar al montar
onMounted(async () => {
  await searchNearbyParkings();
});

// Ejecutar cuando escribe el usuario
const handleInput = async () => {
  if (searchTerm.value.trim() === '') {
    // Si el input está vacío, vuelve a buscar parqueaderos cercanos
    await searchNearbyParkings();
  } else {
    // Si hay texto, busca por el término
    await searchByTerm();
  }
}
</script>

<style scoped>
.bg-darkblue {
  background-color: #1D212A;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  header .flex {
    justify-content: space-between;
    align-items: center;
  }
  header button {
    position: absolute;
    top: 0.5rem;
    right: 1rem;
  }
}
</style>
