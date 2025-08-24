import { ref } from "vue";
import { useUserStore } from '@/stores/userStore';
import { useHttpClient } from "@/composables/useHttpsClient"; // Asegúrate de que la ruta sea correcta

    const httpClient = useHttpClient();

    const userData = ref({ 
        name: '',
        lastName: '', 
        email: '',
        phoneNumber: ''
    });
    
    // Computed para obtener el token y el ID del usuario
    
    // Función para obtener los datos del usuario
    const handleUserInfo = async () => {
        
        const userStore = useUserStore(); 

        const userId = ref(localStorage.getItem('user_id'));
        const token = ref(localStorage.getItem('accessToken'));

        // console.log(` user_id: ${ userId.value}`);
        // console.log(` token: ${ token.value}`);

        if (!userId.value) return;
        
        try {
            const data = await httpClient.get(`/user/info/${userId.value}/`, {
                "Authorization": `Bearer ${token.value}`
            });


            // Asignar los datos obtenidos
            userData.value.name = data.nombre;
            userData.value.lastName = data.apellido;
            userData.value.email = data.email;
            userData.value.phoneNumber = data.telefono;
            // console.log("Datos del usuario obtenidos:", data);

            // Enviar datos del usuario a userStore para usarlos en UpdateClientInfo
            
            userStore.setUserName(data.nombre);
            userStore.setUserLastName(data.apellido);
            userStore.setUserEmail(data.email);
            userStore.setUserPhoneNumber(data.telefono);
            // console.log("Métodos disponibles en userStore:", Object.keys(userStore));

        } catch (error) {
            console.error("Error al obtener los datos del usuario:", error);
        }
    };

    export { handleUserInfo, userData };

