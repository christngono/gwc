<template>
  <section class="py-16 bg-gray-50 overflow-hidden">
    <!-- Titre -->
    <h2 class="md:text-6xl text-4xl pb-6 font-extrabold text-center mb-8 text-gray-800">
      Parmi nos références
    </h2>

    <!-- Liste des logos -->
    <div class="relative w-full overflow-hidden">
      <div
        class="flex gap-8 animate-slide"
        :style="{ animationDuration: `${animationDuration}s` }"
      >
        <img
          v-for="(logo, index) in repeatedLogos"
          :key="index"
          :src="logo.src"
          :alt="logo.alt"
          class="w-32 h-32 object-contain"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

// Liste des logos
const logos = ref([
  { src: "/edc_logo.jpg", alt: "Logo EDC" },
  { src: "/Logo-INAYA-true.png", alt: "Logo INAYA" },
  { src: "/lasylabtour.png", alt: "Logo Lasylabtour" },
  { src: "/LOGOlasylab.png", alt: "Logo Lasylab" },
  { src: "/royale-des-jeux.jpeg", alt: "Logo Royale des Jeux" },
  { src: "/suitch_logo.jpeg", alt: "Logo suitch" },
  { src: "/ayoba.png", alt: "Logo ayoba" },
  { src: "/matenue.png", alt: "Logo ma tenue" },
  { src: "/aurelia.webp", alt: "Logo aurelia" },
]);

// Répéter les logos pour un effet de boucle
const repeatedLogos = computed(() => [...logos.value, ...logos.value]);

// Durée de l'animation (en secondes)
const animationDuration = 20;
</script>

<style>
@keyframes slide {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-slide {
  display: flex;
  animation-name: slide;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
</style>