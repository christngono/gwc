<script setup>
import { ref, computed } from "vue"

// Liste des métiers (exemples)
const metiers = ref([
  {
    id: 1,
    titre: "Infirmier / Infirmière",
    secteur: "Santé",
    niveau: "Diplômé",
    localisation: "Canada",
    description: "Soins et assistance aux patients dans les hôpitaux ou cliniques."
  },
  {
    id: 2,
    titre: "Développeur Full-Stack",
    secteur: "Informatique",
    niveau: "Expérimenté",
    localisation: "Europe",
    description: "Création et maintenance d’applications web et mobiles."
  },
  {
    id: 3,
    titre: "Chef de projet construction",
    secteur: "Bâtiment",
    niveau: "Expérimenté",
    localisation: "Australie",
    description: "Supervision des chantiers et coordination des équipes."
  },
  {
    id: 4,
    titre: "Technicien agricole",
    secteur: "Agriculture",
    niveau: "Débutant",
    localisation: "Canada",
    description: "Travail sur les fermes, plantations et cultures."
  },
  {
    id: 5,
    titre: "Aide-soignant",
    secteur: "Santé",
    niveau: "Débutant",
    localisation: "Europe",
    description: "Assistance quotidienne aux patients."
  },
])

// Filtres
const filterSecteur = ref("")
const filterNiveau = ref("")
const filterLocalisation = ref("")

// Liste filtrée
const metiersFiltres = computed(() => {
  return metiers.value.filter((m) => {
    const secteurOk = filterSecteur.value ? m.secteur === filterSecteur.value : true
    const niveauOk = filterNiveau.value ? m.niveau === filterNiveau.value : true
    const localisationOk = filterLocalisation.value ? m.localisation === filterLocalisation.value : true
    return secteurOk && niveauOk && localisationOk
  })
})

// Options pour les filtres
const secteurs = ["Santé", "Informatique", "Bâtiment", "Agriculture"]
const niveaux = ["Débutant", "Expérimenté", "Diplômé"]
const localisations = ["Canada", "Europe", "Australie"]
</script>

<template>
  <div class="flex flex-col md:flex-row max-w-7xl mx-auto p-6 gap-6">
    
    <!-- Barre de filtres à gauche -->
    <aside class="w-full md:w-1/4 bg-gray-50 p-4 rounded-lg shadow">
      <h3 class="font-bold text-lg mb-4">Filtres de métiers</h3>

      <!-- Filtre secteur -->
      <div class="mb-4">
        <label class="block font-medium mb-1">Secteur</label>
        <select v-model="filterSecteur" class="w-full border rounded px-3 py-2">
          <option value="">Tous</option>
          <option v-for="s in secteurs" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>

      <!-- Filtre niveau -->
      <div class="mb-4">
        <label class="block font-medium mb-1">Niveau</label>
        <select v-model="filterNiveau" class="w-full border rounded px-3 py-2">
          <option value="">Tous</option>
          <option v-for="n in niveaux" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>

      <!-- Filtre localisation -->
      <div class="mb-4">
        <label class="block font-medium mb-1">Localisation</label>
        <select v-model="filterLocalisation" class="w-full border rounded px-3 py-2">
          <option value="">Tous</option>
          <option v-for="l in localisations" :key="l" :value="l">{{ l }}</option>
        </select>
      </div>
    </aside>

    <!-- Cards métiers à droite -->
    <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="m in metiersFiltres"
        :key="m.id"
        class="border rounded-lg p-4 shadow hover:shadow-lg transition"
      >
        <h4 class="font-bold text-xl mb-2">{{ m.titre }}</h4>
        <p class="text-gray-600 text-sm mb-1"><span class="font-medium">Secteur :</span> {{ m.secteur }}</p>
        <p class="text-gray-600 text-sm mb-1"><span class="font-medium">Niveau :</span> {{ m.niveau }}</p>
        <p class="text-gray-600 text-sm mb-2"><span class="font-medium">Localisation :</span> {{ m.localisation }}</p>
        <p class="text-gray-700 text-sm">{{ m.description }}</p>
      </div>
    </div>
  </div>
</template>
