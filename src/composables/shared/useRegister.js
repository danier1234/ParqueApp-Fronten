import { ref, watch } from 'vue';
import { useHttpClient } from '@/composables/useHttpsClient'; // Ajusta la ruta según tu proyecto

const userData = ref({ 
    email: '',
    password: '',
    name: '',
    lastName: '', 
    phoneNumber: '',
    confPassword: ''
});

const alerts = ref([]);
const successfulRegister = ref(false);
const { post } = useHttpClient();

// 👀 Observa cambios en el email y limpia errores anteriores
watch(() => userData.value.email, () => {
    alerts.value = []; // Limpiar errores cuando cambia el email
    successfulRegister.value = false; // Asegurar que el registro se reanude correctamente
});

// ✅ Función para resetear datos si el usuario ya existe
const resetUserData = () => {
    userData.value.password = '';
    userData.value.name = '';
    userData.value.lastName = '';
    userData.value.phoneNumber = '';
    userData.value.confPassword = '';
};

const handlePasswordValidations = () => {

    const password = userData.value.password;

    // Definir reglas de validación
    const validations = [
        { condition: password !== userData.value.confPassword, message: "Las contraseñas deben coincidir. Revisa e intenta de nuevo." },
        { condition: password.length < 8, message: "La contraseña debe tener al menos 8 caracteres." },
        { condition: !/[A-Z]/.test(password), message: "La contraseña debe incluir al menos una letra mayúscula." },
        { condition: !/[0-9]/.test(password), message: "La contraseña debe incluir al menos un número." },
        { condition: !/[!@#\$%\^&\*\.]/.test(password), message: "La contraseña debe incluir al menos un carácter especial (@, #, !, etc.)." }
    ];

    // Agregar errores al array si la condición se cumple
    alerts.value = validations.filter(v => v.condition).map(v => v.message);

    return alerts.value.length > 0
}

const handleRegister = async (router, route) => {
    alerts.value = []; // Limpiar errores previos

    let tipoUsuario = 'Cliente';

    if (route.path.includes('admin-register')) {
    tipoUsuario = 'Admin';
    } else if (route.path.includes('operator-register')) {
    tipoUsuario = 'Operario';
    }

    const data = {
        nombre: userData.value.name,
        apellido: userData.value.lastName,
        email: userData.value.email,
        telefono: userData.value.phoneNumber,
        tipo_usuario: tipoUsuario,
        password: userData.value.password
    };

    try {
        await post('/register/', data);
        successfulRegister.value = true;
        setTimeout(()=>{
        successfulRegister.value = false;
        },3000)
    } catch (errorMessage) {
        try {
            const errorObj = JSON.parse(errorMessage); // Convertir a objeto JSON
            alerts.value = [];

            // ✅ Si el error es por email duplicado, eliminar otros datos para permitir un nuevo intento
            if (errorObj.message && errorObj.message.includes("Ya tienes una cuenta con este correo electrónico")) {
                alerts.value.push(errorObj.message);
                resetUserData(); // ❌ Mantener solo el email y eliminar el resto
                return;
            }

            // ✅ Recorrer todas las claves dentro de `errors`, asegurando que se extraigan correctamente
            if (errorObj.errors) {
                Object.values(errorObj.errors).forEach(errorArray => {
                    if (Array.isArray(errorArray)) {
                        errorArray.forEach(detail => {
                            if (detail.string) {
                                alerts.value.push(detail.string); // Extraer mensaje
                            } else if (typeof detail === 'string') {
                                alerts.value.push(detail);
                            }
                        });
                    } else if (typeof errorArray === 'string') {
                        alerts.value.push(errorArray);
                    }
                });
            }

        } catch {
            alerts.value.push(errorMessage); // Capturar el mensaje si no es JSON válido
        }
    }
};

export { userData, handleRegister, alerts, successfulRegister, handlePasswordValidations };
