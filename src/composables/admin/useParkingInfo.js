import { ref } from "vue";
import { useParkingStore } from '@/stores/parkingStore';
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const httpClient = useHttpClient();
    const hasParqueadero = ref(null);
    const hasMap = ref(null);

    // Función para obtener los datos del usuario
    const handleParkingInfo = async () => {
        
        const parkingStore = useParkingStore(); 

        const adminId = ref(localStorage.getItem('user_id'));
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` user_id: ${ adminId.value}`);
        // console.log(` token: ${ token.value}`);

        if (!adminId.value) return;
        
        try {
            const response = await httpClient.get(`/parqueaderos/detalles-parqueadero/?id_admin=${adminId.value}`, {
                "Authorization": `Bearer ${token.value}`
            });
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
            hasParqueadero.value = response.tiene_parqueadero;
            hasMap.value = response.tiene_mapa;
            // Enviar datos del parqueadero a parkingStore 
            if (!hasParqueadero.value) {
                // console.log("El administrador no tiene parqueadero registrado.");
                return;
            }
            
            const data = response.data;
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

    const handleHasParqueadero = async (router) =>{
        if (!hasParqueadero.value) {
            router.push('/parking-register');
                return;
            }else{
                router.push('/admin-home');
            }
    };

    export { handleParkingInfo, handleHasParqueadero, hasMap };
