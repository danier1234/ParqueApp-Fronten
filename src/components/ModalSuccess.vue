<template>
  <!-- Ventana modal tipo ventanilla -->
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div
      class="w-5/6 sm:w-2/3 md:w-1/2 lg:w-2/5 xl:w-1/3 flex flex-col px-6 py-8 sm:px-8 bg-white rounded-2xl text-center border border-gray-300 shadow-lg"
    >
      <div class="flex flex-col justify-center items-center space-y-4">
        <!-- Ícono verificado personalizado -->
        <img src="@/assets/icons/verificado.png" alt="Verificado" class="w-24 h-24" />
        <h2 v-if="content.title" class="text-xl sm:text-2xl font-semibold text-darkblue">
          {{ content.title }}
        </h2>
        <p v-if="content.text" class="text-md sm:text-lg text-gray-600">
          {{ content.text }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const routeName = computed(() => `${route.name}`)

const contentMap = {
  'reset-password': {
    title: '¡Contraseña Actualizada Con Éxito!',
    text: 'Usa la nueva para iniciar sesión'
  },
  'update-user-info': {
    title: '¡Información Actualizada!',
    text: 'Tu información fue actualizada exitosamente.'
  },
  'register': {
    title: '¡Registro Exitoso!',
    text: 'Revisa tu correo electrónico para activar tu cuenta y empezar a usar nuestros servicios.'
  },
  'admin-register': {
    title: '¡Registro Exitoso!',
    text: 'Revisa tu correo electrónico para activar tu cuenta y empezar a usar nuestros servicios.'
  },
  'operator-register': {
    title: '¡Registro Exitoso!',
    text: 'Tu operario puede revisar su correo electrónico para activar su cuenta y empezar a realizar sus labores'
  },
  'login': {
    title: '¡Has activado tu cuenta exitosamente!'
  },
  'forgot-password': {
    title: '¡Solicitud Procesada Exitosamente!',
    text: 'Recibirás un código de verificación en tu correo. Revisa tu bandeja de entrada para continuar el proceso.'
  },
  'user-info': {
    title: '¡Cuenta Eliminada!',
    text: 'La cuenta ha sido eliminada exitosamente.'
  },
  'parking-register': {
    title: '¡Registro Completado!',
    text: 'El parqueadero ha sido registrado exitosamente.'
  },
  'update-parking-info': {
    title: '¡Información Actualizada!',
    text: 'La información deL parqueadero fue actualizada exitosamente.'
  },
  'payment-methods': {
    title: '¡Pago Realizado!',
    text: 'Tu reservación se ha completado exitosamente'
  },
  'scan-qr:entrada': {
    title: '¡QR Validado Para Entrada!',
    text: 'La reserva está en curso.'
  },
  'scan-qr:salida': {
    title: '¡QR Validado Para Salida!',
    text: 'La reserva ha finalizado.'
  },
}

// const content = computed(() => contentMap[routeName.value] || {
//   title: '¡Operación Exitosa!',
//   text: 'La acción se ha completado correctamente.'
// })

const getContentKey = () => {
  // Clave compuesta para rutas con query especial (solo si se necesita)
  if (route.name === 'scan-qr' && route.query.entrada === "true") {
    return 'scan-qr:entrada'
  }
  if (route.name === 'scan-qr' && route.query.salida === "true") {
    return 'scan-qr:salida'
  }

  // Por defecto, usa solo el nombre
  return route.name
}

const content = computed(() => contentMap[getContentKey()] || {
  title: '¡Operación Exitosa!',
  text: 'La acción se ha completado correctamente.'
})

</script>
