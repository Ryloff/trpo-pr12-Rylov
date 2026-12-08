<template>
  <div class="filter-panel">
    <button 
      :class="{ active: currentFilter === 'all' }"
      @click="emit('change-filter', 'all')"
    >
      Все
    </button>
    <button 
      :class="{ active: currentFilter === 'active' }"
      @click="emit('change-filter', 'active')"
    >
      Активные
    </button>
    <button 
      :class="{ active: currentFilter === 'inactive' }"
      @click="emit('change-filter', 'inactive')"
    >
      Неактивные
    </button>
  </div>
</template>

<script setup>
// Объявляем props и emits (замена Options API)
defineProps({
  currentFilter: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['change-filter']);
</script>

<style scoped>
.filter-panel { display: flex; gap: 10px; margin-bottom: 20px; }
.filter-panel button { padding: 8px 16px; border: 1px solid #ccc; background: #f9f9f9; cursor: pointer; border-radius: 4px; }
.filter-panel button.active { background: #007bff; color: white; border-color: #007bff; }
</style>