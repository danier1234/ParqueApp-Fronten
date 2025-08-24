import { ref } from "vue";
import { useParkingStore } from '@/stores/parkingStore';
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const { get } = useHttpClient();

    const parkingMap = ref({});

    // Función para obtener los datos del usuario
    const handleGetParkingMap = async () => {
        
        const parkingStore = useParkingStore(); 

        const parkingId = ref(parkingStore.parkingId);
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` user_id: ${ adminId.value}`);
        // console.log(` token: ${ token.value}`);

        if (!parkingId.value) return;
        
        try {
            const response = await get(`/parqueaderos/obtener-mapa/${parkingId.value}/`, {
                "Authorization": `Bearer ${token.value}`
            });
            parkingMap.value = response;
            // console.log(`response ${JSON.stringify(response, null, 2)}`);

        } catch (error) {
            console.error("Error al obtener los datos del parqueadero:", error);
        }
    };

    export { handleGetParkingMap, parkingMap };
