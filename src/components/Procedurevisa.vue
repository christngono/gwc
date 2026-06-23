<template>
  <section class="bg-white py-12 px-6">
    <!-- Titre -->
    <h2 class="text-3xl font-extrabold py-6 text-center text-[#0090D5] mb-10">
      Étapes pour postuler à nos demandes de visa travailleur
    </h2>

    <!-- Grille des étapes -->
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
      <div
        v-for="(etape, index) in etapes"
        :key="index"
        class="bg-[#014C70] hover:bg-[#007bbd] rounded-lg shadow-lg p-6 text-white flex flex-col items-start"
      >
        <span class="text-lg font-bold mb-2">Étape {{ index + 1 }}</span>
        <h3 class="text-xl font-semibold mb-3">{{ etape.titre }}</h3>
        <p class="text-white/90">{{ etape.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const etapes = [
  {
    titre: 'Inscription et envoi de CV',
    description: 'Déposez votre candidature en ligne',
  },
  {
    titre: 'Étude des dossiers et présélections',
    description: 'Analyse et sélection des meilleurs profils',
  },
  {
    titre: 'Entretiens',
    description: 'Passez les entretiens de sélection',
  },
  {
    titre: 'Signature de la convention',
    description: 'Signez la convention de collaboration',
  },
  {
    titre: 'Démarrage de la procédure de visa',
    description: 'Lancement de la procédure de visa',
  },
]
</script>
