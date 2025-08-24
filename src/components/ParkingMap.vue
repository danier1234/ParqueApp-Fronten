<template>
    <div class="p-5">
        <div
        class="grid"
        :style="{
            gridTemplateColumns: `repeat(${columns}, 60px)`,
            gridTemplateRows: `repeat(${rows}, 60px)`,
            gap: '0.5rem'
        }"
        >
        <div
            v-for="(parkingSpace, index) in parkingSpaces"
            :key="index"
            :class="[
            'w-[60px] h-[60px] font-bold text-center rounded-md border flex items-center justify-center',
            parkingSpace.estado === 'ocupado'
                ? 'text-red-900 border-red-900 bg-red-400 cursor-not-allowed'
                : parkingSpace.estado === 'deshabilitado'
                ? 'text-gray-500 border-gray-500 bg-gray-300 cursor-not-allowed'
                : parkingSpace.clicked
                ? 'text-blue-900 border-blue-900 bg-blue-400 hover:bg-blue-300 hover:border-blue-700 cursor-pointer'
                : 'text-green-900 border-green-900 bg-green-400 hover:bg-green-300 hover:border-green-700 cursor-pointer'
            ]"
            :style="{
            gridColumnStart: parkingSpace.columna + 1,
            gridRowStart: parkingSpace.fila + 1
            }"
            @click="handleClick(parkingSpace)"
        >
            {{ parkingSpace.espacio }}
        </div>
        </div>
    </div>
</template>

<!-- Ejemplo Trabajando Con LocalStorage De Lo Diseñado Al Crear El Mapa-->
<!-- <script setup>
    import { ref, onMounted } from 'vue';

    const rows = ref(0);
    const columns = ref(0);
    const parkingSpaces = ref([]);

    // Cargar datos (puede venir de API más adelante)
    onMounted(() => {
    const gridSizeData = localStorage.getItem('gridSize');
    const parkingSpacesData = localStorage.getItem('selectedCells');

    if (gridSizeData) {
        const { rows: loadedRows, cols: loadedColumns } = JSON.parse(gridSizeData);
        rows.value = loadedRows;
        columns.value = loadedColumns;
    }

    if (parkingSpacesData) {
        parkingSpaces.value = JSON.parse(parkingSpacesData).map(space => ({
        ...space,
        clicked: false // Inyectamos "clicked" en frontend
        }));
    }
    });

    function handleClick(parkingSpace) {
    if (parkingSpace.estado !== 'disponible') return; // Solo disponibles

    // Desactivar todos los espacios
    parkingSpaces.value.forEach(space => {
        space.clicked = false;
    });

    // Activar seleccionado
    parkingSpace.clicked = true;

    // Extrae solo los datos que el backend espera (sin 'clicked')
    const dataToSend = {
        fila: parkingSpace.fila,
        columna: parkingSpace.columna,
        espacio: parkingSpace.espacio,
        estado: 'ocupado' // o lo que desees registrar
    };

    console.log('Seleccionado:', dataToSend);

    // Enviar al backend (ejemplo con fetch)
    /*
    fetch('https://tu-backend.com/api/reservar/', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
    })
        .then(response => response.json())
        .then(data => console.log('Respuesta del backend:', data))
        .catch(error => console.error('Error al reservar:', error));
    */
    }
</script> -->

<!-- Ejemplo Inyectado -->
<script setup>
import { ref, onMounted } from 'vue';

const rows = ref(5);
const columns = ref(6);
const parkingSpaces = ref([]);

// Simulación de datos que vienen del backend (sin clicked)
const backendData = [
    { fila: 0, columna: 0, espacio: "A1", estado: "disponible" },
    { fila: 0, columna: 2, espacio: "A6", estado: "ocupado" },
    { fila: 1, columna: 0, espacio: "A2", estado: "disponible" },
    { fila: 2, columna: 0, espacio: "A3", estado: "ocupado" },
    { fila: 2, columna: 2, espacio: "A10", estado: "disponible" },
    { fila: 2, columna: 4, espacio: "A20", estado: "ocupado" },
    { fila: 3, columna: 4, espacio: "A8", estado: "disponible" },
    { fila: 4, columna: 2, espacio: "A9", estado: "deshabilitado" }
];

onMounted(() => {
  // Inyectar clicked en cada espacio
  parkingSpaces.value = backendData.map(space => ({
    ...space,
    clicked: false // necesario para gestionar selección desde frontend
  }));
});

function handleClick(space) {
  if (space.estado !== 'disponible') return; // Evita selección si no está disponible

  parkingSpaces.value.forEach(s => (s.clicked = false));
  space.clicked = true;

  console.log('Espacio seleccionado:', JSON.stringify(space));
}
</script>
