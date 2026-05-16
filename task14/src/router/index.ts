import { createRouter, createWebHistory } from 'vue-router'
import TaskList from '../components/TaskList.vue'
import TaskAdd from '../components/TaskAdd.vue'
import TaskDetail from '../components/TaskDetail.vue'
import TaskDeleted from '../components/TaskDeleted.vue'
import TaskCompleted from '../components/TaskCompleted.vue'
import AboutView from '../components/AboutView.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: TaskList },
        { path: '/add', component: TaskAdd },
        { path: '/task/:id', component: TaskDetail },
        { path: '/task/:id/delete', component: TaskDeleted },
        { path: '/task/:id/complete', component: TaskCompleted },
        { path: '/about', component: AboutView },
    ]
})

export default router
