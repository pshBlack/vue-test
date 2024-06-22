<script setup>
import HeaderComponent from "./components/HeaderComponent.vue";

import DrawerComponent from "./components/DrawerComponent.vue";
import { ref, watch, provide, computed } from "vue";
import axios from "axios";

const cart = ref([]);

const drawerOpen = ref(false);

const onClickCart = (item) => {
  if (!item.isAdded) {
    addToCart(item);
  } else {
    removeFromCart(item);
  }
};

const closeDrawer = () => {
  drawerOpen.value = false;
};
const openDrawer = () => {
  drawerOpen.value = true;
};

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
      console.log(item);
      item.favoriteId = null;
    }
  } catch (e) {
    console.log(e);
  }
};

provide("favoriteActions", {
  addToFavorite,
});

const addToCart = (item) => {
  cart.value.push(item);
  item.isAdded = true;
};

const removeFromCart = (item) => {
  cart.value.splice(cart.value.indexOf(item), 1);
  item.isAdded = false;
};

const vatPrice = computed(() => {
  return Math.round(totalPrice.value * 0.2);
});

watch(
  cart,
  () => {
    localStorage.setItem("cart", JSON.stringify(cart.value));
  },
  { deep: true }
);

provide("cart", {
  cart,
  openDrawer,
  closeDrawer,
  addToCart,
  removeFromCart,
  onClickCart,
});

const totalPrice = computed(() => {
  return cart.value.reduce((acc, item) => acc + item.price, 0);
});
</script>
<template>
  <DrawerComponent
    v-if="drawerOpen"
    :totalPrice="totalPrice"
    :vatPrice="vatPrice"
  />

  <div class="bg-white w-4/5 m-auto rounded-xl shadow-xl mt-14">
    <HeaderComponent @open-drawer="openDrawer" :totalPrice="totalPrice" />
    <div class="p-10">
      <router-view></router-view>
    </div>
  </div>
</template>

<style scoped></style>
