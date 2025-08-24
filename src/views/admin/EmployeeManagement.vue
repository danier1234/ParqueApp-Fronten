<template>
    <div class="h-screen flex flex-col items-center bg-white font-urbanist">
      <Navbar class="hidden sm:flex" />
      <BackBtn />
  
      <div class="flex-grow flex flex-col items-center justify-center px-4 w-full">
        <div class="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 overflow-x-auto">
          <h2 class="text-2xl font-semibold text-darkblue text-center mb-6">
            Gestion de empleados 
          </h2>
  
          <table class="min-w-full text-sm text-left text-gray-700">
            <thead class="text-xs uppercase bg-gray-100 text-gray-600">
              <tr>
                <th class="px-4 py-3">ID</th>
                <th class="px-4 py-3">Nombre</th>
                <th class="px-4 py-3">Cargo</th>
                <th class="px-4 py-3">Estado</th>
                <th class="px-4 py-3 text-center">Editar</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="empleado in empleados" :key="empleado.nombre" class="border-b hover:bg-gray-50">
                <td class="px-4 py-3">{{ empleado.id }}</td>
                <td class="px-4 py-3">{{ empleado.nombre }}</td>
                <td class="px-4 py-3">{{ empleado.cargo }}</td>
                <td class="px-4 py-3">{{ empleado.estado }}</td>
                <td class="px-4 py-3 flex gap-4 justify-center">
                  <!-- Edit State -->
                  <button @click="editarEstado(empleado)" class="text-gray-700 hover:text-blue-600">
                    <i class="fas fa-pencil-alt"></i>
                  </button>
                  <!-- Delete Employee -->
                  <button @click="eliminarEmpleado(empleado.nombre)" class="text-gray-700 hover:text-red-600">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
  
      <!-- Modal de edición de estado -->
      <div v-if="empleadoEditando" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white p-6 rounded-lg w-full max-w-sm">
          <h3 class="text-lg font-semibold mb-4">Change Status for {{ empleadoEditando.nombre }}</h3>
          <div class="space-y-3">
            <select v-model="empleadoEditando.estado" class="w-full border p-2 rounded">
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
          <div class="mt-4 flex justify-end gap-2">
            <button @click="empleadoEditando = null" class="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">Cancel</button>
            <button @click="guardarEstado" class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Save</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import Navbar from '@/components/Navbar.vue'
  import BackBtn from '@/components/BackBtn.vue'
  
  const empleados = ref([
    { id:'001', nombre: 'Ana López', cargo: 'Manager', estado: 'Activo' },
    { id:'002', nombre: 'Carlos Rivera', cargo: 'Auxiliar', estado: 'Inactivo' },
    { id:'003', nombre: 'Laura Gómez', cargo: 'Auxiliar', estado: 'Activo' },
    { id:'004', nombre: 'Diego Torres', cargo: 'Administrator', estado: 'Activo' },
  ])
  
  const empleadoEditando = ref(null)
  
  // Abrir modal para editar solo el estado
  const editarEstado = (empleado) => {
    empleadoEditando.value = { ...empleado }
  }
  
  // Guardar sólo el cambio de estado
  const guardarEstado = () => {
    const index = empleados.value.findIndex(e => e.nombre === empleadoEditando.value.nombre)
    if (index !== -1) {
      empleados.value[index].estado = empleadoEditando.value.estado
      empleadoEditando.value = null
    }
  }
  
  // Eliminar empleado con confirmación
  const eliminarEmpleado = (nombre) => {
    if (confirm(`Are you sure you want to delete ${nombre}?`)) {
      empleados.value = empleados.value.filter(e => e.nombre !== nombre)
    }
  }
  </script>
  
  <style scoped>
  .fas {
    font-size: 1rem;
  }
  </style>
  