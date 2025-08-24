import { ref } from "vue";
import { useParkingStore } from '@/stores/parkingStore';
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

const { get } = useHttpClient();

    // Función para obtener los datos del usuario
    const handleParkingInfo = async (parkingId) => {
        
        const parkingStore = useParkingStore(); 
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` token: ${ token.value}`);
        // console.log(` id: ${ parkingId.value}`);

        if (!parkingId.value) return;
        
        try {
            const response = await get(`/parqueaderos/detalles-parqueadero/?id_parqueadero=${parkingId.value}`, {
                "Authorization": `Bearer ${token.value}`
            });
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
            // Enviar datos del parqueadero a parkingStore 
            const data = response;
            parkingStore.setParkingId(data.id_parqueadero);
            parkingStore.setName(data.nombre);
            parkingStore.setAddress(data.direccion);
            parkingStore.setLongitude(data.longitud);
            parkingStore.setLatitude(data.latitud);
            parkingStore.setCity(data.ciudad);
            parkingStore.setHourlyRate(data.precio_hora);
            parkingStore.setOwner(data.nombre_propietario);
            parkingStore.setImage(data.imagenes);
            parkingStore.setDescription(data.descripcion);
            // console.log(`Parking Store${JSON.stringify(parkingStore)}`);


        } catch (error) {
            console.error("Error al obtener los datos del parqueadero:", error);
        }
    };


    export { handleParkingInfo };
