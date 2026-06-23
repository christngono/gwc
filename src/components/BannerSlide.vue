<template>
    <div class="relative w-full h-[500px] overflow-hidden rounded-lg shadow-lg">
        <transition-group name="fade" tag="div">
            <div
                v-for="(slide, index) in slides"
                v-show="current === index"
                :key="index"
                class="absolute inset-0 flex flex-col justify-center items-center text-white transition-all duration-700"
                :style="{ backgroundImage: `url(${slide.bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            >
                <!-- Dégradé overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none"></div>
                <div class="relative z-10 bg-transparent p-8 rounded-lg flex flex-col items-center">
                    <h2 class="text-4xl font-bold mb-2">{{ slide.title }}</h2>
                    <p class="mb-4 text-lg">{{ slide.text }}</p>
                    <Router-link to="/postule">
                            <button
                        class="px-6 py-2 rounded-full hover:bg-blue-700 transition"
                        style="background-color: #004B6F;"
                    >
                        {{ slide.button }}
                    </button>
                    </Router-link>
                   
                </div>
            </div>
        </transition-group>
        <!-- Navigation dots -->
        <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            <button
                v-for="(slide, idx) in slides"
                :key="idx"
                @click="goToSlide(idx)"
                :class="[
                    'w-3 h-3 rounded-full',
                    current === idx ? 'bg-[#014C70] hover:bg-[#007bbd] ' : 'bg-white bg-opacity-50'
                ]"
            ></button>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const slides = [
    {
        title: 'Global world Connect',
        text: "Travaillez n'importe où dans le monde.",
        button: 'En savoir plus',
        bg: './banniere1.PNG'
    },
    {
        title: 'Pénurie de main d\'œuvre en Italie',
        text: 'Plus de 500 000 travailleurs à recruter',
        button: 'Postuler maintenant',
        bg: './banniere2.jpg'
    },
    {
        title: 'La Russie recrute',
        text: 'Plus de 100 000 travailleurs à recruter',
        button: 'Postuler maintenant',
        bg: './banniere3.jpg'
    }
]

const current = ref(0)
let interval = null

const nextSlide = () => {
    current.value = (current.value + 1) % slides.length
}

const goToSlide = (idx) => {
    current.value = idx
}

onMounted(() => {
    interval = setInterval(nextSlide, 5000)
})

onBeforeUnmount(() => {
    clearInterval(interval)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.7s;
}
.fade-enter-from, .fade-leave-to {
    opacity: 0;
}
</style>

