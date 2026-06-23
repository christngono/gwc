<template>
  <section 
    class="relative w-full h-[400px] flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
  >
    <!-- Filtre dégradé -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20"></div>

    <!-- Texte centré -->
    <h1 class="relative text-4xl font-bold text-center">
      {{ title }}
    </h1>
  </section>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: 'Recrutement Internationale'
  }
})
</script>
