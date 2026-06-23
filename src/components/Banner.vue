<template>
  <section class="relative h-screen flex items-center justify-center bg-gray-800">
    <!-- Vidéo de fond -->
    <video autoplay loop muted class="absolute top-0 left-0 w-full h-full object-cover">
      <source src="/agence.mp4" type="video/mp4">
    </video>

    <!-- Contenu principal -->
    <div class="relative text-center text-white space-y-6">
      <h1 class="text-4xl px-4 md:text-6xl font-bold">Transformez vos idées en solutions innovantes.</h1>
      <p class="pb-4 px-4 text-xl md:text-2xl">Experts en création d'applications mobiles et de sites web sur-mesure, nous allions technologie, créativité et stratégie pour propulser votre réussite.</p>
      
      <!-- Boutons espacés -->
      <div class="flex flex-wrap justify-center gap-4">
        <button class="px-6 py-2 bg-[#EC0F8F] rounded hover:bg-blue-600">
          <a href="#contact">Demander un devis</a>
        </button>
        <button class="px-6 py-2 bg-green-500 rounded hover:bg-green-600">
          Prendre un RDV
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
/* Aucun script nécessaire ici */
</script>

<style>
/* Ajoutez ici tout style supplémentaire si nécessaire */
</style>