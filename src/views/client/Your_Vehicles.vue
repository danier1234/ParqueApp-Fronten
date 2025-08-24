<template>
  <div class="flex flex-col min-h-screen font-urbanist bg-white">
    <!-- Navbar y BackBtn -->
    <Navbar class="hidden sm:flex"  />
    <div class="flex items-center px-4 py-4">
      <BackBtn />
    </div>

    <!-- Título -->
    <h1 class="text-center text-3xl font-normal text-[#1f2937] mt-4">Tus Vehículos</h1>

    <!-- Mensaje: No hay vehículos -->
    <div class="flex flex-col flex-grow justify-center items-center px-4">
      <p class="text-lg text-gray-500">No Tienes Vehículos</p>
      <p class="text-lg text-gray-500">Registrados Aún</p>
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import BackBtn from '@/components/BackBtn.vue'
</script>
