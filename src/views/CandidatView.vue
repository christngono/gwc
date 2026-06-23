<template>
  <Alert/>
  <Navbar/>
 <Breadcrumb :items="[
  { label: 'Accueil', to: '/' },
  { label: 'Formulaire de candidature', to: '/form' },
 
]" />
 <div class="mx-auto my-6 flex items-center justify-between mb-8 w-[95%] md:w-[70%]">
  <div v-for="n in steps" :key="n" :class="['flex items-center', n === steps ? 'flex-0' : 'flex-1']">
    <div
      class="w-10 h-10 flex items-center justify-center rounded-full font-bold"
      :class="currentStep >= n ? 'bg-[#0090D5] text-white' : 'bg-gray-200 text-gray-600'"
    >
      {{ n }}
    </div>
    <div v-if="n < steps" class="flex-1 h-1"
         :class="currentStep > n ? 'bg-[#0090D5]' : 'bg-gray-300'">
    </div>
  </div>
</div>


  <!-- Barre de progression -->
  <div class="max-w-3xl mb-6 mx-auto p-6 bg-white shadow-md rounded-xl">
  
    

    <!-- Étapes -->
    <form @submit.prevent="submitForm">
      <!-- Étape 1 -->
      <div v-if="currentStep === 1" class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Informations personnelles</h2>
        <input v-model="form.name" type="text" placeholder="Nom complet" class="input" required />
        <input v-model="form.birthdate" type="date" class="input" required />
        <input v-model="form.phone" type="tel" placeholder="Téléphone" class="input" required />
        <input v-model="form.email" type="email" placeholder="Email" class="input" required />

        <!-- Nationalité -->
        <select v-model="form.nationality" class="input" required>
          <option value="">Sélectionnez votre nationalité</option>
          <option v-for="country in countries" :key="country" :value="country">
            {{ country }}
          </option>
        </select>

        <!-- Statut matrimonial -->
        <select v-model="form.maritalStatus" class="input" required>
          <option value="">Statut matrimonial</option>
          <option value="Célibataire">Célibataire</option>
          <option value="Marié(e)">Marié(e)</option>
          <option value="Divorcé(e)">Divorcé(e)</option>
          <option value="Veuf(ve)">Veuf(ve)</option>
        </select>

        <!-- Enfants -->
        <div>
          <label class="block text-sm font-medium">Avez-vous des enfants ?</label>
          <select v-model="form.hasChildren" class="input">
            <option value="non">Non</option>
            <option value="oui">Oui</option>
          </select>
        </div>
        <div v-if="form.hasChildren === 'oui'">
          <input v-model="form.childrenCount" type="number" min="1" placeholder="Nombre d’enfants" class="input" />
        </div>
      </div>

      <!-- Étape 2 -->
      <div v-if="currentStep === 2" class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Informations académiques et professionnelles</h2>
        <select v-model="form.educationLevel" class="input" required>
          <option value="">Niveau d’études</option>
          <option>Primaire</option>
          <option>Secondaire</option>
          <option>Université</option>
          <option>Autre</option>
        </select>
        <div>
          <label class="block text-sm">Diplôme obtenu</label>
          <input v-model="form.degree" type="text" class="input" placeholder="Ex: Licence en Informatique" />
        </div>
        <input v-model="form.experience" type="text" placeholder="Expérience professionnelle (années, domaine)" class="input" />
        
        <!-- Sport -->
        <div>
          <label class="block text-sm">Pratiquez-vous un sport ?</label>
          <select v-model="form.sport" class="input">
            <option value="">Sélectionnez un sport</option>
            <option>Football</option>
            <option>Basketball</option>
            <option>Natation</option>
            <option>Course</option>
            <option>Gymnastique</option>
          </select>
        </div>
        <div v-if="form.sport">
          <select v-model="form.sportLevel" class="input">
            <option value="">Niveau</option>
            <option>Amateur</option>
            <option>Semi-pro</option>
            <option>Professionnel</option>
          </select>
        </div>
      </div>

      <!-- Étape 3 -->
      <div v-if="currentStep === 3" class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Informations liées au travail</h2>
        <select v-model="form.job" class="input" required>
          <option value="">Choisissez un métier</option>
          <option v-for="job in jobs" :key="job">{{ job }}</option>
        </select>
        <input v-model="form.salary" type="text" placeholder="Attentes salariales" class="input" />
        <select v-model="form.availability" class="input">
          <option value="">Disponibilité</option>
          <option>Immédiate</option>
          <option>1 mois</option>
          <option>3 mois</option>
        </select>
      </div>

      <!-- Étape 4 -->
      <div v-if="currentStep === 4" class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Informations visa et immigration</h2>
        <select v-model="form.hasPassport" class="input">
          <option value="">Possédez-vous un passeport ?</option>
          <option>Oui</option>
          <option>Non</option>
        </select>
        <select v-model="form.hasFamilyAbroad" class="input">
          <option value="">Avez-vous un membre de famille à l’étranger ?</option>
          <option>Oui</option>
          <option>Non</option>
        </select>
        <select v-model="form.hasCriminalRecord" class="input">
          <option value="">Avez-vous un casier judiciaire ?</option>
          <option>Oui</option>
          <option>Non</option>
        </select>
      </div>

      <!-- Étape 5 -->
      <div v-if="currentStep === 5" class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Motivation</h2>
        <textarea v-model="form.motivation" rows="4" placeholder="Pourquoi pensez-vous être fait pour ce travail ?" class="input"></textarea>
        <div class="flex items-center space-x-2">
          <input v-model="form.confirmation" type="checkbox" required />
          <label>Je confirme que les informations fournies sont exactes</label>
        </div>
      </div>

      <!-- Navigation -->
      <div class="mt-6 flex justify-between">
        <button v-if="currentStep > 1" type="button" @click="currentStep--"
                class="px-4 py-2 bg-gray-300 rounded-full">Précédent</button>
        <button v-if="currentStep < steps" type="button" @click="currentStep++"
                class="px-4 py-2 bg-[#014C70] hover:bg-[#007bbd] text-white rounded-full">Suivant</button>
        <button v-if="currentStep === steps" type="submit"
                class="px-6 py-2 bg-green-600 text-white rounded-full">Soumettre</button>
      </div>
    </form>
  </div>
  <Footer/>
