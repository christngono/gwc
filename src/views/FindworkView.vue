<template>
    <Alert/>
     <Navbar/>
     <!-- <Bannersimple :image="bannerImage"  title="Trouver un emploi"/> -->
     <BannerOne/>
     <Filtre/>
     <BannerServiceContact/>
     <Footer/>
</template>

<script setup>
import Footer from '../components/Footer.vue';
import BannerServiceContact from '../components/BannerServiceContact.vue';
import BannerOne from '../components/BannerOne.vue';
import Bannersimple from '../components/Bannersimple.vue';
import Navbar from '@/components/Navbar.vue';
import bannerImage from '@/assets/images/home.jpg'
import Alert from '../components/Alert.vue';
import Filtre from '../components/Filtre.vue';

</script>

<style scoped>
</style>
