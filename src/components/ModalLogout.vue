<template>
<teleport to="body">
    <transition name="fade">
    <div v-if="show" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div class="m-auto w-5/6 sm:w-2/3 md:w-1/2 lg:w-2/5 xl:w-1/3 flex flex-col sm:max-w-md px-6 pb-8 pt-3 sm:px-8 sm:pb-8 sm:pt-3 md:px-4 md:pb-8 md:pt-3 space-y-6 bg-white rounded-2xl text-center border-2 border-darkblue">
        <div class="flex flex-col justify-center items-center gap-3">
            <h2 class="text-2xl lg:text-3xl font-semibold text-darkblue">Cerrar Sesión</h2>
            <p class="text-sm sm:text-lg xl:text-xl font-light text-darkblue">¿Estás seguro de que quieres cerrar sesión?</p>
            <div class="flex justify-center items-center mt-5 gap-5">
            <button @click="closeModal" class="w-32 h-10 sm:w-32 sm:h-10 lg:w-36 lg:h-12 lg:text-xl rounded-lg border-2 border-white text-darkblue font-bold text-lg hover:bg-darkblue border-darkblue hover:text-white flex justify-center items-center">Cancelar</button>
            <button @click="acceptModal" class="w-32 h-10 sm:w-32 sm:h-10 lg:w-36 lg:h-12 lg:text-xl rounded-lg border-2 border-white text-white font-bold text-lg bg-darkblue hover:bg-white border-darkblue hover:text-darkblue flex justify-center items-center">Confirmar</button>
            </div>
        </div>
        </div>
    </div>
    </transition>
</teleport>
</template>

<script setup>
defineProps(["show"]);
const emit = defineEmits(["close", "accept"]);

const closeModal = () => emit("close");
const acceptModal = () => {
    emit("accept");
};
</script>

<style>
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.3s ease;
}
.fade-enter, .fade-leave-to {
    opacity: 0;
}
</style>
