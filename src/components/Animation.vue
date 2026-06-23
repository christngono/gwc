<template>
  <div v-if="showAnimation" class=" fixed inset-0flex items-center justify-center bg-black">
    <img
      src="/afrologo.png"
      alt="Logo Afro"
      class="animate-beat h-40 w-50"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const showAnimation = ref(true); // État pour contrôler l'affichage de l'animation
const router = useRouter();

// Gestion de l'animation et redirection
setTimeout(() => {
  showAnimation.value = false; // Cache l'animation
  router.push("/"); // Redirige vers la page d'accueil
}, 5000); // Durée de l'animation en millisecondes
</script>

<style>
/* Animation de battement */
@keyframes beat {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

.animate-beat {
  animation: beat 1.5s ease-in-out infinite;
}
</style>