<template>
  <div class="p-4 min-h-80">
    <!-- Titre principal -->
    <h1 class="text-4xl md:text-6xl font-bold text-center mb-8 pb-6">Nos services</h1>

    <!-- Embla Carousel -->
    <div class="embla" ref="emblaRef">
      <div class="embla__container">
        <div
          v-for="(service, index) in services"
          :key="index"
          class="embla__slide relative bg-cover bg-center rounded-lg border border-gray-400 cursor-pointer flex flex-col justify-center items-center"
          :style="{ backgroundImage: `url(${service.image})` }"
        >
          <div class="absolute inset-0 bg-black opacity-50 rounded-lg"></div>
          <h2 class="text-white text-lg font-semibold z-10">{{ service.title }}</h2>
          <button
            @click="openPopup(service)"
            class="z-10 mt-4 px-4 py-2 bg-[#EC0F8F] hover:bg-blue-600 text-white rounded"
          >
            Découvrir
          </button>
        </div>
      </div>
    </div>

    <!-- Boutons de navigation -->
    <div class="flex justify-between items-center mt-4">
      <button
        class="relative left-4 md:bottom-40 bottom:30 bg-[#EC0F8F] hover:bg-blue-600 text-white p-2 rounded-full"
        @click="prevSlide"
      >
        <i class="bi bi-caret-left"></i>
      </button>
      <button
        class="relative right-4 bottom:30 md:bottom-40 text-white bg-[#EC0F8F] hover:bg-blue-600 p-2 rounded-full"
        @click="nextSlide"
      >
        <i class="bi bi-caret-right"></i>
      </button>
    </div>

    <!-- Popup -->
    <div v-if="popupService" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div class="bg-white text-[#111111] p-6 rounded-lg shadow-lg text-center">
        <img :src="popupService.image" alt="Service Image" class="w-full h-40 object-cover rounded mb-4" />
        <h2 class="text-xl font-bold mb-4">{{ popupService.title }}</h2>
        <p class="text-lg font-light">{{ popupService.description }}</p>
        <button @click="closePopup" class="mt-4 px-4 py-2 bg-[#EC0F8F] hover:bg-blue-600 text-white rounded">Fermer</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import 'bootstrap-icons/font/bootstrap-icons.css';

import EmblaCarousel from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';

const services = [
  {
    title: "Intelligence artificielle",
    image: "/ia.jpg",
    description: "Découvrez nos solutions en intelligence artificielle pour optimiser vos opérations.",
  },
  {
    title: "Conception de site web & logiciels",
    image: "/website.jpg",
    description: "Nous créons des sites web et des applications sur mesure pour répondre à vos besoins spécifiques.",
  },
  {
    title: "Cybersécurité ",
    image: "/cybersecurite.jpg",
    description: "Protégez vos données et systèmes avec nos solutions de cybersécurité avancées.",
  },
  {
    title: "Stratégie marketing digital",
    image: "/marketing.jpg",
    description: "Développez votre présence en ligne avec nos stratégies de marketing digital.",
  },
  {
    title: "Gestions de projets",
    image: "/gestionprojets.jpg",
    description: "Des projets maîtrisés, des résultats exceptionnels. Notre approche en gestion de projets assure une planification stratégique et une exécution impeccable. Nous transformons vos objectifs en actions concrètes tout en respectant les délais et budgets. Faites équipe avec nous pour atteindre vos ambitions grâce à une méthodologie rigoureuse et adaptée à vos besoins.",
  },
  {
    title: "Création d'entreprise",
    image: "/creationentreprise.jpg",
    description: "Donnez vie à vos ambitions entrepreneuriales. Nous vous accompagnons pas à pas dans la création de votre entreprise, en vous proposant des solutions personnalisées, de la conception du projet à sa mise en œuvre. Avec nous, bâtissez une structure solide, optimisée pour le succès et prête à conquérir le marché.",
  },
   {
    title: "Conception graphique",
    image: "/creationgaphique.jpg",
    description: "Transformez vos idées en œuvres visuelles captivantes. Avec notre expertise en conception graphique, nous donnons vie à votre identité visuelle à travers des créations originales et impactantes. Que ce soit pour des logos, des supports marketing ou des designs numériques, chaque projet est pensé pour captiver, inspirer et communiquer efficacement votre message.",
  },
];

const popupService = ref(null);
const emblaRef = ref(null);
let emblaApi = null;

const openPopup = (service) => {
  popupService.value = service;
};

const closePopup = () => {
  popupService.value = null;
};

const prevSlide = () => {
  if (emblaApi) emblaApi.scrollPrev();
};

const nextSlide = () => {
  if (emblaApi) emblaApi.scrollNext();
};

onMounted(() => {
  emblaApi = EmblaCarousel(emblaRef.value, {
    loop: true,
    align: "start",
    plugins: [Autoplay({ delay: 3000, stopOnInteraction: false })],
  });
});
</script>

<style scoped>
.embla {
  overflow: hidden;
}
.embla__container {
  display: flex;
  gap: 1rem; /* Espacement entre les cartes */
}
.embla__slide {
  flex: 0 0 calc(33.333% - 1rem); /* 3 cartes visibles */
  margin-right: 1rem;
  min-width: 0;
  position: relative;
  height: 300px; /* Hauteur par défaut */
}

@media (max-width: 768px) {
  
  .embla__slide {
    flex: 0 0 calc(50% - 0.5rem); /* Deux cartes visibles en mobile */
    height: auto; /* Ajuste la hauteur automatiquement */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1rem; /* Ajoute un peu de padding pour l'espacement */
  }

  .embla__slide h2 {
    font-size: 1rem; /* Ajuste la taille du texte pour mobile */
    margin-bottom: 0.5rem;
  }
}

.embla__slide h2,
.embla__slide button {
  position: relative;
  z-index: 10;
}

.embla__slide div {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

button i {
  font-size: 1.5rem;
}
</style>
