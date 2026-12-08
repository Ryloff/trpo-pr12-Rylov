import { ref, computed, onMounted } from 'vue';

export function useItems(initialData) {
  // 1. Состояния (замена data)
  const items = ref(initialData || []);
  const currentFilter = ref('all'); // 'all', 'active', 'inactive'
  const loading = ref(false);
  const error = ref(null);

  // 2. Жизненный цикл (замена mounted)
  onMounted(() => {
    console.log('Composable useItems инициализирован');
  });

  // 3. Вычисляемые свойства (замена computed)
  const visibleItems = computed(() => {
    // Обработка edge case: пустой список
    if (!items.value || items.value.length === 0) return [];

    return items.value.filter(item => {
      if (currentFilter.value === 'all') return true;
      if (currentFilter.value === 'active') return item.active === true;
      if (currentFilter.value === 'inactive') return !item.active || item.active === false;
      return true;
    });
  });

  // 4. Методы (замена methods)
  const removeItem = (id) => {
    items.value = items.value.filter(item => item.id !== id);
  };

  const addItem = (newItem) => {
    items.value.push(newItem);
  };

  // Composable должен возвращать состояние и операции, а не зависеть от HTML
  return {
    items,
    currentFilter,
    loading,
    error,
    visibleItems,
    removeItem,
    addItem
  };
}