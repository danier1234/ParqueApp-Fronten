import { ref } from 'vue';
import { useHttpClient } from '@/composables/useHttpsClient';
import { useUserStore } from '@/stores/userStore';

const { post } = useHttpClient();
const alerts = ref([]);
const verifiedCode = ref(false);


const handleVerifyResetCode = async (enteredCode) => {
    alerts.value = []; // Limpiar errores previos
    
    const userStore = useUserStore(); // 🔹 Importar el store de usuario
    
    const data = { code: enteredCode };
    
    try {
        const response = await post('/verify-reset-code/', data);

        if (response?.user_id) {
            userStore.setUserId(response.user_id); // 🔹 Almacenar el user_id en el store
            // console.log(`User ID guardado: ${userStore.user_id}`);
        }

        if (alerts.value.length === 0) {
            verifiedCode.value = true;
        }
    } catch (errorMessage) {
        let parsedError;

        try {
            parsedError = JSON.parse(errorMessage);
        } catch {
            parsedError = { message: errorMessage };
        }

        if (parsedError.errors) {
            Object.values(parsedError.errors).forEach(errorArray => {
                if (Array.isArray(errorArray)) {
                    errorArray.forEach(detail => {
                        alerts.value.push(typeof detail === 'string' ? detail : detail.string);
                    });
                } else if (typeof errorArray === 'string') {
                    alerts.value.push(errorArray);
                }
            });
        } else {
            alerts.value.push(parsedError.message);
        }
    }
};

// 🔹 Exportar sin necesidad de userId, ya que ahora está en Pinia
export { handleVerifyResetCode, alerts, verifiedCode };
