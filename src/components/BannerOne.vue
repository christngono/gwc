<script setup>
// Composant statique – pas besoin de JS ici.
</script>

<template>
  <div
    class="relative h-[70vh] max-w-screen-xl mx-auto font-sans shadow-xl overflow-hidden flex"
  >
    <!-- Image de fond -->
    <div class="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=2070&auto=format&fit=crop"
        alt="Image de personnes en réunion"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Bloc contenu -->
    <div
      class="relative z-10 bg-[rgba(6,2,61,0.9)] text-white flex justify-center items-center 
             w-full md:w-[47%] rounded-tr-[60%] rounded-br-[60%] scale-y-[1.5]"
    >
      <div class="text-center p-8">
        <h2 class="text-3xl sm:text-4xl md:text-5xl leading-tight mb-6 font-serif">
          <span class="font-bold">Prêt pour </span>
          <span class="italic block">
            évoluer<br />dans votre carrière ?
          </span>
        </h2>
       
      </div>
    </div>
  </div>
</template>
