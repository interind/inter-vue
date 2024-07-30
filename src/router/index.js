import { createRouter, createWebHashHistory } from 'vue-router';
import LayoutComponent from '@/components/Layout/LayoutComponent.vue';
import CardsView from '@/views/CardsView.vue';
import CardDetailView from '@/views/CardDetailView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: LayoutComponent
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
