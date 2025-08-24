<template>
<div class="h-screen flex flex-col bg-white font-urbanist">
    <Navbar class="hidden sm:flex" />
    <BackBtn />

    <div class="flex flex-col w-full justify-center items-center my-auto">
    <h2 class="text-4xl font-medium text-center mb-8">Editar Mapa Del Parqueadero</h2>

    <div class="flex gap-2 mb-4 flex-wrap justify-center">
        <div class="flex items-center gap-1">
        <label class="font-bold text-darkblue" for="rows">Filas:</label>
        <input v-model.number="tempRows" type="number" min="1" max="15" class="border rounded p-1 w-16 text-darkblue" />
        </div>

        <div class="flex items-center gap-1">
        <label class="font-bold text-darkblue" for="cols">Columnas:</label>
        <input v-model.number="tempCols" type="number" min="1" max="15" class="border rounded p-1 w-16 text-darkblue" />
        </div>

        <div class="flex items-center gap-1">
        <label class="font-bold text-darkblue" for="nomenclature">Nomenclatura:</label>
        <select v-model="nomenclature" class="border rounded p-1">
            <option disabled value="">Seleccione</option>
            <option value="Numerica">Numérica</option>
            <option value="Alfanumerica">Alfanumérica</option>
        </select>
        </div>

        <button class="px-4 py-2 bg-gray-500 text-white border rounded hover:bg-white hover:text-gray-500 hover:border-gray-500" @click="applyGridSize">
        Generar Mapa
        </button>
    </div>

    <div class="overflow-y-auto max-h-[400px] border rounded mb-4">
        <div class="grid gap-1" :style="gridStyle">
        <div
            v-for="(cell, index) in grid"
            :key="index"
            class="w-16 h-16 flex items-center justify-center text-green-900 font-bold rounded-lg border cursor-pointer relative"
            :class="cellClass(cell)"
            @click="handleCellClick(cell)"
            @dblclick="editCell(cell)"
        >
            <input v-if="cell.editing" v-model="cell.espacio" type="text" class="absolute inset-0 bg-white/80 text-center border-none" @keyup.enter="finishEditing(cell)" @blur="finishEditing(cell)" @click.stop />
            <span v-else-if="cell.espacio">{{ cell.espacio }}</span>
        </div>
        </div>
    </div>

    <div class="mt-4 flex gap-2 flex-wrap justify-center">

        <button class="px-4 py-2 bg-yellow-500 text-white border rounded hover:bg-white hover:text-yellow-500 hover:border-yellow-500" @click="toggleEditMode">
        {{ isEditing ? "Seleccionar Espacios" : "Descartar Espacios" }}
        </button>

        <button class="px-4 py-2 bg-green-500 text-white border rounded hover:bg-white hover:text-green-500 hover:border-green-500" @click="applyChanges">
        Editar Mapa
        </button>
    </div>

    <div v-if="alertMessage" class="mt-4 p-3 rounded-lg" :class="alertType === 'error' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'">
        {{ alertMessage }}
    </div>
    </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useParkingStore } from '@/stores/parkingStore';
import { handleUpdateParkingMap }from '@/composables/admin/useUpdateParkingMap';
import { handleParkingInfo } from '@/composables/admin/useParkingInfo';
import { handleGetParkingMap, parkingMap } from '@/composables/admin/useGetParkingMap';
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';

const parkingStore = ref(null);
const selectedCells = ref([]);
const gridSize = ref({ rows: 5, cols: 5 });
const tempRows = ref(gridSize.value.rows);
const tempCols = ref(gridSize.value.cols);
const isEditing = ref(false);
const grid = ref([]);
const nomenclature = ref("");
const alertMessage = ref("");
const alertType = ref("");
const hasGeneratedGrid = ref(false);

let alertTimeout = null;

const gridStyle = computed(() => ({
gridTemplateColumns: `repeat(${gridSize.value.cols}, 4rem)`,
gridTemplateRows: `repeat(${gridSize.value.rows}, 4rem)`
}));

const showAlert = (message, type) => {
if (alertTimeout) clearTimeout(alertTimeout);
alertMessage.value = message;
alertType.value = type;
alertTimeout = setTimeout(() => {
    alertMessage.value = "";
    alertType.value = "";
    alertTimeout = null;
}, 4000);
};

const applyGridSize = () => {
if (!nomenclature.value) {
    showAlert("Selecciona una nomenclatura antes de generar los espacios.", "error");
    return;
}
gridSize.value = { rows: tempRows.value, cols: tempCols.value };
generateGrid();
hasGeneratedGrid.value = true;
showAlert("Mapa generado exitosamente.", "success");
};

