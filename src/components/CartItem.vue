<script setup>
defineProps({
  title: String,
  id: Number,
  imgUrl: String,
  price: Number,
});

const emit = defineEmits(["removeFromCart"]);
</script>

<template>
  <div
    class="flex items-center w-full border border-slate-100 rounded-2xl p-4 gap-4"
  >
    <img :src="imgUrl" class="w-16" />
    <div class="flex flex-col justify-between">
      <p>{{ title }}</p>
      <div class="flex justify-between">
        <b>{{ price }}</b>
        <img
          src="/close.svg"
          alt=""
          class="absolute end-5 cursor-pointer hover:opacity-100 transition opacity-50"
          @click="$emit('removeFromCart')"
        />
      </div>
    </div>
  </div>
</template>
