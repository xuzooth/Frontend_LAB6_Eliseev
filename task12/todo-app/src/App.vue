<template>
    <div class="app">
        <TodoList />
        <Teleport to="body">
            <div></div>
        </Teleport>
    </div>
</template>

<script setup>
import TodoList from './components/TodoList.vue';
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background: #f5f5f5; }
.app { max-width: 600px; margin: 40px auto; padding: 0 16px; }
</style>
