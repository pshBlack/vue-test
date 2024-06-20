<script setup>
defineProps({
  title: String,
  id: Number,
  imgUrl: String,
  price: Number,
  isFavorite: Boolean,
  isAdded: Boolean,
  onClickAdd: Function,
  onClickFavorite: Function,
});
</script>

<template>
  <div class="">
    <div
      class="bg-white relative border border-slate-100 rounded-3xl p-8 cursor-pointer hover:transform hover:scale-105 hover:shadow-2xl transition"
    >
      <img
        :src="!isFavorite ? '/like-1.svg' : '/like-2.svg'"
        alt="Like1"
        class="absolute top-8 left-8 z-index-20"
        @click="onClickFavorite"
      />
      <img :src="imgUrl" alt="Sneakers" />
      <p class="mt-2">{{ title }}</p>
      <div class="flex justify-between mt-5">
        <div class="flex flex-col">
          <span class="text-slate-500">Цена:</span>
          <b>{{ price }} грн</b>
        </div>
        <img
          :src="!isAdded ? '/plus.svg' : '/checked.svg'"
          @click="onClickAdd"
        />
      </div>
    </div>
  </div>
</template>
