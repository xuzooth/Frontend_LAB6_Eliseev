<template>
    <div class="card">
        <h1>ToDo List (Pinia)</h1>
        <ul v-if="store.tasks.length">
            <li v-for="task in store.tasks" :key="task.id">
                <RouterLink :to="`/task/${task.id}`">
                    <span :class="{ done: task.completed }">{{ task.title }}</span>
                </RouterLink>
                <div class="actions">
                    <RouterLink :to="`/task/${task.id}/complete`" class="btn-complete">✓</RouterLink>
                    <RouterLink :to="`/task/${task.id}/delete`" class="btn-delete">✕</RouterLink>
                </div>
            </li>
        </ul>
        <p v-else class="empty">Нет задач. <RouterLink to="/add">Добавить</RouterLink></p>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
const store = useTaskStore()
</script>

<style scoped>
.card { background: #fff; border-radius: 8px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
h1 { margin-bottom: 20px; }
ul { list-style: none; }
li { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #eee; }
li a { text-decoration: none; color: #333; }
span.done { text-decoration: line-through; color: #aaa; }
.actions { display: flex; gap: 8px; }
.btn-complete { color: #4caf50; font-weight: bold; font-size: 18px; text-decoration: none; }
.btn-delete { color: #e53935; font-weight: bold; font-size: 18px; text-decoration: none; }
.empty { color: #888; }
</style>
