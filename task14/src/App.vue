<template>
    <div>
        <nav class="topnav">
            <RouterLink to="/">Все задачи</RouterLink>
            <RouterLink to="/add">Добавить</RouterLink>
            <RouterLink to="/about">О нас</RouterLink>
        </nav>
        <div class="content">
            <RouterView />
        </div>
    </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background: #f5f5f5; }
.topnav { background: #2196f3; padding: 14px 24px; display: flex; gap: 24px; }
.topnav a { color: #fff; text-decoration: none; font-size: 15px; }
.topnav a:hover { text-decoration: underline; }
.topnav a.router-link-exact-active { font-weight: bold; border-bottom: 2px solid #fff; }
.content { max-width: 600px; margin: 32px auto; padding: 0 16px; }
</style>
