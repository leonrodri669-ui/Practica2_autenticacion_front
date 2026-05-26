<script setup>
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const logout = async () => {

    await auth.logout()

    location.href = '/login'
}
</script>

<template>

<div>

    <h1>Dashboard</h1>

    <p>Bienvenido {{ auth.user?.name }}</p>

    <button @click="logout">
        Cerrar sesión
    </button>

</div>

</template>
