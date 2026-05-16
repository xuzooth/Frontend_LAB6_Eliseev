<template>
    <div class="card">
        <div v-if="task">
            <h1>Задача #{{ task.id }}</h1>
            <p class="title">{{ task.title }}</p>
            <p class="status">Статус: <b>{{ task.completed ? 'Выполнена' : 'Активна' }}</b></p>
            <div class="actions">
                <RouterLink :to="`/task/${task.id}/complete`" class="btn-complete">Изменить статус</RouterLink>
                <RouterLink :to="`/task/${task.id}/delete`" class="btn-delete">Удалить</RouterLink>
                <RouterLink to="/" class="btn-back">← Назад</RouterLink>
            </div>
        </div>
        <div v-else>
            <p>Задача не найдена.</p>
            <RouterLink to="/">← Назад</RouterLink>
        </div>
    </div>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import { computed } from 'vue'

const route = useRoute()
const store = useTaskStore()
const task = computed(() => store.getTask(route.params.id))
</script>

<style scoped>
.card { background: #fff; border-radius: 8px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
h1 { margin-bottom: 12px; }
.title { font-size: 18px; margin-bottom: 8px; }
.status { margin-bottom: 20px; color: #555; }
.actions { display: flex; gap: 12px; }
.btn-complete { padding: 8px 16px; background: #4caf50; color: #fff; border-radius: 6px; text-decoration: none; }
.btn-delete { padding: 8px 16px; background: #e53935; color: #fff; border-radius: 6px; text-decoration: none; }
.btn-back { padding: 8px 16px; background: #eee; color: #333; border-radius: 6px; text-decoration: none; }
</style>
