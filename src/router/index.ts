import { createRouter, createWebHistory } from 'vue-router';
import HomeLayout from '../views/HomeLayout.vue';

const routes = [
  {
    path: '/',
    component: HomeLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/PasswordEmpty.vue')
      },
      {
        path: 'detail/:id',
        name: 'detail',
        component: () => import('../views/PasswordDetail.vue'),
        props: true
      }
    ]
  },
  {
    path: '/add',
    name: 'add',
    component: () => import('../views/AddView.vue')
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/SettingsView.vue')
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});