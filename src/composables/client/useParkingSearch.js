import { ref } from "vue";
import { useHttpClient } from "@/composables/useHttpsClient";

const { post } = useHttpClient();

const parkings = ref([]);

// Función para formatear cada item
const mapParking = (item) => {
return {
    id: item.id_parqueadero,
    name: item.nombre,
    address: item.direccion,
    city: item.ciudad,
    price: `$${Number(item.precio_hora).toLocaleString()}`,
    distance: `${Math.round(item.distancia_km)} km`,
    image: item.imagenes?.[0] || null // Si tiene imagen la toma, si no, null
};
};

const handleParkingSearch = async (searchData) => {
const token = localStorage.getItem('accessToken');
if (!token) return;

if (!searchData || Object.keys(searchData).length === 0) {
    // console.log("Debes proporcionar datos de búsqueda.");
    return false;
}

try {
    const response = await post(`/parqueaderos/cercanos/`, searchData, {
    "Authorization": `Bearer ${token}`
    });

    // console.log(`Response handleParkingSearch: ${JSON.stringify(response)}`);

    if (Array.isArray(response)) {
    parkings.value = response.map(mapParking);
    // console.log("Parqueaderos mapeados:", parkings.value);
    return true;
    } else {
    // console.log("Respuesta inesperada:", response);
    return false;
    }
} catch (error) {
    console.log(`Error en handleParkingSearch: ${error}`);
    return false;
}
};

export { handleParkingSearch, parkings };
