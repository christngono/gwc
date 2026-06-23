<template>
  <div class="fixed bottom-0 w-full bg-white shadow-lg border-t border-gray-300 overflow-hidden z-20">
    <!-- Conteneur du slider -->
    <div class="relative w-full overflow-hidden">
      <div class="flex whitespace-nowrap animate-scroll gap-8 items-center px-4 py-2">
        <!-- Boucle sur les actualités -->
        <div
          v-for="(news, index) in newsList"
          :key="index"
          class="flex items-center gap-2"
        >
          <span class="font-bold text-3xl text-[#006b6c]">{{ news.title }}:</span>
          <p class="text-3xl text-gray-700 font-light">{{ news.paragraph }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// Liste des actualités (dynamiquement ajoutées)
const newsList = ref([]);

// Ajouter des actualités via JavaScript
newsList.value.push(
  {
    title: "ACTU 1",
    paragraph:
      "Intelligence artificielle peut améliorer la croissance de l'Afrique.",
  },
  {
    title: "ACTU 2",
    paragraph: "Pénurie de main d'œuvre en Italie : 500 000 nouveaux visas de travail non européens délivrés.",
  },
  {
    title: "ACTU 3",
    paragraph: "La russie recrute plus de 100 000 soldats.",
  }
);
</script>

<style>
@keyframes scroll {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.animate-scroll {
  animation: scroll 20s linear infinite;
}
</style>