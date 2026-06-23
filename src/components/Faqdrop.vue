<template>
  <section class="bg-gray-50 py-10 px-4">
    <!-- Titre et introduction -->
    <div class="max-w-2xl mx-auto text-center mb-8">
      <h2 class="text-3xl font-bold text-gray-800 mb-4">Foire aux Questions</h2>
      <p class="text-gray-600">
        Retrouvez ici les réponses aux questions que nos candidats se posent souvent à propos des démarches d'immigration et de travail à l'étranger.
      </p>
    </div>

    <!-- FAQ List -->
    <div class="max-w-2xl mx-auto space-y-4">
      <div
        v-for="(item, index) in faqList"
        :key="index"
        class="bg-white rounded-lg shadow"
      >
        <!-- Question -->
        <button
          @click="toggle(index)"
          class="flex justify-between items-center w-full px-6 py-4 text-left text-gray-800 font-semibold focus:outline-none"
        >
          <span>{{ item.question }}</span>
          <svg
            :class="{'transform rotate-180': activeIndex === index}"
            class="w-5 h-5 text-gray-500 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <!-- Réponse -->
        <transition name="fade">
          <div
            v-if="activeIndex === index"
            class="px-6 pb-4 text-gray-600"
          >
            {{ item.answer }}
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Liste des questions/réponses
const faqList = ref([
  {
    question: "Le programme est-il vraiment gratuit ?",
    answer:
      "Oui. Notre programme est subventionné par des partenaires sérieux. Vous ne payez que certains frais administratifs si vous êtes présélectionné."
  },
  {
    question: "Puis-je postuler même si je n’ai pas de diplôme ?",
    answer:
      "Oui. L’important est d’avoir de l’expérience ou de correspondre à un des métiers recherchés."
  },
  {
    question: "Quels pays sont concernés ?",
    answer:
      "Nous couvrons une large gamme de destinations : Canada, Luxembourg, Irlande, Chine, Russie et bien d’autres."
  },
  {
    question: "Quels sont les délais pour partir ?",
    answer:
      "En moyenne, entre 6 et 12 mois selon le pays et le métier choisi."
  }
])

// Index actif pour l'accordéon
const activeIndex = ref(null)

// Fonction de toggle
const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
