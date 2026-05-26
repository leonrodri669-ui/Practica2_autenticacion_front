import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import DashboardView from '../views/DashboardView.vue'

import { useAuthStore } from '../stores/auth'

const routes = [

    {
        path: '/',
        redirect: '/login'
    },

    {
        path: '/login',
        name: 'login',
        component: LoginView
    },

    {
        path: '/register',
        component: RegisterView
    },

    {
        path: '/dashboard',
        component: DashboardView,
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to) => {

    const auth = useAuthStore()

    if (to.meta.requiresAuth && !auth.isAuthenticated) {

        return { name: 'login' }
    }
})

export default router