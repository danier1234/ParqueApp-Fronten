<template>
<div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
        <Navbar class="hidden sm:flex"/>

        <ModalSuccess v-if="showModal" />
        <div v-else class="flex flex-row w-full justify-center items-start">
            <SideBarOperator />
            <div class="flex flex-col w-full mt-8 gap-24">
                <h2 class="text-2xl sm:text-3xl font-medium text-center text-darkblue font-urbanist">Escanear QR</h2>

                
                    <div class="flex flex-col items-center justify-center p-4">
                        <video
                        ref="video"
                        class="rounded shadow mb-4"
                        width="300"
                        height="300"
                        autoplay
                        ></video>

                        <canvas ref="canvas" class="hidden"></canvas>

                        <button
                            @click="toggleCamera"
                            :class="scanning
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-blue-600 hover:bg-blue-700'
                            "
                            class="text-white font-semibold py-2 px-4 rounded mb-4 transition"
                            >
                            {{ scanning ? 'Detener cámara' : 'Iniciar cámara' }}
                        </button>


                        <p class="text-gray-800 font-medium mb-4">{{ resultText }}</p>

                    </div>
            </div>
        
    </div>
</div>  
</template>


<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import SideBarOperator from '@/components/SideBarOperator.vue'
import ModalSuccess from '@/components/ModalSuccess.vue';

import { handleQRValidation } from '@/composables/operator/useQRValidation';
import jsQR from 'jsqr'

const router = useRouter()
const route = useRoute()

const video = ref(null)
const canvas = ref(null)
const resultText = ref('')
const QRLink = ref('')
const scanning = ref(false)
const showModal = ref(false) 

let stream = null

async function toggleCamera() {
if (scanning.value) {
    stopCamera()
} else {
    await startCamera()
}
}

async function startCamera() {
try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true })
    video.value.srcObject = stream
    video.value.style.display = 'block'
    scanning.value = true
    requestAnimationFrame(scanQRCode)
} catch (err) {
    console.error('Error al acceder a la cámara:', err)
}
}

function stopCamera() {
scanning.value = false
if (stream) {
    stream.getTracks().forEach(track => track.stop())
    stream = null
}
if (video.value) {
    video.value.style.display = 'none'
}
}

function scanQRCode() {
if (!scanning.value) return

const c = canvas.value
const v = video.value
const ctx = c.getContext('2d')

if (v.readyState === v.HAVE_ENOUGH_DATA) {
    c.width = v.videoWidth
    c.height = v.videoHeight
    ctx.drawImage(v, 0, 0, c.width, c.height)

    const imageData = ctx.getImageData(0, 0, c.width, c.height)
    const code = jsQR(imageData.data, c.width, c.height)

    if (code) {
    QRLink.value = code.data
    console.log(` QRLINK ${JSON.stringify(QRLink.value, null, 2)}`);
    resultText.value = '¡Código QR escaneado con éxito!'
    stopCamera();
    handleQRValidation(QRLink.value, router);
    return
    } else {
    resultText.value = 'Escaneando...'
    }
}

if (scanning.value) {
    requestAnimationFrame(scanQRCode)
}
}


// if (route.query.entrada === "true") {
//     showModal.value = true;
//     setTimeout(() => {
//     showModal.value = false;
//     }, 3000);
// } else if (route.query.salida === "true") {
//     showModal.value = true;
//     setTimeout(() => {
//     showModal.value = false;
//     }, 3000);
// } 


watch(() => route.fullPath, (newPath) => {
if (route.path === '/scan-qr') {
    if (route.query.entrada === 'true' || route.query.salida === 'true') {
    showModal.value = true
    setTimeout(() => {
        showModal.value = false
    }, 3000)
    }
}
})


onMounted(() => {
// Validar que la ruta es exactamente '/scan-qr'
if (route.path === '/scan-qr') {
    if (route.query.entrada === 'true') {
    showModal.value = true
    setTimeout(() => {
        showModal.value = false
    }, 3000)
    } else if (route.query.salida === 'true') {
    showModal.value = true
    setTimeout(() => {
        showModal.value = false
    }, 3000)
    }
}
})


onUnmounted(() => {
stopCamera()
})
</script>
