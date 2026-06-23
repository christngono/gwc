<template>
  <section class="py-16 bg-gray-50 px-4 md:px-16">
    <!-- Titre centré -->
    <h2 class="text-4xl md:text-6xl font-extrabold text-center mb-8 text-[#11111]">
      Pourquoi Nous Choisir
    </h2>

    <!-- Contenu principal avec image et texte -->
    <div class="container mx-auto pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <!-- Image -->
      <img
        :src="imageSource"
        :alt="imageAlt"
        class="rounded shadow-lg w-[500px] h-[370px] mx-auto"
      />

      <!-- Paragraphe -->
      <p class="text-lg md:text-2xl text-gray-700 leading-relaxed">
        {{ paragraphText }}
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

// Variables
const imageSource = ref("/nous.jpg");
const imageAlt = ref("Pourquoi nous choisir");
const paragraphText = ref(
  "Choisir notre agence, c'est opter pour une équipe passionnée et expérimentée, dédiée à transformer vos idées en réalité. Nous offrons un service client exceptionnel, une approche centrée sur vos besoins, et des solutions innovantes pour garantir le succès de vos projets."
);
</script>

<style>
/* Aucun style supplémentaire requis grâce à TailwindCSS */
</style>