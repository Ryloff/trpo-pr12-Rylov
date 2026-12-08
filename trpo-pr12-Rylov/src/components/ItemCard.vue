<template>
  <div class="item-card">
    <div class="item-info">
      <h3>{{ item.title }}</h3>
      <!-- Обработка edge case: item.active может быть undefined -->
      <p>
        Статус: 
        <span v-if="item.active === true" style="color: green;">Активен</span>
        <span v-else-if="item.active === false" style="color: red;">Неактивен</span>
        <span v-else style="color: gray;">Неизвестно</span>
      </p>
    </div>
    <button @click="emit('remove', item.id)" class="remove-btn">Удалить</button>
  </div>
</template>

<script setup>
// Замена props
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
});

// Замена emits
const emit = defineEmits(['remove']);
</script>

<style scoped>
.item-card { border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
.item-info h3 { margin: 0 0 5px 0; }
.item-info p { margin: 2px 0; font-size: 14px; color: #555; }
.remove-btn { background-color: #ff4d4f; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; }
.remove-btn:hover { background-color: #d9363e; }
</style>