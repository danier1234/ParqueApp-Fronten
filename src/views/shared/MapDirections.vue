<template>
  <div class="min-h-screen bg-white font-urbanist flex flex-col justify-center items-center relative">
    
    <!-- Navbar y botón de retroceso -->
    <Navbar class="hidden sm:flex" />
    <BackBtn/>
      <div class="flex flex-col w-full items-center my-auto">
          <!-- <div id="map" class="h-3/4 w-2/3"></div> -->
          <div id="map"></div>
      </div>
    </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import BackBtn from '@/components/BackBtn.vue';
import { onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine'

let map = null
let watchId = null

const route = useRoute()

/*  Ejemplo de Ruta desde mi ubicación hacia http://localhost:5173/Map-Directions?lat=4.6097&lng=-74.0817&name=Bogot%C3%A1*/
/*  Ejemplo de Ruta desde mi ubicación hacia http://localhost:5173/Map-Directions?lat=3.8909513&lng=-77.0812413,17&name=Buenventura*/
onMounted(() => {
  const destination = [parseFloat(route.query.lat), parseFloat(route.query.lng)]
  const destinationName = route.query.name || 'Destino'

  map = L.map('map').setView([0, 0], 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map)

  if (navigator.geolocation) {
    watchId = navigator.geolocation.watchPosition(
      (position) => {
        const lat = position.coords.latitude
        const lon = position.coords.longitude
        const userLocation = [lat, lon]

        map.setView(userLocation, 15)

        L.Routing.control({
          waypoints: [
            L.latLng(userLocation[0], userLocation[1]),
            L.latLng(destination[0], destination[1])
          ],
          routeWhileDragging: false,
          createMarker: function(i, waypoint, n) {
            if (i === 0) {
              return L.marker(waypoint.latLng).bindPopup('Tu ubicación actual')
            } else {
              return L.marker(waypoint.latLng).bindPopup(destinationName)
            }
          }
        }).addTo(map)
      },
      (error) => {
        console.error('Error obteniendo la ubicación:', error)
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10000
      }
    )
  } else {
    alert('Tu navegador no soporta geolocalización')
  }
})

onUnmounted(() => {
  if (watchId) {
    navigator.geolocation.clearWatch(watchId)
  }
})
</script>

<style scoped>
#map {
  height: 85vh;
  width: 88vw;
}
</style>
