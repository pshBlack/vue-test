<script setup>
import CardComponent from "./CardComponent.vue";

defineProps({
  items: Array,
});

const emit = defineEmits(["addToFavorite", "onClickCart"]);
</script>
<template>
  <div class="grid grid-cols-4 gap-8" v-auto-animate>
    <CardComponent
      v-for="item in items"
      :key="item.id"
      :id="item.id"
      :price="item.price"
      :title="item.title"
      :imgUrl="item.imageUrl"
      :isAdded="item.isAdded"
      :isFavorite="item.isFavorite"
      @ClickAdd="() => emit('onClickCart', item)"
      @ClickFavorite="() => emit('addToFavorite', item)"
    />
  </div>
</template>
