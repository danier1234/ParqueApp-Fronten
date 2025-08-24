import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const { put } = useHttpClient();
    const alerts = ref([]);
    const updateSuccess = ref(false);

    const handleUpdateUserInfo = async (userData) => {
        
        const userId = ref(localStorage.getItem('user_id'));
        const token = ref(localStorage.getItem('accessToken'));

        const data = {
                nombre: userData.value.name,
                apellido: userData.value.lastName,
                email: userData.value.email,
                telefono: userData.value.phoneNumber,
            };
            // console.log(`Data en UpdateClientInfo: ${data}`);

        try {
                await put(`/user/update/${userId.value}/`, data, {
                "Authorization": `Bearer ${token.value}`
            });

            updateSuccess.value = true;
            setTimeout(() => {
                updateSuccess.value = false;
            },4000);
            // console.log('Actualización exitosa');   
            } catch (errorMessage) {
                updateSuccess.value = false;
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

export { handleUpdateUserInfo, updateSuccess };