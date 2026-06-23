<template>
  <section class="px-6 py-12 bg-white">
    <!-- Titre centré -->
    <h2 class="text-4xl font-bold text-center py-6 text-gray-800 mb-10">
      Nos partenaires
    </h2>

    <!-- Grille des logos -->
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center justify-center max-w-6xl mx-auto">
      <div
        v-for="(logo, index) in logos"
        :key="index"
        class="flex items-center justify-center p-4 bg-gray-50 rounded-xl shadow hover:shadow-md transition duration-300"
      >
        <img
          :src="logo"
          alt="Logo partenaire"
          class="max-h-16 object-contain"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
const logos = [
  new URL('../assets/images/armeerusse.svg', import.meta.url).href,
  new URL('../assets/images/cidca.jpg', import.meta.url).href,
  new URL('../assets/images/ontariocanada.jpg', import.meta.url).href,
  new URL('../assets/images/oit.jpg', import.meta.url).href,
   new URL('../assets/images/intreo.png', import.meta.url).href,
 
]
</script>

<style scoped>
/* Tu peux personnaliser les tailles ou les effets ici si besoin */
</style>
