<template>
    <Teleport to="body">
        <div v-if="visible" class="overlay" @click.self="emit('cancel')">
            <div class="popup">
                <slot />
                <div class="popup-actions">
                    <button class="btn-cancel" @click="emit('cancel')">No, cancel!</button>
                    <button class="btn-confirm" @click="emit('confirm')">Yes, delete it!</button>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
defineProps({ visible: Boolean });
const emit = defineEmits(['confirm', 'cancel']);
</script>

<style scoped>
.overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}
.popup {
    background: #fff;
    border-radius: 8px;
    padding: 40px 32px 28px;
    min-width: 320px;
    text-align: center;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
}
.popup-actions {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 24px;
}
.btn-cancel {
    padding: 10px 24px;
    background: #aaa;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
}
.btn-confirm {
    padding: 10px 24px;
    background: #2196f3;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
}
</style>
