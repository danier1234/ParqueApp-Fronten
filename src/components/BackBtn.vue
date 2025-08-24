<template>
    <!-- Botón atrás (acomodado más abajo) -->
    <div class="absolute top-6 sm:top-20 left-6">
        <button 
            class="flex items-center justify-center w-10 h-10 rounded-lg border hover:bg-gray-100 transition" 
            @click="$router.go(-1)"
            >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
        </button>
    </div>
</template>

