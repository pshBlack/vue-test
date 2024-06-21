<script setup>
import CardList from "@/components/CardList.vue";
import axios from "axios";
import { onMounted, ref, inject } from "vue";
const favorites = ref([]);
onMounted(async () => {
  try {
    const { data } = await axios.get(
      "https://06e10ab14caec01d.mokky.dev/favorites?_relations=items"
    );
    favorites.value = data.map((obj) => obj.item);
    favorites.value = favorites.value.map((item) => ({
      ...item,
      isFavorite: true,
    }));
    console.log(favorites);
  } catch (err) {
    console.log(err);
  }
});
const { addToFavorite } = inject("favoriteActions");
</script>

<template>
  <div v-if="favorites.length">
    <h1 class="mb-4">My Favorites</h1>
    <CardList
      :items="favorites"
      @add-to-favorite="addToFavorite"
      @on-click-cart="onClickCart"
    />
  </div>
  <div v-else>
    <div class="flex flex-col items-center h-96 justify-center">
      <img class="mb-4" width="75" height="75" src="/emoji-1.png" />
      <h1 class="">No favorites :(</h1>
    </div>
  </div>
</template>
