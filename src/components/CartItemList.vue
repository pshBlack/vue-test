<template>
  <div class="grid grid-cols-1 gap-4" v-auto-animate>
    <CartItem
      v-for="item in cart"
      :key="item.id"
      :title="item.title"
      :price="item.price"
      :imgUrl="item.imageUrl"
      @remove-from-cart="() => removeFromCart(item)"
    />
  </div>
</template>

<script setup>
import { inject } from "vue";
import CartItem from "./CartItem.vue";
const { cart, removeFromCart } = inject("cart");
</script>
