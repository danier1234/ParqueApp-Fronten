import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient";

const { post } = useHttpClient();


const handleCreateParkingMap = async (parkingMap, parkingStore) => {

    const parkingId = await parkingStore.value.parkingId;
    console.log(`parkingid ${parkingId}`);
    
    const token = ref(localStorage.getItem('accessToken')); // Obtiene el Token del admin
    // console.log("Token:", token.value);
    if (!token.value) return;

    const data = {... parkingMap};
    console.log(`Data ${JSON.stringify(data)}`);


    try{
        const response = await post(`/parqueaderos/crear-mapa/${parkingId}/`, { ...data }, {
                "Authorization": `Bearer ${token.value}`
            });
        // console.log(`Response handleCreateParkingMap: ${JSON.stringify(response)}`);
            return true;
    } catch (error){
        console.log(`Error en handleCreateParkingMap: ${error}`);
        return false;
    }
};

export { handleCreateParkingMap };