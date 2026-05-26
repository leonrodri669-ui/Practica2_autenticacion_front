<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const form = ref({
    email: '',
    password: ''
})

const login = async () => {

    try {

        await auth.login(form.value)

        router.push('/dashboard')

    } catch {

        alert('Credenciales incorrectas')
    }
}
</script>

<template>

<div>

    <h1>Login</h1>

    <input v-model="form.email" placeholder="Email">

    <input
        v-model="form.password"
        type="password"
        placeholder="Password"
    >

    <button @click="login">
        Iniciar sesión
    </button>

</div>

</template>