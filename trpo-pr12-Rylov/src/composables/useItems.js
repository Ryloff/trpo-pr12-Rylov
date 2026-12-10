import { ref, computed, onMounted } from 'vue';

export function useItems(initialData) {
  const items = ref(initialData || []);
  const currentFilter = ref('all');
  const loading = ref(false);
  const error = ref(null);
  const query = ref(''); 

  onMounted(() => {
    console.log('Composable useItems инициализирован');
  });

  const visibleItems = computed(() => {
    if (!items.value || items.value.length === 0) return [];

    return items.value.filter(item => {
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
