<template>
       <Alert/>
       <Navbar/>
       <BannerSlide/>
   <div class="md:px-12">
     <Cardstat/>
     <Postule/>
     <Presentation/>
     <Procedurevisa/>
     <!-- <Step class=""/> -->
     <Partenaire/>
     <Country/>
     
    </div>
    <BannerServiceContact/>
     <Footer/>
     <!-- <Banner id="Accueil"/>
     <Service id="service"/>
     <Competences id="expertise"/>
     <block-right id="apropos"/>
     <block-left/> -->
     <!-- <contact id="contact"/> -->
     <!-- <Logoslide/> -->
     <!-- <Footer/> -->
     <!-- <bottom-new/> -->
  
</template>

<script setup>
import Competences from '@/components/Competences.vue';
import BlockRight from '@/components/BlockRight.vue';
import BlockLeft from '@/components/BlockLeft.vue';
import Service from '@/components/Service.vue';
import Banner from '@/components/Banner.vue';
import Postule from '../components/Postule.vue';
import Navbar from '@/components/Navbar.vue';
import Contact from '@/components/Contact.vue'; 
import Logoslide from '@/components/Logoslide.vue';
import Country from '@/components/Country.vue';
import Footer from '@/components/Footer.vue';
import Alert from '../components/Alert.vue';
import BottomNew from '@/components/BottomNew.vue';
import BannerSlide from '@/components/BannerSlide.vue';
import Step from '@/components/Step.vue';
import Presentation from '../components/Presentation.vue';
import Cardstat from '../components/Cardstat.vue';
import Partenaire from '../components/Partenaire.vue';
import Procedurevisa from '../components/Procedurevisa.vue';
import BannerServiceContact from '../components/BannerServiceContact.vue';

</script>
<style lang="scss" scoped>

</style>