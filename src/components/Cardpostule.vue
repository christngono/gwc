<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
    <div class="relative">
      <img :src="image" alt="" class="w-full h-48 object-cover" />
      <div class="absolute top-2 left-2 flex items-center space-x-2">
        <span class="bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded">Urgent</span>
        <span class="bg-blue-500 text-white text-xs font-semibold px-2 py-0.5 rounded">{{ date }}</span>
      </div>
    </div>
    <div class="p-4 flex flex-col flex-grow">
      <h3 class="text-lg font-bold mb-3 flex-grow">{{ title }}</h3>
      <button
        @click="$emit('apply')"
        class="mt-auto bg-[#014C70] hover:bg-[#007bbd] text-white font-semibold py-2 rounded-[30px]  transition-colors"
      >
        {{ buttonText }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  image: String,
  title: String,
  date: String,
  buttonText: String,
})

const emit = defineEmits(['apply'])
</script>
