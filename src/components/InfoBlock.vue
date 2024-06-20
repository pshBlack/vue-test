<script setup>
defineProps({
  title: String,
  description: String,
  imageUrl: String,
});
</script>

<template>
  <div class="flex flex-col items-center text-center w-72 mx-auto mt-4">
    <img height="70" width="70" :src="imageUrl" />
    <h2 class="mt-4 text-2xl font-medium">{{ title }}</h2>
    <p class="text-slate-500 mt-2">{{ description }}</p>
  </div>
</template>
