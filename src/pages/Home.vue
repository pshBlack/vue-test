<script setup>
import axios from "axios";
import CardList from "../components/CardList.vue";
import { inject, ref, reactive, watch, onMounted, provide } from "vue";

const items = ref([]);
const { cart, addToCart, removeFromCart } = inject("cart");
const onChangeSelect = (event) => {
  filters.sortBy = event.target.value;
};
const onChangeSearchItem = (event) => {
  filters.searchQuery = event.target.value;
};
const filters = reactive({
  sortBy: "title",
  searchQuery: "",
});

const onClickCart = (item) => {
  if (!item.isAdded) {
    addToCart(item);
  } else {
    removeFromCart(item);
  }
};

watch(
  cart,
  () => {
    items.value = items.value.map((item) => ({
      ...item,
      isAdded: cart.value.some((cartItem) => cartItem.id === item.id),
    }));
  },
  { deep: true }
);

onMounted(async () => {
  const localCart = localStorage.getItem("cart");
  cart.value = localCart ? JSON.parse(localCart) : [];

  await fetchItems();
  await fetchFavorites();
  items.value = items.value.map((item) => ({
    ...item,
    isAdded: cart.value.some((cartItem) => cartItem.id === item.id),
  }));
});

const fetchFavorites = async () => {
  try {
    const { data: favorites } = await axios.get(
      `https://06e10ab14caec01d.mokky.dev/favorites`
    );
    items.value = items.value.map((item) => {
      const favorite = favorites.find(
        (favorite) => favorite.item_id === item.id
      );

      if (!favorite) {
        return item;
      }
      return {
        ...item,
        isFavorite: true,
        favoriteId: favorite.id,
      };
    });
  } catch (e) {
    console.log(e);
  }
};

const fetchItems = async () => {
  try {
    const params = {
      sortBy: filters.sortBy,
    };

    if (filters.searchQuery) {
      params.title = `*${filters.searchQuery}*`;
    }

    const { data } = await axios.get(
      `https://06e10ab14caec01d.mokky.dev/items`,
      { params }
    );
    items.value = data.map((obj) => ({
      ...obj,
      isFavorite: false,
      favoriteId: null,
      isAdded: false,
    }));
  } catch (e) {
    console.log(e);
  }
};

watch(filters, fetchItems);

const addToFavorite = async (item) => {
  try {
    if (!item.isFavorite) {
      const obj = {
        item_id: item.id,
      };
      item.isFavorite = true;
      const { data } = await axios.post(
        `https://06e10ab14caec01d.mokky.dev/favorites`,
        obj
      );

      item.favoriteId = data.id;
    } else {
      item.isFavorite = false;
      await axios.delete(
        "https://06e10ab14caec01d.mokky.dev/favorites/" + item.favoriteId
      );
      item.favoriteId = null;
    }
  } catch (e) {
    console.log(e);
  }
};

provide("actions", {
  addToFavorite,
  addToCart,
});
</script>

<template>
  <div class="flex justify-between items-center">
    <h2 class="text-3xl font-bold mb-10">Все кроссовки</h2>
    <div class="flex gap-4">
      <select
        class="bg-white py-2 px-4 border border-slate-300 rounded-md outline-none"
        @change="onChangeSelect"
      >
        <option value="title">По названию</option>
        <option value="price">По цене(дешевле)</option>
        <option value="-price">По цене(дороже)</option>
      </select>

      <div class="relative">
        <img src="/search.svg" class="cursor-pointer absolute left-4 top-3" />
        <input
          @change="onChangeSearchItem"
          placeholder="Поиск..."
          class="border border-slate-300 rounded-md pl-10 py-1.5 p-3 w-96 outline-none focus:border-slate-500 transition"
        />
      </div>
    </div>
  </div>
  <div class="mt-10">
    <CardList
      :items="items"
      @add-to-favorite="addToFavorite"
      @on-click-cart="onClickCart"
    />
  </div>
</template>
