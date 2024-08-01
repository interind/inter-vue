import { createRouter, createWebHashHistory } from 'vue-router';
import CardsView from '@/views/CardsView.vue';
import CardDetailView from '@/views/CardDetailView.vue';
import GridHomePage from '@/components/GridHomePage/GridHomePage.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: GridHomePage
  },
  {
    path: '/cards',
    name: 'cards',
    component: CardsView
  },
  {
    path: '/cards/:cardName',
    name: 'cardID',
    component: CardDetailView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
