<template>
  <div class="max-w-7xl mx-auto px-4 py-8 grid gap-8 md:grid-cols-3">
    <Card
      image="./banniere1.PNG"
      title="Recrutement massif : 500 000 travailleurs recherchés !"
      date="Date limite: 15 septembre 2025"
      buttonText="Postuler maintenant"
      @apply="handleApply('500 000 travailleurs')"
    />
    <Card
      image="./banniere3.jpg"
      title="Opportunité exclusive : 10 000 soldats recrutés en Russie"
      date="Date limite: 15 septembre 2025"
      buttonText="Postuler maintenant"
      @apply="handleApply('10 000 soldats')"
    />
    <Card
      image="./banniere2.jpg"
      title="Travaillez au Luxembourg : 30 000 postes à pourvoir !"
      date="Date limite: 15 septembre 2025"
      buttonText="Postuler maintenant"
      @apply="handleApply('30 000 postes Luxembourg')"
    />
  </div>
</template>

<script setup>
import Card from './Cardpostule.vue'

function handleApply(program) {
  alert(`Vous avez postulé pour : ${program}`)
}
</script>
