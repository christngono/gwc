<script setup>
import { ref } from 'vue'

const isHovering = ref(false)

const startHover = () => {
  isHovering.value = true
}

const endHover = () => {
  isHovering.value = false
}
</script>

<template>
  <div
    class="relative w-full h-[90vh] overflow-hidden flex justify-center items-center text-white"
    @mouseover="startHover"
    @mouseleave="endHover"
  >
    <!-- Image background -->
    <div class="absolute inset-0 z-10">
      <img
        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
        alt="Arrière-plan d'une réunion d'entreprise"
        class="w-full h-full object-cover transition-transform duration-500 ease-in-out"
        :class="{ 'scale-105': isHovering }"
      />
    </div>

    <!-- Contenu -->
    <div
      class="relative z-20 w-full h-full flex flex-col md:flex-row justify-between items-end md:items-center bg-black/40 p-6 md:p-10"
    >
      <!-- Titre -->
      <h1
        class="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-0 md:w-1/3 text-center md:text-left"
      >
    Réussissez votre projet d’immigration
      </h1>

      <!-- Carte -->
      <div class="w-full md:w-1/2 flex justify-center md:justify-end">
        <div
          class="p-6 rounded-xl bg-gradient-to-br from-blue-500/90 to-cyan-400/70 backdrop-blur-md shadow-lg max-w-md mb-10"
        >
          <p class="text-base sm:text-lg leading-relaxed mb-6">
           N’hésitez pas à nous contacter dès maintenant afin que nous puissions vous accompagner.
          </p>
          <button
            class="inline-flex items-center gap-2 px-6 py-3 text-base font-bold text-white bg-blue-600 rounded-full transition-all duration-300 hover:bg-blue-800 hover:scale-105"
          >
            Contactez-nous
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="bg-white/20 rounded-full p-0.5"
            >
              <path d="M12 5l7 7-7 7" />
              <path d="M19 12H5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
