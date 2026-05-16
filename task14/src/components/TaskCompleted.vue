<template>
    <div class="card">
        <div class="icon">✓</div>
        <h1>Task status has been changed</h1>
        <RouterLink to="/" class="btn">← К списку</RouterLink>
    </div>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useTasks } from '../composables/useTasks'
import { onMounted } from 'vue'

const route = useRoute()
const { toggleTask } = useTasks()

onMounted(() => {
    toggleTask(route.params.id)
})
</script>

<style scoped>
.card { background: #fff; border-radius: 8px; padding: 40px 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); text-align: center; }
.icon { font-size: 48px; margin-bottom: 12px; color: #4caf50; }
h1 { margin-bottom: 20px; color: #4caf50; }
.btn { padding: 10px 24px; background: #2196f3; color: #fff; border-radius: 6px; text-decoration: none; }
</style>
