<template>
    <div class="h-screen flex flex-col items-center bg-white font-urbanist">
    
        <!-- Componente de navegación -->
        <Navbar class="hidden sm:flex"/>
    
        <div class="flex flex-row w-full justify-center items-start">
            <SideBar v-if="!successfulRegister" />
    
            <div v-if="!successfulRegister" class="flex flex-col  w-full justify-center gap-5 sm:gap-0 sm:justify-evenly items-center my-24 md:my-auto">
                <h2 class="text-2xl sm:text-4xl font-medium text-center text-darkblue font-urbanist sm:mb-1">Registrar Operario</h2>
                
                <!-- Formulario de registro -->
                <div class="w-full max-w-sm md:max-w-md p-5 sm:p-8 bg-white rounded-2xl">
                    <form @submit.prevent="onSubmit" class="space-y-3 sm:space-y-5">
                        
                        <!-- Campos para Nombre y Apellido -->
                        <div class="flex gap-3">
                            <input 
                                v-model="userData.name"
                                type="text"
                                id="name"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Nombre"
                                required
                            />
                            <input 
                                v-model="userData.lastName"
                                type="text"
                                id="lastName"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Apellido"
                                required
                            />
                        </div>
        
                        <!-- Campo para Correo Electrónico -->
                        <div>
                            <input 
                                v-model="userData.email"
                                type="email"
                                id="email"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Correo Electrónico"
                                required
                            />
                        </div>
        
                        <!-- Campo para Número de Teléfono -->
                        <div>
                            <input 
                                v-model="userData.phoneNumber"
                                type="tel"
                                id="phoneNumber"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Número De Teléfono"
                                required
                            />
                        </div>
        
                        <!-- Campo para Contraseña -->
                        <div class="relative">
                            <input
                                v-model="userData.password"
                                :type="showPassword ? 'text' : 'password'"
                                id="password"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Contraseña"
                                required
                            />
                        </div>
        
                        <!-- Campo para Confirmar Contraseña -->
                        <div class="relative">
                            <input
                                v-model="userData.confPassword"
                                :type="showPassword ? 'text' : 'password'"
                                id="confPassword"
                                class="w-full p-4 border text-darkblue bg-lightgray rounded-lg focus:outline-none focus:ring-2 focus:ring-darkblue font-poppins"
                                placeholder="Confirmar Contraseña"
                                required
                            />
                        </div>
        
                        <!-- Checkbox para Mostrar/Ocultar Contraseña -->
                        <div class="flex items-center space-x-2 mb-5 ">
                            <input 
                                type="checkbox" 
                                id="showPassword" 
                                v-model="showPassword"
                                class="w-4 h-4 text-darkblue bg-lightgray focus:ring-darkblue border-gray-300 rounded"
                            />
                            <label for="showPassword" class="text-sm text-darkblue font-poppins">Mostrar Contraseña</label>
                        </div>
        
                        <!-- Botón para enviar formulario -->
                        <button
                            type="submit"
                            :disable="loading"
                            class="w-full flex justify-center items-center gap-3 p-3 text-white font-semibold bg-darkblue rounded-lg border-2 hover:border-darkblue hover:bg-white hover:text-darkblue hover:font-bold transition-colors">
                            <svg v-if="loading" class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C6.48 0 2 4.48 2 10h2z"></path>
                            </svg>
                            <span>{{ loading ? "Cargando..." : "Registrar" }}</span>
                        </button>
                    </form>
                    <div v-if="alerts && alerts.length">
                        <div v-for="(alert, index) in alerts" :key="index" class="bg-red-100 text-red-800 p-2 mt-2 rounded mb-2">
                            {{ alert }}
                        </div>
                    </div>
                </div>
            </div>
            <ModalSuccess v-else/>
        </div>
    </div>
</template>

<script setup>
// Importar componentes
import Navbar from '@/components/Navbar.vue';
import SideBar from '@/components/SideBar.vue'
import ModalSuccess from '@/components/ModalSuccess.vue';
import { handleRegister, userData, alerts, successfulRegister, handlePasswordValidations } from '@/composables/admin/useOperatorRegister';

import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

const loading = ref(false);
const showPassword = ref(false);

const onSubmit = () => {
    alerts.value = []; // Limpiar errores previos

    loading.value = true; 
    
    const validation = handlePasswordValidations();

    if(validation){
        loading.value = false;
        return;
    } else{
        handleRegister(router, route)
        .finally(() => {
            loading.value = false;
        });
    }

};
</script>