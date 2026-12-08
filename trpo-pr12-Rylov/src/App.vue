<template>
  <div class="app-container">
    <h1>Менеджер задач (Composition API)</h1>

    <FilterPanel 
      :currentFilter="currentFilter" 
      @change-filter="currentFilter = $event" 
    />

    <div v-if="loading" class="state-message loading">Загрузка...</div>
    <div v-else-if="error" class="state-message error">Ошибка: {{ error }}</div>
    
    <!-- Edge case: пустой список -->
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет элементов по выбранному фильтру.
    </div>
    
    <div v-else class="state-message success">
      <p>Найдено элементов: {{ visibleItems.length }}</p>
      <ItemList :items="visibleItems" @remove="removeItem" />
    </div>

    <!-- Форма добавления -->
    <div class="add-form">
      <h2>Добавить элемент</h2>
      <form @submit.prevent="handleAdd">
        <div class="form-group">
          <input 
            v-model="newTitle" 
            type="text" 
            placeholder="Название элемента" 
          />
          <span v-if="formError" class="error-text">{{ formError }}</span>
        </div>
        <div class="form-group">
          <label>
            <input type="checkbox" v-model="newActive" /> Активный
          </label>
        </div>
        <button type="submit">Добавить</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import itemsData from './data/items.json';
import { useItems } from './composables/useItems';
import ItemList from './components/ItemList.vue';
import FilterPanel from './components/FilterPanel.vue';

// Подключаем наш composable
const { 
  currentFilter, 
  loading, 
  error, 
  visibleItems, 
  removeItem, 
  addItem 
} = useItems([...itemsData]);

// Локальное состояние для формы
const newTitle = ref('');
const newActive = ref(false);
const formError = ref(null);

// Обработка добавления
const handleAdd = () => {
  formError.value = null;
  if (!newTitle.value.trim()) {
    formError.value = 'Название обязательно для заполнения';
    return;
  }

  addItem({
    id: Date.now(),
    title: newTitle.value.trim(),
    active: newActive.value
  });

  // Очистка формы
  newTitle.value = '';
  newActive.value = false;
};
</script>

<style>
/* Оставляем стили из работы 12 */
.app-container { max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
.state-message { padding: 20px; margin: 20px 0; border-radius: 8px; text-align: center; }
.state-message.loading { background: #e2e3e5; color: #383d41; }
.state-message.error { background: #f8d7da; color: #721c24; }
.state-message.empty { background: #fff3cd; color: #856404; }
.state-message.success { background: transparent; text-align: left; }
.add-form { margin-top: 40px; padding: 20px; background: #f1f1f1; border-radius: 8px; }
.form-group { margin-bottom: 15px; }
.form-group input[type="text"] { padding: 8px; margin-right: 10px; border: 1px solid #ccc; border-radius: 4px; width: 70%; }
.error-text { color: red; font-size: 12px; display: block; margin-top: 5px; }
</style>