</template>

<script setup>
import { ref } from "vue";
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
import Alert from '../components/Alert.vue';
import Breadcrumb from "../components/Breadcrumb.vue";
const steps = 5;
const currentStep = ref(1);

const form = ref({
  name: "",
  birthdate: "",
  phone: "",
  email: "",
  nationality: "",
  maritalStatus: "",
  hasChildren: "non",
  childrenCount: null,
  educationLevel: "",
  degree: "",
  experience: "",
  sport: "",
  sportLevel: "",
  job: "",
  salary: "",
  availability: "",
  hasPassport: "",
  hasFamilyAbroad: "",
  hasCriminalRecord: "",
  motivation: "",
  confirmation: false,
});

const countries = ["France","Italie","Cameroun","Canada","Allemagne","Espagne","Nigéria","Brésil","Inde","Chine","États-Unis","Japon","Russie","Sénégal","Afrique du Sud","Algérie","Maroc","Tunisie","Égypte","Mexique","Colombie","Pérou","Turquie","Arabie saoudite","Émirats arabes unis","Australie","Nouvelle-Zélande","Argentine","Chili","Ukraine","Pologne","Portugal","Suisse","Suède","Norvège","Kenya","Éthiopie","Ghana","Côte d’Ivoire","Mali","Burkina Faso"];

const jobs = [
  "Infirmier","Aide-soignant","Médecin","Technicien de laboratoire",
  "Cuisinier","Serveur","Pâtissier","Maçon","Électricien","Plombier",
  "Soudeur","Chauffeur poids lourd","Cariste","Agriculteur","Viticulteur",
  "Manœuvre","Menuisier","Technicien informatique","Développeur web",
  "Agent de nettoyage","Agent de sécurité","Assistant administratif",
  "Comptable","Caissier","Vendeur","Opérateur de machine","Tailleur",
  "Coiffeur","Technicien climatisation","Peintre bâtiment"
];

const submitForm = () => {
  alert("Formulaire soumis avec succès !");
};
</script>

<style scoped>
.input {
  @apply w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none;
}
</style>
