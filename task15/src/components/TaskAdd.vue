<template>
    <div class="card">
        <h1>Добавить задачу</h1>
        <form @submit.prevent="submit">
            <input v-model="title" placeholder="Название задачи" />
            <button type="submit" :disabled="!title.trim()">Добавить</button>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const title = ref('')
const router = useRouter()
const store = useTaskStore()

function submit() {
    if (!title.value.trim()) return
    store.addTask(title.value.trim())
    router.push('/')
}
</script>

<style scoped>
.card { background: #fff; border-radius: 8px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
h1 { margin-bottom: 20px; }
form { display: flex; gap: 10px; }
input { flex: 1; padding: 9px 12px; border: 1px solid #ccc; border-radius: 6px; font-size: 15px; }
button { padding: 9px 20px; background: #7c4dff; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 15px; }
button:disabled { background: #b39ddb; cursor: not-allowed; }
</style>
