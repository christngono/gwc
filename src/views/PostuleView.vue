<template>
     <Alert/>
      <Navbar/>
     <Bannersimple :image="global"/>
  <section class="flex items-center justify-center min-h-screen bg-gray-50 px-4">
    <div class="max-w-3xl bg-white p-8 rounded-lg ">
      <h2 class="text-3xl font-bold  text-center mb-6 text-gray-800">Conditions du Programme</h2>
      <p class="text-gray-700 mb-4">Notre programme d’accompagnement est totalement subventionné par des organismes partenaires sérieux. Chez Global Work Connect, nous jouons le rôle de facilitateur, car nous savons qu’il existe de nombreux programmes d’immigration pour les travailleurs étrangers dans plusieurs pays comme le Canada, le Luxembourg, l’Irlande, la Chine, la Russie… 
        
       </p> 
       <p>Pourtant, beaucoup de candidats n’ont pas accès à la bonne information et se font malheureusement arnaquer par des agences peu scrupuleuses qui leur vendent des opportunités illusoires à prix d’or.
Pour immigrer et travailler à l’étranger, vous n’avez pas besoin de dépenser des millions à des agences douteuses. Notre mission est de vous accompagner gratuitement ou à moindre coût dans vos démarches d’immigration professionnelle en vous orientant vers les vrais programmes, adaptés à votre profil.

      </p>
      <p>Tous les pays sont éligibles !Que vous souhaitiez travailler en Europe, en Amérique du Nord, en Asie ou ailleurs, notre programme couvre une large gamme de destinations et est ouvert à tous les candidats, quel que soit votre âge ou votre niveau d’études. 
        L’essentiel est de correspondre aux métiers recherchés et Plus de 30 métiers éligibles au programme</p>

      <!-- <p class="text-gray-700 mb-4">
        Voici une liste non exhaustive des métiers pour lesquels vous pouvez postuler :
      </p> -->
<!-- <p>
      <ul class="list-disc list-inside text-left max-w-xl mx-auto text-gray-700 mb-6">
        <li>Ingénieur informatique</li>
        <li>Technicien en maintenance industrielle</li>
        <li>Électricien</li>
        <li>Mécanicien automobile</li>
        <li>Infirmier / Infirmière</li>
        <li>Aide-soignant</li>
        <li>Agent de sécurité</li>
        <li>Chauffeur poids lourd</li>
        <li>Cuisinier</li>
        <li>Serveur / Serveuse</li>
        <li>Agent d’entretien</li>
        <li>Boulanger</li>
        <li>Maçon</li>
        <li>Plombier</li>
        <li>Soudeur</li>
        <li>Conducteur de machines</li>
        <li>Assistant administratif</li>
        <li>Commercial / Vendeur</li>
        <li>Comptable</li>
        <li>Architecte</li>
      </ul>
  </p> -->
     
      <p class="text-gray-700 font-semibold mb-6">
        Chaque année, plus de 90 000 personnes partent travailler à l’étranger grâce à ce programme.
      </p>

   <!-- section texte 1 2 -->
      <h2 class="text-2xl font-bold mb-8 ">Les étapes pour postuler à notre programme</h2>
      <p>
      <ol class=" space-y-8 text-left max-w-xl mx-auto">
        <li>
          <h3 class="font-semibold mb-1">Étape 1 : Inscription et envoi de CV</h3>
          <p>Déposez votre candidature en ligne et remplissez soigneusement le formulaire.</p>
          <p class="italic text-sm mt-1">Période : du 20 août au 15 septembre 2025</p>
        </li>

        <li>
          <h3 class="font-bold mb-1">Étape 2 : Étude des dossiers et présélection</h3>
          <p>Nous analysons et sélectionnons les meilleurs profils.</p>
          <p>Les candidats présélectionnés recevront un message ou un email pour préparer les entretiens.</p>
          <p>À ce stade, un montant de 100 $ est demandé, correspondant aux frais d’organisation des entretiens, pris en charge par notre partenaire RH.</p>
          <p class="italic text-sm mt-1">Notification des présélectionnés : 15 septembre 2025</p>
          <p class="italic text-sm">Confirmation des entretiens et paiement des frais : du 15 au 25 septembre 2025</p>
        </li>

        <li>
          <h3 class="font-bold mb-1">Étape 3 : Entretiens de sélection</h3>
          <p>Passez les entretiens en ligne avec notre équipe et partenaires.</p>
          <p class="italic text-sm mt-1">Période : du 26 septembre au 25 octobre 2025</p>
          <p class="italic text-sm">Annonce des candidats sélectionnés : 26 octobre 2025</p>
        </li>

        <li>
          <h3 class="font-bold mb-1">Étape 4 : Signature de la convention de collaboration</h3>
          <p>Les candidats retenus signeront une convention avec notre agence pour bénéficier d’un accompagnement personnalisé dans leurs procédures de visa, hébergement, et autres démarches.</p>
          <p class="italic text-sm mt-1">Période : du 26 octobre au 30 novembre 2025</p>
        </li>

        <li>
          <h3 class="font-bold mb-1">Étape 5 : Démarrage des procédures de visa</h3>
          <p>Lancement officiel de la procédure de demande de visa.</p>
          <p class="italic text-sm mt-1">Période : du 1er janvier au 3 mars 2026</p>
        </li>
      </ol>
 </p>


   <!-- end -->

      <!-- Checkbox et texte -->
      <label class="inline-flex items-center cursor-pointer text-gray-800 select-none mb-4">
        <input
          type="checkbox"
          v-model="accepted"
          class="form-checkbox h-5 w-5 text-blue-600"
        />
        <span class="ml-2">
            Si vous acceptez les conditions du programme, veuillez cliquer sur Confirmer</span>
      </label>

      <!-- Bouton qui s'affiche si checkbox cochee -->
    <br/>
      <button
        v-if="accepted"
        @click="postuler"
        class="mt-4 text-white font-semibold py-2 px-6 rounded-full bg-[#014C70] hover:bg-[#007bbd] transition"
      >
        Je postule
      </button>
    </div>
  </section>
  <Footer/>
</template>

<script setup>
import { ref } from 'vue';
import Bannersimple from '../components/Bannersimple.vue';
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
import global from "@/assets/images/global.png";
import Alert from '../components/Alert.vue';
const accepted = ref(false);

function postuler() {
  alert("Merci de votre intérêt ! Veuillez remplir le formulaire de soumission.");
  // Ici tu peux ajouter une navigation vers le formulaire ou autre action
}
</script>

<style scoped>
/* Tout est géré par Tailwind, pas besoin de styles supplémentaires */
</style>
