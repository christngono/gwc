<template>
  <footer 
    class="bg-[#014C70] text-white items-center py-10 relative bg-cover bg-center" >
    <!-- Overlay sombre pour lisibilité -->
 

    <!-- Contenu -->
     <div class="relative mx-auto grid grid-cols-1 md:grid-cols-3 items-center  gap-8 px-6 py-8 mx-auto">
  <!-- Navigation -->
  <div>
    <h4 class="text-lg font-bold mb-2">A propos de nous</h4>
    <ul class="text-sm space-y-2">
      <li><a href="/" class="hover:text-yellow-400">Trouver un emploi</a></li>
      <li><a href="/presentation" class="hover:text-yellow-400">Projet de voyage</a></li>
      <li><a href="/services" class="hover:text-yellow-400">Obtenir un visa</a></li>
       <li><a href="/contact" class="hover:text-yellow-400">Partenaires</a></li>
      <li><a href="/contact" class="hover:text-yellow-400">Contactez-nous</a></li>
    </ul>
  </div>

  <!-- Pays ciblés -->
  <div>
    <h4 class="text-lg font-bold mb-2">Pays Ciblés</h4>
    <ul class="text-sm space-y-2">
      <li>Italie</li>
      <li>Luxembourg</li>
      <li>Canada</li>
      <li>Irlande</li>
      <li>Russie</li>
       
    </ul>
  </div>

  <!-- Contact -->
  <div>
    <h4 class="text-lg font-bold mb-2">Contact</h4>
    <ul class="text-sm space-y-4">
      <li>Adresse : 65 Av. de la Gare, 1611 Gare Luxembourg</li>
      <li>Téléphone : +352 26 86 54</li>
      <li>Email : contact@globalworldconnect.com</li>
    </ul>
    <div class="flex  space-x-6 mt-4">
      <a href="#" aria-label="Facebook" class="social hover:text-blue-500"><i class="fab fa-facebook-f"></i></a>
      <a href="#" aria-label="Instagram" class="social hover:text-pink-500"><i class="fab fa-instagram"></i></a>
      <a href="#" aria-label="TikTok" class="social hover:text-white"><i class="fab fa-tiktok"></i></a>
    </div>
  </div>
</div>


    <!-- Bas du footer -->
    <div class="relative text-center mt-10 text-sm text-gray-400 border-t border-gray-700 pt-4">
      <div class="mb-2">
        <a href="/confidentialite" class="hover:text-yellow-400 mx-2">Confidentialité</a> | 
        <a href="/conditions" class="hover:text-yellow-400 mx-2">Conditions d’utilisation</a> |
                <a href="/conditions" class="hover:text-yellow-400 mx-2">Mentions légales</a>
      </div>
      &copy; 2025 global world Connect. Tous droits réservés.
    </div>
  </footer>
</template>

<script setup>

</script>
<style scoped>
.social{
   padding-right:20px;
}
</style>

<!-- Lien Font Awesome dans public/index.html -->
<!-- 
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
-->
