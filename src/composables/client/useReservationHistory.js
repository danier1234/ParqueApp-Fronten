import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

const { get } = useHttpClient();


const reservationHistory = ref([]);

const mapReservation = (item) => {
return {
    reservationId: item.id_reserva,
    parkingName: item.nombre_parqueadero,
    parkingAddress: item.direccion,
    image: item.imagen?.[0] || null, // Si tiene imagen la toma, si no, null
    reservationDate: item.fecha_reserva,
    status: item.estado
};
};

    // Función para obtener los datos del usuario
    const handleReservationHistory = async () => {
        
        const userId = ref(localStorage.getItem('user_id'));
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` token: ${ token.value}`);

        if (!userId.value) return;
        
        try {
            const response = await get(`/reservas/reservas-cliente/${userId.value}/`, {
                "Authorization": `Bearer ${token.value}`
            });
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
            if (Array.isArray(response)) {
                reservationHistory.value = response.map(mapReservation);}
        } catch (error) {
            console.error("Error en handleReservationHistory:", error);
        }
    };


    export { handleReservationHistory, reservationHistory };
