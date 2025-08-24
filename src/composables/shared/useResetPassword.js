import { ref } from 'vue';
import { useHttpClient } from '@/composables/useHttpsClient';
import { useUserStore } from '@/stores/userStore';

const { post } = useHttpClient();

const alerts = ref([]);
const passwordReset = ref(false);
const newPassword = ref('');
const confirmPassword = ref('');

const handleResetPassword = async () => {
    alerts.value = []; // Limpiar errores previos
    
    const userStore = useUserStore(); // 🔹 Obtener el store
    
    const userIdCopy = userStore.user_id; // 🔹 Obtener el user_id del store
    // console.log(`mire user ${userIdCopy}`);

    const data = {
        user_id: userIdCopy, 
        password: newPassword.value,
        password_confirm: confirmPassword.value
    };

    try {
        await post('/reset-password/', data); // 🔹 Enviar solicitud

        if (alerts.value.length === 0) {
            passwordReset.value = true;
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

// 🔹 Exportar sin necesidad de `userId`, ya que ahora está en Pinia
export { handleResetPassword, alerts, newPassword, confirmPassword, passwordReset };
