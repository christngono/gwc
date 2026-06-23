<template>
  <section class="py-16 px-4 bg-gray-50 md:px-16">
    <!-- Titre centré -->
    <h2 class="text-4xl md:text-6xl font-extrabold text-center mb-8 text-[#11111]">
      Nos Compétences
    </h2>

    <!-- Contenu principal avec texte et image -->
    <div class="container pt-8 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <!-- Paragraphe -->
      <p class="text-lg md:text-2xl text-gray-700 leading-relaxed">
        {{ paragraphText }}
      </p>

      <!-- Image -->
      <img
        :src="imageSource"
        :alt="imageAlt"
        class="rounded shadow-lg w-[500px] h-[370px] mx-auto"
      />
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

// Variables réactives
const paragraphText = ref(
  "Notre agence se distingue par une expertise approfondie dans la conception d'applications mobiles et de sites web, la cybersécurité, l'intelligence artificielle, et le marketing digital. Nous combinons créativité, innovation et technologies avancées pour offrir des solutions sur-mesure adaptées à vos besoins."
);

const imageSource = ref("/compe.jpg");
const imageAlt = ref("Nos compétences");
</script>

<style>
/* Aucun style supplémentaire nécessaire grâce à TailwindCSS */
</style>