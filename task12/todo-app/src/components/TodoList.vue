<template>
    <div class="todo">
        <h1>ToDo List</h1>
        <div class="add-row">
            <input v-model="newTask" placeholder="New Task" @keyup.enter="addTask" />
            <button @click="addTask" :disabled="loading">Add</button>
        </div>
        <div v-if="loading" class="loading">Загрузка...</div>
        <div v-if="error" class="error">{{ error }}</div>
        <ul>
            <li v-for="task in tasks" :key="task.id">
                <input
                    type="checkbox"
                    :checked="task.completed"
                    @change="toggleTask(task)"
                />
                <span :class="{ done: task.completed }">{{ task.title }}</span>
                <button class="del-btn" @click="askDelete(task)">🗑</button>
            </li>
        </ul>
    </div>

    <Popup :visible="!!taskToDelete" @confirm="confirmDelete" @cancel="taskToDelete = null">
        <div class="popup-icon">⚠</div>
        <h2>Delete?</h2>
        <p>Please ensure and then confirm!</p>
    </Popup>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import Popup from './Popup.vue';

const API = 'https://jsonplaceholder.typicode.com';

const tasks = ref([]);
const newTask = ref('');
const loading = ref(false);
const error = ref('');
const taskToDelete = ref(null);

const STORAGE_KEY = 'todo-tasks';

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.value));
}

watch(tasks, saveTasks, { deep: true });

onMounted(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        tasks.value = JSON.parse(saved);
    }
});

async function addTask() {
    const title = newTask.value.trim();
    if (!title) return;
    loading.value = true;
    error.value = '';
    try {
        const res = await fetch(`${API}/todos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, completed: false, userId: 1 })
        });
        if (!res.ok) throw new Error('Ошибка сети');
        const data = await res.json();
        tasks.value.push({ id: Date.now(), title: data.title, completed: false });
        newTask.value = '';
    } catch (e) {
        error.value = 'Не удалось добавить задачу';
    } finally {
        loading.value = false;
    }
}

async function toggleTask(task) {
    loading.value = true;
    error.value = '';
    try {
        const res = await fetch(`${API}/todos/1`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !task.completed })
        });
        if (!res.ok) throw new Error('Ошибка сети');
        task.completed = !task.completed;
    } catch (e) {
        error.value = 'Не удалось обновить задачу';
    } finally {
        loading.value = false;
    }
}

function askDelete(task) {
    taskToDelete.value = task;
}

async function confirmDelete() {
    const task = taskToDelete.value;
    taskToDelete.value = null;
    loading.value = true;
    error.value = '';
    try {
        const res = await fetch(`${API}/todos/1`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Ошибка сети');
        tasks.value = tasks.value.filter(t => t.id !== task.id);
    } catch (e) {
        error.value = 'Не удалось удалить задачу';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.todo { background: #fff; border-radius: 8px; padding: 28px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
h1 { margin-bottom: 20px; font-size: 24px; }
.add-row { display: flex; gap: 8px; margin-bottom: 20px; }
.add-row input { flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 15px; }
.add-row button { padding: 8px 20px; background: #2196f3; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 15px; }
.add-row button:disabled { background: #90caf9; cursor: not-allowed; }
ul { list-style: none; }
li { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #eee; }
li span { flex: 1; font-size: 15px; }
li span.done { text-decoration: line-through; color: #aaa; }
.del-btn { background: none; border: none; cursor: pointer; font-size: 18px; color: #e53935; }
.loading { color: #888; margin-bottom: 8px; }
.error { color: #e53935; margin-bottom: 8px; }
.popup-icon { font-size: 48px; color: #ff9800; margin-bottom: 12px; }
.popup-icon + h2 { font-size: 22px; margin-bottom: 8px; }
</style>
