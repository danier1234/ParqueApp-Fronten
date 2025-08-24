import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

const { get } = useHttpClient();

    // Función para obtener los datos del usuario
    const handleQRValidation = async (QRLink, router) => {
        
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` token: ${ token.value}`);
        if (!token.value) return;
        
        try {
            const response = await get(`${QRLink}`, {
                "Authorization": `Bearer ${token.value}`
            });
            // console.log(`response ${JSON.stringify(response, null, 2)}`);
            router.push(`${response.redirigir_a}`);
            
        } catch (error) {
            console.error("Error en handleQRValidation:", error);
        }
    };


    export { handleQRValidation };
