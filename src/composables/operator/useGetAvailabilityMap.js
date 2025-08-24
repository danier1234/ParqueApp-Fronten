import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const { get } = useHttpClient();
    const parkingMap = ref({});

    
    // Función para obtener los datos del usuario
    const handleGetAvailabilityMap = async () => {
        const token = ref(localStorage.getItem('accessToken'));

    // console.log('ID del parqueadero:', parkingId.value);
    // console.log('selectedDate:', selectedDate.value);
    // console.log('selectedTime:', selectedTime.value);

        if (!token.value) return;
        
        try {
            const response = await get('/reservas/mapa-disponibilidad-operario/', {
                "Authorization": `Bearer ${token.value}`
            });
            parkingMap.value = response;
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
        } catch (error) {
            console.error("Error en handleGetAvailabilityMap:", error);
        }
    };

    export { handleGetAvailabilityMap, parkingMap };
