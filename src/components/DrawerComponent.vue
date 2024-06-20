<script setup>
import DrawerHead from "./DrawerHead.vue";
import CartItemList from "./CartItemList.vue";
import InfoBlock from "./InfoBlock.vue";

defineProps({
  totalPrice: Number,
  vatPrice: Number,
  buttonDisabled: Boolean,
});
</script>
<template>
  <div class="fixed top-0 left-0 h-full w-full bg-black z-10 opacity-70"></div>
  <div
    class="bg-white w-96 h-full fixed top-0 right-0 z-20 p-10 overflow-scroll"
  >
    <div class="flex items-center gap-3">
      <DrawerHead />
    </div>
    <div class="flex h-full items-center justify-center" v-if="!totalPrice">
      <InfoBlock
        title="Empty"
        description="Všetko je smutne"
        imageUrl="/package-icon.png"
      />
    </div>
    <div class="grid grid-cols-1 gap-4 mt-4">
      <CartItemList />
    </div>
    <div class="mt-5" v-if="totalPrice">
      <div class="flex gap-2 my-7">
        <span>Итого:</span>
        <div class="flex-1 border-b border-dashed"></div>
        <b>{{ totalPrice }} грн</b>
      </div>
      <div class="flex gap-2">
        <span>Налог 5%:</span>
        <div class="flex-1 border-b border-dashed"></div>
        <b>{{ vatPrice }} грн</b>
      </div>
      <button
        @click="$emit('createOrder')"
        :disabled="buttonDisabled"
        class="cursor-pointer mt-10 w-full bg-green-500 text-white rounded-3xl disabled:bg-slate-300 p-3 mt-5 hover:bg-green-600 transition active:bg-green-700"
      >
        Оформить Заказ
      </button>
    </div>
  </div>
</template>
