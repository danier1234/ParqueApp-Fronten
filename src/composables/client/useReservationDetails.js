import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

const { get } = useHttpClient();
const reservationDetails = ref({})

    // Función para obtener los datos del usuario
    const handleReservationDetails = async (reservationId) => {
        
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` token: ${ token.value}`);
        // console.log(` id: ${ reservationId.value}`);

        if (!reservationId.value) return;
        
        try {
            const response = await get(`/reservas/detalle_reserva/${reservationId.value}/`, {
                "Authorization": `Bearer ${token.value}`
            });
            reservationDetails.value = response;
            // console.log(`response ${JSON.stringify(reservationDetails.value, null, 2)}`);

        } catch (error) {
            console.error("Error en handleReservationDetails:", error);
        }
    };


    export { handleReservationDetails, reservationDetails };
