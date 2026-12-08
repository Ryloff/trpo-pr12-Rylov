<template>
  <div class="item-list">
    <!-- key по id, как и требовалось -->
    <ItemCard 
      v-for="item in items" 
      :key="item.id" 
      :item="item" 
      @remove="emit('remove', $event)" 
    />
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue';

defineProps({
  items: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['remove']);
</script>