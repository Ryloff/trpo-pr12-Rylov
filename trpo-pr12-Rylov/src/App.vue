<template>
  <div class="app-container">
    <h1>Менеджер задач</h1>

    <!-- Фильтры -->
    <FilterPanel 
      :filters="filters" 
      :currentFilter="currentFilter" 
      @change-filter="currentFilter = $event" 
    />

    <!-- Состояния интерфейса через v-if -->
    <div v-if="loading" class="state-message loading">Загрузка...</div>
    
    <div v-else-if="error" class="state-message error">
      Ошибка: {{ error }}
    </div>
    
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет задач по выбранному фильтру.
    </div>
    
    <div v-else class="state-message success">
      <p>Найдено задач: {{ visibleItems.length }}</p>
      <!-- Список задач -->
      <ItemList :items="visibleItems" @remove="removeItem" />
    </div>

    <!-- Форма добавления (Шаг 10) -->
    <div class="add-form">
      <h2>Добавить задачу</h2>
      <form @submit.prevent="addItem">
        <div class="form-group">
          <input 
            v-model="newItemTitle" 
            type="text" 
            placeholder="Название задачи" 
          />
          <span v-if="newItemError" class="error-text">{{ newItemError }}</span>
        </div>
        <div class="form-group">
          <select v-model="newItemStatus">
            <option value="new">Новая</option>
            <option value="doing">В работе</option>
            <option value="done">Готово</option>
          </select>
          <select v-model="newItemPriority">
            <option :value="1">Приоритет 1</option>
            <option :value="2">Приоритет 2</option>
            <option :value="3">Приоритет 3</option>
          </select>
        </div>
        <button type="submit">Добавить</button>
      </form>
    </div>
  </div>
</template>

<script>
// Импортируем данные из JSON (локальный модуль)
import itemsData from './data/items.json';
import filtersData from './data/filters.json';
import ItemList from './components/ItemList.vue';
import FilterPanel from './components/FilterPanel.vue';

export default {
  name: 'App',
  components: {
    ItemList,
    FilterPanel
  },
  data() {
    return {
      // Состояние данных
      items: [...itemsData], // Копируем, чтобы не мутировать оригинал
      filters: [...filtersData],
      currentFilter: 'all',
      
      // Состояния интерфейса
      loading: false, // Для ручной проверки можно ставить true
      error: null,    // Для ручной проверки можно ставить 'Test error'
      
      // Поля для формы добавления
      newItemTitle: '',
      newItemError: null,
      newItemStatus: 'new',
      newItemPriority: 1
    };
  },
  computed: {
    // Производное состояние: отфильтрованный список
    visibleItems() {
      if (this.currentFilter === 'all') {
        return this.items;
      }
      return this.items.filter(item => item.status === this.currentFilter);
    }
  },
  methods: {
    // Удаление задачи
    removeItem(id) {
      this.items = this.items.filter(item => item.id !== id);
    },
    // Добавление задачи с минимальной валидацией
    addItem() {
      this.newItemError = null;
      if (!this.newItemTitle.trim()) {
        this.newItemError = 'Название задачи обязательно для заполнения';
        return;
      }

      const newItem = {
        id: Date.now(), // Генерируем уникальный id
        title: this.newItemTitle.trim(),
        status: this.newItemStatus,
        priority: this.newItemPriority
      };

      this.items.push(newItem);
      
      // Очищаем форму
      this.newItemTitle = '';
      this.newItemStatus = 'new';
      this.newItemPriority = 1;
    }
  },
  mounted() {
    console.log('Компонент App смонтирован. Данные загружены.');
    // Здесь можно эмулировать загрузку данных, если бы мы использовали fetch
  }
}
</script>

<style>
/* Базовые стили */
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}
.state-message {
  padding: 20px;
  margin: 20px 0;
  border-radius: 8px;
  text-align: center;
}
.state-message.loading { background: #e2e3e5; color: #383d41; }
.state-message.error { background: #f8d7da; color: #721c24; }
.state-message.empty { background: #fff3cd; color: #856404; }
.state-message.success { background: transparent; text-align: left; }

.add-form {
  margin-top: 40px;
  padding: 20px;
  background: #f1f1f1;
  border-radius: 8px;
}
.form-group {
  margin-bottom: 15px;
}
.form-group input, .form-group select {
  padding: 8px;
  margin-right: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.error-text {
  color: red;
  font-size: 12px;
  display: block;
  margin-top: 5px;
}
</style>
