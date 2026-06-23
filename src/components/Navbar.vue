<template>
  <nav class="bg-white shadow w-full">
    <div class="container mx-auto flex flex-wrap justify-between items-center py-4 px-6">
      <!-- Logo -->
      <img src="../assets/images/logobwc.png" alt="Afro Logo" class="h-12">

      <!-- Hamburger Button -->
      <button 
        @click="toggleMenu" 
        class="md:hidden text-gray-700 focus:outline-none">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M3 5h14a1 1 0 010 2H3a1 1 0 010-2zm0 6h14a1 1 0 010 2H3a1 1 0 010-2zm0 6h14a1 1 0 010 2H3a1 1 0 010-2z" clip-rule="evenodd" />
        </svg>
      </button>

      <!-- Menu -->
      <ul :class="{'hidden': !isMenuOpen, 'flex': isMenuOpen}" 
          class="w-full md:w-auto md:flex flex-col md:flex-row space-y-6 md:space-y-0 space-x-6 items-start md:items-center py-6 md:py-0 md:mt-4">
        
        <li><router-link to="/" class="linkabc px-2 hover:text-blue-600">Accueil</router-link></li>
        <li><router-link to="/trouverunemploit" class="linkabc px-2 hover:text-blue-600">Trouver un emploi</router-link></li>
        <li><router-link to="/obtenirvisa" class="linkabc px-2 hover:text-blue-600">Obtenir un visa</router-link></li>
        <li><router-link to="/faq" class="linkabc px-2 hover:text-blue-600">FAQ</router-link></li>
        <li><router-link to="/blog" class="linkabc px-2 hover:text-blue-600">Blog</router-link></li>

        <li class="py-2">
          <router-link to="/inscription" class="sm-my-2 px-6 py-2 rounded-full bg-[#014C70] hover:bg-[#007bbd] text-white font-semibold shadow hover:opacity-90 transition">
            Postuler maintenant
          </router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';

const isMenuOpen = ref(false);
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
</script>

<style>
.linkabc {
  color: #266482;
  font-weight: bold;
}
</style>
