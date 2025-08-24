<template>
  <div class="h-screen flex flex-col items-center bg-white font-urbanist">
    <Navbar class="hidden sm:flex" />
    
    <div class="flex flex-row w-full justify-center items-start">
      <SideBar />

      <div class="flex-grow flex flex-col items-center justify-center gap-4 px-4 w-5/6 lg:w-full">
        <h2 class="text-2xl sm:text-4xl font-medium text-center text-darkblue text-center my-8">Reservas</h2>
        <div class="w-full max-w-6xl bg-white shadow-lg rounded-2xl p-6 overflow-x-auto">

          <table class="min-w-full text-sm text-left text-gray-700">
            <thead class="text-xs uppercase bg-gray-100 text-gray-600">
              <tr>
                <th class="px-4 py-3">ID</th>
                <th class="px-4 py-3">Cliente</th>
                <th class="px-4 py-3">Importe</th>
                <th class="px-4 py-3">Estado</th>
                <th class="px-4 py-3">Fecha</th>
                <th class="px-4 py-3">Entrada</th>
                <th class="px-4 py-3">Salida</th>
                <th class="px-4 py-3 text-center">Editar</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="reserva in reservas" :key="reserva.id" class="border-b hover:bg-gray-50">
                <td class="px-4 py-3">{{ reserva.id }}</td>
                <td class="px-4 py-3">{{ reserva.cliente }}</td>
                <td class="px-4 py-3">{{ reserva.importe }}</td>
                <td class="px-4 py-3">
                  <span
                    :class="{
                      'bg-green-100 text-green-800': reserva.estado === 'Pagado',
                      'bg-yellow-100 text-yellow-800': reserva.estado === 'Pendiente',
                      'bg-red-100 text-red-800': reserva.estado === 'Cancelado'
                    }"
                    class="px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    {{ reserva.estado }}
                  </span>
                </td>
                <td class="px-4 py-3">{{ reserva.fecha }}</td>
                <td class="px-4 py-3">{{ reserva.entrada }}</td>
                <td class="px-4 py-3">{{ reserva.salida }}</td>
                <td class="px-4 py-3 flex gap-4 justify-center">
                  <button @click="editarReserva(reserva)" class="text-gray-700 hover:text-blue-600">
                    <i class="fas fa-pencil-alt"></i>
                  </button>
                  <button @click="eliminarReserva(reserva.id)" class="text-gray-700 hover:text-red-600">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal de edición -->
      <div v-if="reservaEditando" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white p-6 rounded-lg w-full max-w-md">
          <h3 class="text-lg font-semibold mb-4">Editar Reserva</h3>
          <div class="space-y-3">
            <input v-model="reservaEditando.cliente" class="w-full border p-2 rounded" placeholder="Cliente" />
            <input v-model="reservaEditando.importe" class="w-full border p-2 rounded" placeholder="Importe" />
            <select v-model="reservaEditando.estado" class="w-full border p-2 rounded">
              <option value="Pagado">Pagado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Cancelado">Cancelado</option>
            </select>
            <input v-model="reservaEditando.fecha" class="w-full border p-2 rounded" placeholder="Fecha" />
            <input v-model="reservaEditando.entrada" class="w-full border p-2 rounded" placeholder="Entrada" />
            <input v-model="reservaEditando.salida" class="w-full border p-2 rounded" placeholder="Salida" />
          </div>
          <div class="mt-4 flex justify-end gap-2">
            <button @click="reservaEditando = null" class="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">Cancelar</button>
            <button @click="guardarCambios" class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Guardar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from '@/components/Navbar.vue'
import SideBar from '@/components/SideBar.vue'


// Lista reactiva de reservas
const reservas = ref([
  { id: '001', cliente: 'Juan Pérez', importe: '$100.000', estado: 'Pagado', fecha: '01/04/2025', entrada: '08:00', salida: '10:30' },
  { id: '002', cliente: 'María López', importe: '$50.000', estado: 'Pendiente', fecha: '01/04/2025', entrada: '09:15', salida: '10:45' },
  { id: '003', cliente: 'Carlos Ruiz', importe: '$120.000', estado: 'Pagado', fecha: '31/03/2025', entrada: '07:30', salida: '11:00' },
  { id: '004', cliente: 'Gabriela Ríos', importe: '$88.000', estado: 'Pagado', fecha: '31/03/2025', entrada: '13:00', salida: '15:45' },
  { id: '005', cliente: 'Luis Torres', importe: '$72.000', estado: 'Pendiente', fecha: '31/03/2025', entrada: '11:45', salida: '13:00' },
  { id: '006', cliente: 'Sofía Herrera', importe: '$60.000', estado: 'Pagado', fecha: '30/03/2025', entrada: '06:30', salida: '09:30' },
  { id: '007', cliente: 'Pedro Castillo', importe: '$40.000', estado: 'Pendiente', fecha: '28/03/2025', entrada: '09:50', salida: '12:00' },
  { id: '008', cliente: 'Laura Pérez', importe: '$108.000', estado: 'Pagado', fecha: '29/03/2025', entrada: '14:00', salida: '16:30' },
  { id: '010', cliente: 'Andrea Firpo', importe: '$140.000', estado: 'Cancelado', fecha: '28/03/2025', entrada: '10:30', salida: '13:00' },
])

// Variables para edición
const reservaEditando = ref(null)

const editarReserva = (reserva) => {
  reservaEditando.value = { ...reserva } // copia para edición
}

const guardarCambios = () => {
  const index = reservas.value.findIndex(r => r.id === reservaEditando.value.id)
  if (index !== -1) {
    reservas.value[index] = { ...reservaEditando.value }
    reservaEditando.value = null
  }
}

const eliminarReserva = (id) => {
  const confirmar = confirm(`¿Estás seguro de que deseas eliminar la reserva con ID ${id}?`)
  if (confirmar) {
    reservas.value = reservas.value.filter(reserva => reserva.id !== id)
  }
}
</script>
