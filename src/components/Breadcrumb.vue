<template>
  <nav class="text-sm py-4 px-4 font-medium mb-4" aria-label="Breadcrumb">
    <ol class="list-reset flex text-gray-600">
      <li v-for="(item, index) in items" :key="index" class="flex items-center">
        <router-link
          v-if="item.to"
          :to="item.to"
          class="hover:text-blue-600 transition-colors"
        >
          {{ item.label }}
        </router-link>
        <span v-else class="text-gray-900">{{ item.label }}</span>

        <span v-if="index < items.length - 1" class="mx-2">></span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { defineProps } from "vue";

const props = defineProps({
  items: {
    type: Array,
    required: true,
    // Chaque item: { label: 'Nom', to: '/chemin' } 
    // si to est absent => item courant / dernier élément
  },
});
</script>

<style scoped>
/* Optionnel : transition sur hover déjà gérée par Tailwind */
</style>
