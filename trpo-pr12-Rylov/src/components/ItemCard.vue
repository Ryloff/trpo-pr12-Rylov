<template>
  <div class="item-card">
    <div class="item-info">
      <h3>{{ item.title }}</h3>
      <p>Статус: <span :class="'status-' + item.status">{{ getStatusTitle(item.status) }}</span></p>
      <p>Приоритет: {{ item.priority }}</p>
    </div>
    <button @click="handleRemove" class="remove-btn">Удалить</button>
  </div>
</template>

<script>
export default {
  name: 'ItemCard',
  // Принимаем задачу через props
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  // Объявляем событие, которое будем отправлять наверх
  emits: ['remove'],
  methods: {
    handleRemove() {
      // Отправляем id удаляемой задачи наверх в App
      this.$emit('remove', this.item.id);
    },
    getStatusTitle(status) {
      // Вспомогательный метод для красивого вывода статуса
      const map = {
        new: 'Новая',
        doing: 'В работе',
        done: 'Готово'
      };
      return map[status] || status;
    }
  }
}
</script>

<style scoped>
.item-card {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-info h3 {
  margin: 0 0 5px 0;
}
.item-info p {
  margin: 2px 0;
  font-size: 14px;
  color: #555;
}
.remove-btn {
  background-color: #ff4d4f;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}
.remove-btn:hover {
  background-color: #d9363e;
}
</style>