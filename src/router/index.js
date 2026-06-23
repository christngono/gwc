import { createRouter, createWebHistory } from 'vue-router';

// Définissez vos composants
import Home from '../views/HomeView.vue';
import About from '../views/AboutView.vue';
import FindworkView from '../views/findworkView.vue';
import GetvisaView from '../views/getvisaView.vue';
import RecrutementView from '../views/recrutementView.vue';
import FaqView from '../views/FaqView.vue';
import PostuleView from '../views/PostuleView.vue';
import CandidatView from '../views/CandidatView.vue';

const routes = [
  { 
    path: '/', 
    component: Home, 
    name: 'Home' 
},
  { 
    path: '/proposdenous', 
    component: About, 
    name: 'About' 
},
,
  { 
    path: '/trouverunemploit', 
    component: FindworkView, 
    name: 'Findwork' 
},
,
  { 
    path: '/obtenirvisa', 
    component: GetvisaView, 
    name: 'getvisa' 
},
,
  { 
    path: '/recrutement', 
    component: RecrutementView, 
    name: 'recrutement' 
},
,
  { 
    path: '/Faq', 
    component: FaqView, 
    name: 'Faq' 
},
  { 
    path: '/postule', 
    component: PostuleView, 
    name: 'postule' 
},
{ 
    path: '/candidat', 
    component: CandidatView, 
    name: 'candidat' 
},
];

const router = createRouter({
history: createWebHistory(import.meta.env.BASE_URL),
routes,
});

export default router;