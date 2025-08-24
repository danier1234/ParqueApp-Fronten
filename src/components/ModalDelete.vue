<template>
  <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div class="bg-white p-6 rounded-xl w-11/12 max-w-md relative shadow-lg">
      <button class="absolute top-4 right-4 text-gray-500" @click="$emit('cancel')">✕</button>
      <div class="flex flex-col items-center space-y-4">
        <img :src="WarningIcon" alt="¡Advertencia!" class="w-14 h-14" />
        <h2 class="text-xl font-bold text-darkblue">Eliminar Cuenta</h2>
        <p class="text-center text-darkblue text-sm">Para Verificar, Escriba <strong>elimino mi cuenta</strong></p>
        <input
          v-model="verificationText"
          type="text"
          placeholder="elimino mi cuenta"
          class="w-full p-3 border rounded-lg focus:outline-none font-poppins"
        />
        <button
          @click="confirmDelete"
          :disabled="verificationText !== 'elimino mi cuenta'"
          class="w-full p-3 rounded-lg text-white font-semibold"
          :class="verificationText === 'elimino mi cuenta' ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-400 cursor-not-allowed'"
        >
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import WarningIcon from '@/assets/warning-icon.png'

defineProps({
  show: Boolean
})

const emit = defineEmits(['cancel', 'delete'])

const verificationText = ref('')

function confirmDelete() {
  emit('delete')
  verificationText.value = ''
}
</script>
