<template>
        <nav class="bg-darkblue w-full flex justify-around sm:justify-between items-center sm:px-10 h-24 sm:h-16 ">
        <div class="flex flex-col text-white">
            <span class="font-extrabold text-3xl">ParqueApp</span>
            <span class="font-semibold text-xs sm:text-xs">Menos Vueltas, Más Tiempo Para Tí.</span>
        </div>
        
        <template v-if="routeName === 'home'">
            <div class="flex flex-wrap w-40 sm:w-80 md:w-96 justify-end items-center gap-1 sm:gap-2 lg:space-x-5">
                <RouterLink to="/login" class="w-32 h-8 sm:w-32 sm:h-10 lg:w-40 lg:h-11 lg:text-xl rounded-lg border-2 border-white text-white font-bold text-lg hover:bg-white hover:border-darkblue hover:text-darkblue flex justify-center items-center">Iniciar Sesión</RouterLink>
                <RouterLink to="/register" class="w-32 h-8 sm:w-32 sm:h-10 lg:w-40 lg:h-11 lg:text-xl rounded-lg border-2 bg-white text-darkblue font-bold text-lg hover:bg-darkblue hover:border-white hover:text-white flex justify-center items-center">Registrarse</RouterLink>
            </div>
        </template>

        <template v-if="routeName === 'login'">
            <div class="flex flex-wrap w-40 sm:w-80 md:w-96 justify-end items-center gap-1 sm:gap-2 lg:space-x-5">
                <RouterLink to="/register" class="w-32 h-8 sm:w-32 sm:h-10 lg:w-40 lg:h-11 lg:text-xl rounded-lg border-2 bg-white text-darkblue font-bold text-lg hover:bg-darkblue hover:border-white hover:text-white flex justify-center items-center">Registrarse</RouterLink>
            </div>
        </template>
        
        <template v-if="routeName === 'register'">
            <div class="flex flex-wrap w-40 sm:w-80 md:w-96 justify-end items-center gap-1 sm:gap-2 lg:space-x-5">
            <RouterLink to="/login" class="w-32 h-8 sm:w-32 sm:h-10 lg:w-40 lg:h-11 lg:text-xl rounded-lg border-2 border-white text-white font-bold text-lg hover:bg-white hover:border-darkblue hover:text-darkblue flex justify-center items-center">Iniciar Sesión</RouterLink>
            </div>
        </template>
        </nav>

</template>

<script setup>
import { useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const routeName = computed(() => `${route.name}`);
</script>