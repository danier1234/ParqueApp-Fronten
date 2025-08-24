import { ref } from 'vue';
import { useHttpClient } from '@/composables/useHttpsClient'; // Ajusta la ruta según tu proyecto
import { useReservationStore } from '@/stores/reservationStore';

const detailsPreReservation = ref({})
const alerts = ref([]);
const successfulReservation = ref(false);

const { post } = useHttpClient();

function toAMPMFormat(time24) {
    const [hour, minute] = time24.split(':')
    const h = parseInt(hour)
    const suffix = h >= 12 ? 'PM' : 'AM'
    const hour12 = ((h + 11) % 12 + 1)
return `${hour12}:${minute} ${suffix}`
}
const handleReservation = async (parkingId,slotId,confirm) => {
    const reservationStore = useReservationStore();
        // console.log(`details ${JSON.stringify(  reservationStore, null, 2)}`);

    alerts.value = []; // Limpiar errores previos
    
    const token = ref(localStorage.getItem('accessToken'));
    
    // console.log('token:', token.value);
    // console.log('ID Par:', parkingId.value);
    // console.log('ID Slot:', slotId.value);

    const data = {
        placa: reservationStore.plate,
        marca: reservationStore.brand,
        modelo: reservationStore.model,
        color: reservationStore.color,
        tipo_vehiculo: reservationStore.vehicleType,
        fecha_inicio: reservationStore.entryDate,
        fecha_fin: reservationStore.exitDate,
        hora_inicio: toAMPMFormat(reservationStore.entryTime),    
        hora_fin: toAMPMFormat(reservationStore.exitTime),
        confirmar: confirm
        };
        // console.log(`data ${JSON.stringify(data, null, 2)}`);
    try {
        const response = await post(`/reservas/crear_reserva/${parkingId.value}/${slotId.value}/`, data, {
                "Authorization": `Bearer ${token.value}`
            });
        
        // console.log(`Respone ${JSON.stringify(response, null, 2)}`);
        detailsPreReservation.value = response;
        // console.log(`details ${JSON.stringify(detailsPreReservation.value, null, 2)}`);
        
            if(confirm == true){
            setTimeout(()=>{
                successfulReservation.value = true;
                },2000);
                setTimeout(() => {
                    successfulReservation.value = false;
                },4000);
            }
    } catch (errorMessage) {
        try {
            const errorObj = JSON.parse(errorMessage); // Convertir a objeto JSON
            alerts.value = [];

            // ✅ Si el error es por email duplicado, eliminar otros datos para permitir un nuevo intento
            if (errorObj.message && errorObj.message.includes("Ya tienes una cuenta con este correo electrónico")) {
                alerts.value.push(errorObj.message);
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
                                console.log(detail)
                            }
                        });
                    } else if (typeof errorArray === 'string') {
                        alerts.value.push(errorArray);
                        console.log(errorArray)
                    }
                });
            }

        } catch {
            alerts.value.push(errorMessage); // Capturar el mensaje si no es JSON válido
        }
    }
};

export { handleReservation, alerts, successfulReservation, detailsPreReservation };
