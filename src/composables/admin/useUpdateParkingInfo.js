import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient";


const { put } = useHttpClient();  // ✅ ahora usamos put

const alerts = ref([]);
const successfulUpdate = ref(false);


const handleUpdateParkingInfo = async (parkingId, modifiedData) => {
    const token = ref(localStorage.getItem('accessToken')); 
    if (!token.value) return;

    alerts.value = [];

    const data = new FormData();

    // Mapeo de campos backend <-> frontend
    if (modifiedData.name !== undefined) data.append("nombre", modifiedData.name);
    if (modifiedData.address !== undefined) data.append("direccion", modifiedData.address);
    if (modifiedData.city !== undefined) data.append("ciudad", modifiedData.city);
    if (modifiedData.latitude !== undefined) data.append("latitud", modifiedData.latitude);
    if (modifiedData.longitude !== undefined) data.append("longitud", modifiedData.longitude);
    if (modifiedData.hourlyRate !== undefined) data.append("precio_hora", modifiedData.hourlyRate);
    if (modifiedData.owner !== undefined) data.append("nombre_propietario", modifiedData.owner);
    if (modifiedData.description !== undefined) data.append("descripcion", modifiedData.description);

    if (modifiedData.image) {
        data.append("imagenes", modifiedData.image);
    }

    try {
        const response = await put(`/parqueaderos/modificar/${parkingId}/`, data, {
            "Authorization": `Bearer ${token.value}`
        });

        // console.log(`Update Response: ${JSON.stringify(response)}`);
        successfulUpdate.value = true;
        setTimeout(() => {
            successfulUpdate.value = false;
        }, 3000);
    } catch (errorMessage) {
        try {
            const errorObj = JSON.parse(errorMessage);
            alerts.value = [];

            if (errorObj.message) {
                alerts.value.push(errorObj.message);
                return;
            }

            if (errorObj.errors) {
                Object.values(errorObj.errors).forEach(errorArray => {
                    if (Array.isArray(errorArray)) {
                        errorArray.forEach(detail => {
                            if (detail.string) {
                                alerts.value.push(detail.string);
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
            alerts.value.push(errorMessage);
        }
    }
};

export { handleUpdateParkingInfo, successfulUpdate, alerts };
