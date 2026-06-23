 <template>  
  <Alert/>
     <Navbar/>
     <Bannersimple title="Obtenir un visa" :image="imagevisa"/>
</template>

<script setup>
import Bannersimple from '../components/Bannersimple.vue';
import Navbar from '@/components/Navbar.vue';
import imagevisa from "@/assets/images/visa.jpg";
import Alert from '../components/Alert.vue';

</script>

<style scoped>
</style>
