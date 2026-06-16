import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/views/layout/indexLayout.vue'),
      children: [
        {
          path: '',
          component: () => import('@/views/home/indexHome.vue'),
        },
        {
          path: '/category',
          component: () => import('@/views/Category/indexCategory.vue'),
        },
      ],
    },
    {
      path: '/login',
      component: () => import('@/views/login/indexLogin.vue'),
    },
  ],
})

export default router
