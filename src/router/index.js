import { createRouter, createWebHistory } from 'vue-router';

import AccueilPage from '../pages/AccueilPage.vue';
import MedocPage from '../pages/MedocPage.vue';

const routes = [
  { path: '/', component: AccueilPage },
  { path: '/medicaments', component: MedocPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
