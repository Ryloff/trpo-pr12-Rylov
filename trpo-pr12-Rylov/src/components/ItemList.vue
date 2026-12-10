<template>
  <div class="item-list">
    <ItemCard 
      v-for="(item, index) in items" 
      :key="item.id || index" 
      :item="item" 
      @remove="emit('remove', $event)" 
      @toggle="emit('toggle', $event)"
    />
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue';

defineProps({
  items: { type: Array, required: true }
});

const emit = defineEmits(['remove', 'toggle']);
</script>
