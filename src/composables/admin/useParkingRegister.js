import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient";

const { post } = useHttpClient();
// import { toRaw } from 'vue';

const imageUrl = ref(null);
const alerts = ref([]);
const successfulRegister = ref(false);

const parkingData = ref({
    name: "",         
    address: "",     
    longitude: "",   
    latitude: "",    
    city: "",       
    hourlyRate: "",  
    owner: "",       
    image: null,     
    description: ""  
});

const resetParkingData = () => {
    parkingData.value.name = '';
    parkingData.value.address = '';
    parkingData.value.longitude = '';
    parkingData.value.latitude = '';
    parkingData.value.city = '';
    parkingData.value.hourlyRate = '';
    parkingData.value.owner = '';
    parkingData.value.image = null;
    parkingData.value.description = '';
};

const handleFileUpload = (event) => {
    const file = event.target.files[0]; 
    parkingData.value.image = file;
    
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
        imageUrl.value = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

const handleParkingRegister = async () => {
    
    const token = ref(localStorage.getItem('accessToken')); // Obtiene el Token del admin
    // console.log("Token:", token.value);
    if (!token.value) return;

    alerts.value = []; // Limpiar errores previos

    const data = new FormData();
    data.append("nombre", parkingData.value.name);
    data.append("direccion", parkingData.value.address);
    data.append("ciudad", parkingData.value.city);
    data.append("latitud", parkingData.value.latitude);
    data.append("longitud", parkingData.value.longitude);
    data.append("precio_hora", parkingData.value.hourlyRate);
    data.append("nombre_propietario", parkingData.value.owner);
    data.append("descripcion", parkingData.value.description);
    data.append("imagenes", parkingData.value.image); // Adjuntar archivo
    
    // const dataForDebug = { ...toRaw(parkingData.value) };
    // delete dataForDebug.image; // o: dataForDebug.image = '[File omitted]';
    // console.log("ParkingData:", dataForDebug);

    // console.log("Payload (FormData):");
    // for (let [key, value] of data.entries()) {
    //     console.log(`${key}:`, value);
    // }

    try{
        const response = await post('/parqueaderos/registrar-parqueadero/', data, {
                "Authorization": `Bearer ${token.value}`
            });
        // console.log(`Response ${JSON.stringify(response)}`);
        successfulRegister.value = true;
        setTimeout(() => {
            successfulRegister.value = false;
        },3000);
    } catch (errorMessage){
        try {
            const errorObj = JSON.parse(errorMessage); // Convertir a objeto JSON
            alerts.value = [];

            if (errorObj.message) {
                alerts.value.push(errorObj.message);
                resetParkingData();
                return;
            }

            // Recorrer todas las claves dentro de `errors`, asegurando que se extraigan correctamente
            if (errorObj.errors) {
                Object.values(errorObj.errors).forEach(errorArray => {
                    if (Array.isArray(errorArray)) {
                        errorArray.forEach(detail => {
                            if (detail.string) {
                                alerts.value.push(detail.string); // Extraer mensaje
                            } else if (typeof detail === 'string') {
                                alerts.value.push(detail);
                            }
                        });
                    } else if (typeof errorArray === 'string') {
                        alerts.value.push(errorArray);
                    }
                });
            }

        } catch {
            alerts.value.push(errorMessage); // Capturar el mensaje si no es JSON válido
        }
    }
};


export { handleParkingRegister, handleFileUpload, parkingData, alerts, successfulRegister, imageUrl };