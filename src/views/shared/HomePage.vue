<template>
<div class="flex flex-col min-h-screen font-urbanist">
    
    <Navbar/>

    <main class="flex flex-wrap justify-center p-8 gap-5 flex-grow lg:flex-nowrap xl:flex-nowrap 2xl:flex-nowrap">
    <div class="flex flex-col items-center justify-center gap-5">

        <div class="flex justify-between bg-darkblue rounded-2xl text-white w-96 sm:w-full h-40 sm:h-48 md:h-auto lg:h-48 xl:h-auto">
            <div class="flex flex-col justify-center items-center w-64 sm:w-80 md:w-2/3 lg:w-5/6 xl:w-2/3 gap-4 md:gap-6">
                <h2 class="text-2xl sm:text-4xl md:text-5xl lg:text-3xl xl:text-5xl w-48 sm:w-64 md:w-3/4 font-extrabold">Bienvenido</h2>
                <p class="text-sm sm:text-xl md:text-2xl lg:text-base xl:text-2xl w-48 md:w-3/4 sm:w-64 font-light">
                ParqueApp es la solución ideal para quienes buscan un estacionamiento de manera rápida, segura y eficiente.
                </p> 
            </div>
            <img src="../../assets/icons/Fondo.jpg" alt="Fondo" class="h-auto w-32 sm:h-48 md:h-64 lg:h-48 xl:h-64 sm:w-64 lg:w-48 xl:w-64 object-cover object-center rounded-r-2xl" />
        </div>

        <div class="flex flex-col justify-center items-center bg-darkblue rounded-2xl text-white w-96 sm:w-full p-6 gap-5">
        <h2 class="self-start sm:ml-3 md:ml-10 text-2xl md:text-5xl lg:text-3xl xl:text-5xl w-48 sm:w-96 md:w-3/6 lg:w-5/6 xl:w-3/6 font-extrabold ">Beneficios</h2>
        <div class="flex items-center w-full justify-center gap-2 md:gap-10" v-for="benefit in benefits" :key="benefit.text">
            <img :src="benefit.icon" alt="icono beneficio" class="w-10 h-10  sm:w-14 sm:h-14 object-contain" />
            <p class="text-sm sm:text-xl md:text-2xl lg:text-base xl:text-2xl w-96 md:w-3/4 lg:w-2/3 xl:w-3/4 sm:w-5/6 font-light">{{ benefit.text }}</p>
        </div>     
    </div>
</div>

    <div class="flex flex-col items-center justify-center gap-5 w-full">

        <div class="flex flex-col justify-center items-center bg-darkblue rounded-2xl text-white w-96 sm:w-full lg:w-96 xl:w-full p-6 gap-5">
        <h2 class="self-start sm:ml-3 md:ml-10 text-2xl sm:text-4xl md:text-5xl lg:text-3xl xl:text-5xl w-48 sm:w-96 md:w-3/6 lg:w-5/6 xl:w-3/6 font-extrabold">Características</h2>
        <div class="flex items-center w-full justify-center gap-3 md:gap-10 lg:gap-6 xl:gap-10" v-for="(feature, index) in features" :key="index">
            <img :src="feature.icon" alt="icono característica" class="w-10 h-10  sm:w-14 sm:h-14 object-contain" />
            <p class="text-sm sm:text-xl md:text-2xl lg:text-base xl:text-2xl w-96  md:w-3/4 lg:w-2/3 xl:w-3/4 sm:w-5/6 font-light">{{ feature.text }}</p>
        </div>
        </div>

        <div class="flex justify-center items-center bg-white border-2 border-darkblue text-darkblue font-light p-3 rounded-2xl text-white w-96 sm:w-full lg:w-96 xl:w-full">
            <div class="flex justify-center items-center gap-5 sm:gap-10 lg:gap-5 xl:gap-10 w-full">
                <div class="flex items-center justify-start gap-5 w-1/2">
                <img :src="BePartner" alt="icono socio" class="w-10 h-10  sm:w-14 sm:h-14 object-contain" />
                <p class="text-xs sm:text-xl md:text-2xl lg:text-sm xl:text-2xl  w-4/5 sm:w-96 lg:w-5/6 xl:w-96 text-center ">¿Quieres Asociarte Con Nosotros?</p>
                </div>
                <button class="w-32 h-8 sm:w-32 sm:h-10 text-lg md:text-xl lg:text-2xl lg:w-40 lg:h-11 bg-darkblue text-white rounded-lg font-bold">Contáctanos</button>
            </div>
        </div>
    </div>
    </main>

    <footer class="bg-darkblue text-white text-center text-xs font-light py-4">
    © 2025 ParqueApp
    </footer>
</div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import Whatch from '../../assets/icons/Whatch.png'
import Saving from '../../assets/icons/Saving.png'
import Protected from '../../assets/icons/Protected.png'
import Online from '../../assets/icons/Online.png'
import Parking from '../../assets/icons/Parking.png'
import SafePays from '../../assets/icons/Safe_Pays.png'
import CakeDiagram from '../../assets/icons/Cake_Diagram.png'
import BePartner from '../../assets/icons/Be_Partner.png'

const benefits = [
{ icon: Whatch, text: "Reduce el tiempo de búsqueda y mejora tu experiencia al estacionar." },
{ icon: Saving, text: "Ahorro de costos con precios competitivos y promociones exclusivas." },
{ icon: Protected, text: "Mayor seguridad con accesos controlados y notificaciones en tiempo real." }
]

const features = [
{ icon: Online, text: "Reservas en línea, encuentra y aparta tu parqueadero con anticipación." },
{ icon: Parking, text: "Mapa interactivo del parqueadero con ubicación precisa en tiempo real." },
{ icon: SafePays, text: "Pagos digitales seguros." },
{ icon: CakeDiagram, text: "Reportes detallados para propietarios de parqueaderos." }
]
</script>
