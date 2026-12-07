<template>
  <div class="filter-panel">
    <button 
      v-for="filter in filters" 
      :key="filter.id"
      :class="{ active: currentFilter === filter.id }"
      @click="$emit('change-filter', filter.id)"
    >
      {{ filter.title }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'FilterPanel',
  props: {
    filters: {
      type: Array,
      required: true
    },
    currentFilter: {
      type: String,
      required: true
    }
  },
  emits: ['change-filter']
}
</script>

<style scoped>
.filter-panel {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.filter-panel button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  background: #f9f9f9;
  cursor: pointer;
  border-radius: 4px;
}
.filter-panel button.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}
</style>