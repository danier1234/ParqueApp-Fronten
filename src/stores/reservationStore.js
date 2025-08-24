import { defineStore } from 'pinia';

export const useReservationStore = defineStore('reservation', {
    state: () => ({
        entryTime: null,
        entryDate: null,
        exitTime: null,
        exitDate: null,
        vehicleType: null,
        brand: null,
        model: null,
        color: null,
        plate: null,
        slot: null,
    })
});