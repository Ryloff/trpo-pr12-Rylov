<template>
  <div class="app-container">
    <h1>Менеджер задач (Аудит)</h1>

    <div class="controls">
      <input v-model="query" type="text" placeholder="Поиск..." class="search-input" />
      <FilterPanel 
        :currentFilter="currentFilter" 
        @change-filter="currentFilter = $event" 
      />
    </div>

    <div v-if="loading" class="state-message loading">Загрузка...</div>
    <div v-else-if="error" class="state-message error">Ошибка: {{ error }}</div>
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет элементов по выбранному фильтру.
    </div>
    
    <div v-else class="state-message success">
      <p>Найдено элементов: {{ visibleItems.length }}</p>
      <ItemList 
        :items="visibleItems" 
        @remove="removeItem" 
        @toggle="toggleItem" 
      />
    </div>
    <!-- Форма добавления осталась без изменений -->
    <div class="add-form">
      <!-- ... код формы из работы 13 ... -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import itemsData from './data/broken_items.json'; // Подключаем файл с ошибками для проверки!
import { useItems } from './composables/useItems';
import ItemList from './components/ItemList.vue';
import FilterPanel from './components/FilterPanel.vue';

const { 
  currentFilter, loading, error, query, visibleItems, removeItem, addItem, items 
} = useItems([...itemsData]);

// Исправление B02: Логика переключения статуса живет в App, а не в ItemCard
const toggleItem = (id) => {
  const item = items.value.find(i => i.id === id);
  if (item) {
    item.active = !item.active;
  }
};

// ... логика формы ...
</script>
