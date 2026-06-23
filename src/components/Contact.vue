<template>
  <section class="py-16 px-8 bg-[#FFE2EB] flex justify-center items-center">
    <!-- Conteneur du formulaire -->
    <div class="container mx-auto max-w-3xl bg-white p-8 rounded-lg shadow-lg">
      <h2 class="text-4xl font-extrabold text-center text-gray-800 my-12">
        Demandez une estimation du projet
      </h2>
      <form class="grid grid-cols-1 my-4 gap-6">
        <!-- Champ Nom et Adresse -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="nom" class="block text-lg font-medium text-gray-700">Nom ou Société</label>
            <input
              type="text"
              id="nom"
              name="nom"
              placeholder="Entrez votre nom ou celui de votre société"
              class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label for="adresse" class="block text-lg font-medium text-gray-700">Adresse</label>
            <input
              type="text"
              id="adresse"
              name="adresse"
              placeholder="Entrez votre adresse"
              class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <!-- Champ Email et Téléphone -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="email" class="block text-lg font-medium text-gray-700">Email de Contact</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Entrez votre email"
              class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label for="phone" class="block text-lg font-medium text-gray-700">Numéro de Téléphone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Entrez votre numéro de téléphone"
              class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <!-- Champ Budget -->
        <div>
          <label for="budget" class="block text-lg font-medium text-gray-700">Budget</label>
          <input
            type="number"
            id="budget"
            name="budget"
            placeholder="Entrez votre budget"
            class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <!-- Champ Message -->
        <div>
          <label for="message" class="block text-lg font-medium text-gray-700">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Décrivez votre projet ou vos besoins"
            class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          ></textarea>
        </div>

        <!-- Upload -->
        <div>
          <label for="file" class="block text-lg font-medium text-gray-700">Upload un fichier</label>
          <input
            type="file"
            id="file"
            name="file"
            class="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <!-- Bouton Envoyer -->
        <div>
          <button
            type="submit"
            class="w-full bg-[#EC0F8F] text-white text-lg font-semibold py-4 rounded-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            Envoyer
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
// Aucune logique supplémentaire nécessaire.
</script>

<style>
/* Aucun style nécessaire grâce à TailwindCSS. */
</style>