const generateGrid = () => {
grid.value = Array.from({ length: gridSize.value.rows }, (_, row) =>
    Array.from({ length: gridSize.value.cols }, (_, col) => {
    const existingCell = selectedCells.value.find(c => c.fila === row && c.columna === col);
    return existingCell
        ? { ...existingCell, selected: true, editing: false }
        : { fila: row, columna: col, espacio: "", selected: false, editing: false };
    })
).flat();
};

const cellClass = (cell) => [
cell.selected ? "border-2 border-green-900 bg-green-400" : "border bg-gray-300"
];

const handleCellClick = (cell) => {
if (!hasGeneratedGrid.value) {
    showAlert("Debes seleccionar una nomenclatura y generar espacios primero.", "error");
    return;
}

if (isEditing.value) {
    cell.selected = false;
    cell.espacio = "";
    cell.editing = false;
    selectedCells.value = selectedCells.value.filter(c => c.fila !== cell.fila || c.columna !== cell.columna);
} else {
    if (!cell.selected) {
    cell.selected = true;
    cell.editing = true;
    } else {
    cell.editing = true;
    }
}
};

const editCell = (cell) => {
if (!hasGeneratedGrid.value) {
    showAlert("Debes generar los espacios antes de editarlos.", "error");
    return;
}
if (cell.selected) {
    cell.editing = true;
}
};

const validateEspacio = (espacio) => {
if (nomenclature.value === "Numerica" && isNaN(espacio)) return false;
if (nomenclature.value === "Alfanumerica" && !/^[a-zA-Z]/.test(espacio)) return false;
return true;
};

const finishEditing = (cell) => {
const espacioTrimmed = cell.espacio.trim();
if (!validateEspacio(espacioTrimmed)) {
    showAlert(`Nombre inválido para la nomenclatura ${nomenclature.value.toLowerCase()}.`, "error");
    cell.espacio = "";
    return;
}
cell.espacio = espacioTrimmed;
cell.editing = false;
if (!espacioTrimmed) {
    cell.selected = false;
    selectedCells.value = selectedCells.value.filter(c => c.fila !== cell.fila || c.columna !== cell.columna);
}
};

const saveSelection = () => {
const invalidCells = grid.value.filter(cell => cell.selected && cell.espacio && !validateEspacio(cell.espacio.trim()));
if (invalidCells.length > 0) {
    showAlert("Algunos espacios no cumplen con la nomenclatura seleccionada. Corrígelos antes de guardar.", "error");
    return;
}

const confirmed = grid.value
    .filter(cell => cell.selected && cell.espacio.trim())
    .map(cell => ({
    fila: cell.fila,
    columna: cell.columna,
    espacio: cell.espacio.trim(),
    estado: "Disponible"
    }));

selectedCells.value = confirmed;
// showAlert("Cambios guardados correctamente.", "success");
};

const toggleEditMode = () => {
isEditing.value = !isEditing.value;
};

const applyChanges = async () => {
saveSelection();
if (alertType.value === "error") return;

const parkingMapData = {
    mapaParqueadero: {
    mapaSize: {
        filas: gridSize.value.rows,
        columnas: gridSize.value.cols
    },
    nomenclatura: nomenclature.value,
    espacios: selectedCells.value.map(cell => ({
        fila: cell.fila,
        columna: cell.columna,
        espacio: cell.espacio,
        estado: cell.estado
    }))
    }
};

const success = await handleUpdateParkingMap(parkingMapData);
if (success === true) {
    showAlert("Mapa editado exitosamentee.", "success");
} else {
    showAlert("Parece que algo salió mal al editar el mapa.", "error");
}
};

// CARGA SOLO DESDE BACKEND
onMounted(async () => {
parkingStore.value = useParkingStore();
await handleParkingInfo();
await handleGetParkingMap();

if (parkingMap.value?.mapaSize) {
    gridSize.value = {
    rows: parkingMap.value.mapaSize.filas,
    cols: parkingMap.value.mapaSize.columnas
    };
    nomenclature.value = parkingMap.value.nomenclatura;
    tempRows.value = gridSize.value.rows;
    tempCols.value = gridSize.value.cols;

    selectedCells.value = parkingMap.value.espacios.map(space => ({
    fila: space.fila,
    columna: space.columna,
    espacio: space.espacio,
    estado: space.estado
    }));

    generateGrid();
    hasGeneratedGrid.value = true;
}
});
</script>


<style scoped>
input:focus {
outline: none;
}
</style>
