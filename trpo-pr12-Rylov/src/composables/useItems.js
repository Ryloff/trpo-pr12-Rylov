import { ref, computed, onMounted } from 'vue';

export function useItems(initialData) {
  const items = ref(initialData || []);
  const currentFilter = ref('all');
  const loading = ref(false);
  const error = ref(null);
  const query = ref(''); // Добавим поиск, чтобы проверить производительность на 1000 элементов

  onMounted(() => {
    console.log('Composable useItems инициализирован');
  });

  // Оптимизация: Фильтрация и поиск вынесены в computed (Исправление B01)
  const visibleItems = computed(() => {
    if (!items.value || items.value.length === 0) return [];

    return items.value.filter(item => {
      // B04: Безопасная проверка (если title === null, используем пустую строку)
      const safeTitle = item.title || '';
      const matchesQuery = safeTitle.toLowerCase().includes(query.value.toLowerCase());

      if (!matchesQuery) return false;

      if (currentFilter.value === 'all') return true;
      if (currentFilter.value === 'active') return item.active === true;
      if (currentFilter.value === 'inactive') return !item.active;
      return true;
    });
  });

  const removeItem = (id) => {
    items.value = items.value.filter(item => item.id !== id);
  };

  const addItem = (newItem) => {
    items.value.push(newItem);
  };

  return {
    items, currentFilter, loading, error, query, visibleItems, removeItem, addItem
  };
}