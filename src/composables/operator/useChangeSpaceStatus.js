import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient";

const { post } = useHttpClient();

const successfulChage = ref(false);

const handleChangeSpaceStatus = async (slotgId, status ) => {
    const token = ref(localStorage.getItem('accessToken')); // Obtiene el Token del admin
    // console.log("Token:", token.value);
    if (!token.value) return;

    const data = {... status};
    console.log(`Data ${JSON.stringify(data)}`);


    try{
        const response = await post(`/parqueaderos/cambiar-estado-espacio-operario/${slotgId}/`, { ...data }, {
                "Authorization": `Bearer ${token.value}`
            });
        // console.log(`Response handleChangeSpaceStatus: ${JSON.stringify(response)}`);
        successfulChage.value = true;
        setTimeout(()=>{
            successfulChage.value = false;
        },3000);
    } catch (error){
        console.log(`Error en handleChangeSpaceStatus: ${error}`);
    }
};

export { handleChangeSpaceStatus, successfulChage };