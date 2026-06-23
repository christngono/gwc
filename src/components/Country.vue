<template>
  <section class="flex justify-center px-6 py-12 bg-white">
    <div>
    <!-- Titre centré -->
    <h2 class="text-4xl font-bold text-center py-6 text-gray-800 mb-10">
      Top 6 des destinations des candidats
    </h2>

    <!-- Grille de cartes -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <div
        v-for="(destination, index) in destinations"
        :key="index"
        class="bg-gray-100 rounded-2xl overflow-hidden shadow-md flex flex-col items-center p-4 transition hover:scale-105 hover:shadow-xl duration-300"
      >
        <img
          :src="destination.image"
          :alt="destination.name"
          class="w-full h-48 object-cover rounded-xl mb-4"
        />
        <p class="text-lg font-semibold text-gray-700">{{ destination.name }}</p>
      </div>
    </div>
    </div>
  </section>
</template>

<script setup>
const destinations = [
  {
    name: "Canada",
    image: new URL('../assets/images/canada.jpg', import.meta.url).href,
  },
  {
    name: "Luxembourg",
    image: new URL('../assets/images/luxambourg.jpg', import.meta.url).href,
  },
  {
    name: "Irlande",
    image: new URL('../assets/images/irlande.jpg', import.meta.url).href,
  },
  {
    name: "Italie",
    image: new URL('../assets/images/italie.jpg', import.meta.url).href,
  },
  {
    name: "Russie",
    image: new URL('../assets/images/russie.jpg', import.meta.url).href,
  },
  {
    name: "Chine",
    image: new URL('../assets/images/chine.jpg', import.meta.url).href,
  },
]
</script>

<style scoped>
/* Ajoute ici tes styles personnalisés si besoin */
</style>
