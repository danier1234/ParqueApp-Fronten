import { defineStore } from 'pinia';

export const useParkingStore = defineStore('parking', {
    state: () => ({
        parkingId: null,
        name: null,
        address: null,
        longitude: null,
        latitude: null,
        city: null,
        hourlyRate: null,
        owner: null,
        image: null,
        description: null
    }),
    actions: {
        setParkingId(data) {
            this.parkingId = data;
        },
        setName(data) {
            this.name = data;
        },
        setAddress(data) {
            this.address = data;
        },
        setLongitude(data) {
            this.longitude = data;
        },
        setLatitude(data) {
            this.latitude = data;
        },
        setCity(data) {
            this.city = data;
        },
        setHourlyRate(data) {
            this.hourlyRate = data;
        },
        setOwner(data) {
            this.owner = data;
        },
        setImage(data) {
            this.image = data;
        },
        setDescription(data) {
            this.description = data;
        }
    }
});
