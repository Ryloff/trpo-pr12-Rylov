import { describe, it, expect } from 'vitest';
import { useItems } from './useItems';

describe('useItems Composable', () => {
  it('безопасно обрабатывает элементы без title (B04)', () => {
    const brokenData = [{ id: 1, active: true }, { id: 2, title: null, active: true }];
    const { visibleItems } = useItems(brokenData);
    // Проверяем, что фильтрация не падает с ошибкой
    expect(visibleItems.value.length).toBe(2);
  });

  it('фильтрует по активности', () => {
    const data = [{ id: 1, title: 'A', active: true }, { id: 2, title: 'B', active: false }];
    const { visibleItems, currentFilter } = useItems(data);
    
    currentFilter.value = 'active';
    expect(visibleItems.value.length).toBe(1);
    expect(visibleItems.value[0].title).toBe('A');
  });

  it('корректно удаляет элемент', () => {
    const data = [{ id: 1, title: 'A' }, { id: 2, title: 'B' }];
    const { items, removeItem } = useItems(data);
    
    removeItem(1);
    expect(items.value.length).toBe(1);
    expect(items.value[0].id).toBe(2);
  });
});