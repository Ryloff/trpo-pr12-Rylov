<template>
  <div class="item-list">
    <!-- Используем v-for с устойчивым key по id -->
    <ItemCard 
      v-for="task in items" 
      :key="task.id" 
      :item="task" 
      @remove="$emit('remove', $event)" 
    />
  </div>
</template>

<script>
import ItemCard from './ItemCard.vue';

export default {
  name: 'ItemList',
  components: { ItemCard },
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  emits: ['remove']
}
</script>