<template>
  <div class="item-card">
    <div class="item-info">
      <!-- B04: Если title null или отсутствует, выводим заглушку -->
      <h3>{{ item.title || 'Без названия' }}</h3>
      <p>
        Статус: 
        <span v-if="item.active === true" style="color: green;">Активен</span>
        <span v-else-if="item.active === false" style="color: red;">Неактивен</span>
        <span v-else style="color: gray;">Неизвестно</span>
      </p>
    </div>
    
    <!-- B02: Исправление мутации prop. Вместо изменения item.active напрямую, отправляем событие -->
    <div class="actions">
      <button @click="emit('toggle', item.id)" class="toggle-btn">
        Сменить статус
      </button>
      <button @click="emit('remove', item.id)" class="remove-btn">Удалить</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['remove', 'toggle']);
</script>

<style scoped>
.item-card { border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
.item-info h3 { margin: 0 0 5px 0; }
.item-info p { margin: 2px 0; font-size: 14px; color: #555; }
.actions { display: flex; gap: 5px; }
.toggle-btn { background-color: #17a2b8; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; }
.remove-btn { background-color: #ff4d4f; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; }
</style>