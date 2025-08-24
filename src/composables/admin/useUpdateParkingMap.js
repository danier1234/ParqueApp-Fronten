import { ref } from "vue";
import { useParkingStore } from '@/stores/parkingStore';
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const { put } = useHttpClient();

    // Función para obtener los datos del usuario
    const handleUpdateParkingMap = async (parkingMapData) => {
        
        const parkingStore = useParkingStore(); 

        const parkingId = ref(parkingStore.parkingId);
        const token = ref(localStorage.getItem('accessToken'));
        
        if (!parkingId.value) return;

        const data = {... parkingMapData};
        // console.log(`Data ${JSON.stringify(data)}`);
        
        try {
            const response = await put(`/parqueaderos/modificar-mapa/${parkingId.value}/`, { ...data }, {
                "Authorization": `Bearer ${token.value}`
            });
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
            return true;
        } catch (error) {
            console.error("Error en handleUpdateParkingMap:", error);
            return false;
        }
    };

    export { handleUpdateParkingMap };
