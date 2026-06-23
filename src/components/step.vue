<template>
   <div class='flex justify-center'>
   <div class="max-w-4xl mx-auto py-10 px-4">
        <h2 class="text-2xl md:text-3xl font-bold text-center mb-10">
            Procédure du visa travailleur
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6 ">
            <div
            v-for="(step, idx) in steps"
            :key="idx"
            class="flex flex-col items-center bg-white rounded-xl shadow-md p-6 border-t-4"
            :class="step.color"
            >
            <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-xl font-bold mb-4">
                {{ idx + 1 }}
            </div>
            <h3 class="text-lg font-semibold text-center mb-2">{{ step.title }}</h3>
            <p class="text-gray-500 text-center text-sm">{{ step.desc }}</p>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
const steps = [
    {
        title: "Inscription et envoi son CV",
        desc: "Déposez votre candidature et envoyez votre CV.",
        color: "border-blue-500"
    },
    {
        title: "Étude des dossiers et présélection",
        desc: "Analyse et sélection des meilleurs profils.",
        color: "border-green-500"
    },
    {
        title: "Entretiens",
        desc: "Passez les entretiens de sélection.",
        color: "border-yellow-500"
    },
    {
        title: "Signature de la convention",
        desc: "Signez la convention de collaboration.",
        color: "border-purple-500"
    },
    {
        title: "Démarrage de la procédure de visa",
        desc: "Lancement officiel de la procédure de visa.",
        color: "border-pink-500"
    }
];
</script>

<style scoped>
/* Optionnel : Ajoutez des styles personnalisés ici */
</style>