<template>
  <section class="relative py-16 px-6 md:px-16 bg-[#FFE2EB] overflow-hidden">
    <!-- Décoratif : motifs d'arcs de cercle -->
    <div class="absolute top-0 left-0 w-64 h-64 bg-[#C32F00] opacity-10 rounded-full"></div>
    <div class="absolute bottom-0 right-0 w-80 h-80 bg-[#C32F00] opacity-10 rounded-full"></div>
    <div class="absolute top-20 right-10 w-40 h-40 bg-[#C32F00] opacity-10 rounded-full"></div>

    <div class="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <!-- Bloc des cartes à gauche -->
      <div class="text-left relative z-10">
        <h2 class="text-4xl font-extrabold text-[#C32F00] mb-4">Nos projets</h2>
        <p class="text-lg text-[#C32F00]">
          Découvrez les missions que nous avons accomplies avec passion et expertise. Forts de plus de 6 ans d’expérience, 
          nous transformons vos idées en succès concrets grâce à notre engagement pour l’excellence et l’innovation.
        </p>
      </div>

      <!-- Bloc des cartes à droite -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div
          v-for="project in projects"
          :key="project.title"
          class="bg-white rounded-lg shadow-lg h-64 p-6 text-left text-[#11111]"
        >
          <h3 class="bg-[#FFE2EB] text-[#C32F00] font-bold text-lg border border-gray-300 rounded-[30px] px-3 mb-4">
            {{ project.title }}
          </h3>
          <p class="text-base font-medium leading-relaxed">
            {{ project.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

// Liste des projets
const projects = ref([
  {
    title: "Le site web de EDC",
    description:
      "Conception et développement du site pour l'entreprise EDC, optimisé pour une expérience utilisateur exceptionnelle.",
  },
  {
    title: "Site de LaSylab",
    description:
      "Plateforme innovante pour LaSylab, mettant en avant leurs services et leurs projets.",
  },
  {
    title: "Site de Nokahotel",
    description:
      "Création d'un site moderne pour Nokahotel, conçu pour attirer les voyageurs.",
  },
  {
    title: "Organisation de LaSylab Tour",
    description:
      "Gestion complète de LaSylab Tour, un événement pour promouvoir l'innovation locale.",
  },
]);
</script>

<style>
/* Aucun style supplémentaire requis grâce à TailwindCSS */
</style>