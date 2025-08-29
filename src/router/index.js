import { createRouter, createWebHistory } from 'vue-router';
import IndexPage from '../pages/index.vue';
import LoginPage from '../pages/login.vue';
import LogadoPage from '../pages/logado.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: IndexPage,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
  },
  {
    path: '/logado',
    name: 'Logado',
    component: LogadoPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;