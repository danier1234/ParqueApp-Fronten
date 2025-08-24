import { ref } from 'vue'
import { useHttpClient } from '@/composables/useHttpsClient'

const { post } = useHttpClient()
const alerts = ref([])
const email = ref('')
const successfulSend = ref(false);

const handleSendResetCode = async () => {
    alerts.value = [] // Limpiar errores previos

    const data = {
        email: email.value.trim(), // 🔹 Evitar espacios en blanco
    }

    try {
        await post('/send-reset-code/', data)
        if(alerts.value.length == 0){successfulSend.value = true}
    } catch (errorMessage) {
        let parsedError = null

        try {
            parsedError = JSON.parse(errorMessage) // Intentar convertir a JSON
        } catch {
            parsedError = { message: errorMessage } // Si no es JSON válido, usar mensaje original
        }

        // 🔹 Mostrar errores correctamente en la interfaz
        if (parsedError.errors) {
            Object.values(parsedError.errors).forEach(errorArray => {
                if (Array.isArray(errorArray)) {
                    errorArray.forEach(detail => {
                        alerts.value.push(typeof detail === 'string' ? detail : detail.string)
                    })
                } else if (typeof errorArray === 'string') {
                    alerts.value.push(errorArray)
                }
            })
        } else {
            alerts.value.push(parsedError.message)
        }
    }
}

export { handleSendResetCode, alerts, email, successfulSend }