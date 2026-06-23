<template>
  <section
    class="flex flex-col items-center justify-center px-6 min-h-96 pt-4 bg-white"
  >
    <!-- Grand titre centré -->
    <h2 class="text-4xl font-bold text-center text-gray-800 pb-6 mb-12">
      Nos chiffres clés en 2025
    </h2>

    <!-- Grille de statistiques -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
      <div
        v-for="(stat, index) in displayedStats"
        :key="index"
        class="p-6 flex flex-col items-center text-center"
      >
        <img
          :src="stat.image"
          :alt="stat.texte"
          class="h-20 mb-4"
        />
        <p class="text-6xl font-extrabold text-[#004B6F] mb-1">
          {{ stat.compteur }}
        </p>
        <p class="text-gray-700 font-medium">{{ stat.texte }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue"

const statistiques = [
  {
    nombre: 1050,
    texte: "Personnes recrutées",
    image: new URL("../assets/images/talent.png", import.meta.url).href,
  },
  {
    nombre: 500,
    texte: "Entreprises partenaires",
    image: new URL("../assets/images/partnership.png", import.meta.url).href,
  },
  {
    nombre: 350,
    texte: "Métiers à découvrir",
    image: new URL("../assets/images/professional.png", import.meta.url).href,
  },
]

const displayedStats = ref(
  statistiques.map((s) => ({
    ...s,
    compteur: 0,
  }))
)

const animateCounter = (index, target, duration = 1000) => {
  let current = 0
  const stepTime = 20 // 20ms → environ 50 updates par seconde
  const steps = duration / stepTime
  const increment = target / steps

  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    // arrondi à l’entier pour l’affichage
    displayedStats.value[index].compteur = Math.floor(current)
  }, stepTime)
}

onMounted(() => {
  statistiques.forEach((stat, index) => {
    animateCounter(index, stat.nombre, 1000) // tous finissent en ~1s
  })
})
</script>
