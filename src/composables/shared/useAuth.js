import { ref, watch } from 'vue';
// import { useUserStore } from '@/stores/userStore';
import { useHttpClient } from '@/composables/useHttpsClient'; // Ajusta la ruta según tu proyecto

const userData = ref({
    email: '',
    password: ''
});

const alerts = ref([]);
const loading = ref(false);
const { post } = useHttpClient();

// Observa cambios en el email y limpia errores anteriores
watch(() => userData.value.email, () => {
    alerts.value = [];
});

// Función para iniciar sesión
const handleLogin = async (userStore) => {
    
    // const userStore = useUserStore(); // 🔹 Obtener el store

    alerts.value = []; // Limpiar errores previos
    loading.value = true;

    try {
        const response = await post('/login/', userData.value);

        // Guardar Datos en userStore
        userStore.setUserId(response.user_id);
        userStore.setUserName(response.nombre);

        // Guardar los tokens en localStorage
        localStorage.setItem('user_name', response.nombre);
        localStorage.setItem('user_id', response.user_id);
        localStorage.setItem('user_role', response.tipo_usuario);
        localStorage.setItem('refreshToken', response.refresh);
        localStorage.setItem('accessToken', response.access);
        // console.log(`Role Response: ${JSON.stringify(response.tipo_usuario)}`)
    } catch (errorMessage) {
        try {
            const errorObj = JSON.parse(errorMessage);
            alerts.value = [];
            // Restablecer los valores de email y password
            userData.value = {
                email: '',
                password: ''
            };
            // Extraer mensajes de error si la autenticación falla
            if (errorObj.errors) {
                Object.values(errorObj.errors).forEach(errorArray => {
                    if (Array.isArray(errorArray)) {
                        errorArray.forEach(detail => {
                            if (typeof detail === 'string') {
                                alerts.value.push(detail);
                            }
                        });
                    } else if (typeof errorArray === 'string') {
                        alerts.value.push(errorArray);
                    }
                });
            } else if (errorObj.error) {
                alerts.value.push(errorObj.error);
            }
        } catch {
            alerts.value.push(errorMessage);
        }
    } finally {
        loading.value = false;
    }
};

// Función para cerrar sesión
const handleLogout = (router) => {
    
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_role');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('accessToken');
    userData.value = {
        email: '',
        password: ''
    };
    router.push('/login');
};

// Función para comprobar autenticación
// const isAuthenticated = () => !!localStorage.getItem('accessToken');

const handleVerifyToken = async () => {
    const accessToken = localStorage.getItem('accessToken');
    try {
        await post('/verificar-token/', { token: accessToken });
        return true;  // Token válido
    } catch (error) {
        console.log(`Error en handleVerifyToken: ${error}`);
        return false; // Token inválido
    }
};

const handleRefreshToken = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    try {
        const response = await post('/renovar-token/', { refresh: refreshToken });

        localStorage.setItem('accessToken', response.access);
        localStorage.setItem('refreshToken', response.refresh);
        console.log(`Token renovado: ${JSON.stringify(response)}`);

        return true;
    } catch (error) {
        console.log(`Error en handleRefreshToken: ${error}`);
        return false;
    }
};

const isAuthenticated = async () => {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
        return false;
    }

    const isTokenValid = await handleVerifyToken();

    if (isTokenValid) {
        return true;
    }

    const isRefreshSuccessful = await handleRefreshToken();

    return isRefreshSuccessful;
};


export { userData, handleLogin, handleLogout, isAuthenticated, alerts, loading };
