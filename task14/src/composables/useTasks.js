import { ref, watch } from 'vue'

const STORAGE_KEY = 'routing-tasks'

function loadTasks() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
        return []
    }
}

const tasks = ref(loadTasks())

watch(tasks, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

let nextId = tasks.value.length ? Math.max(...tasks.value.map(t => t.id)) + 1 : 1

export function useTasks() {
    function addTask(title) {
        tasks.value.push({ id: nextId++, title, completed: false })
    }

    function deleteTask(id) {
        tasks.value = tasks.value.filter(t => t.id !== Number(id))
    }

    function toggleTask(id) {
        const task = tasks.value.find(t => t.id === Number(id))
        if (task) task.completed = !task.completed
    }

    function getTask(id) {
        return tasks.value.find(t => t.id === Number(id))
    }

    return { tasks, addTask, deleteTask, toggleTask, getTask }
}
