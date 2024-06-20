<script setup>
defineProps({
  totalPrice: Number,
});
</script>
<template>
  <header class="flex justify-between border-b border-slate-300 px-8 py-8">
    <router-link to="/"
      ><div class="flex items-center gap-4">
        <img src="/logo.png" alt="logo" class="w-10" />
        <div>
          <h2 class="text-xl font-bold uppercase">Vue Sneakers</h2>
          <p class="text-slate-500">Магазин лучших кроссовок</p>
        </div>
      </div>
    </router-link>
    <ul class="flex justify-between items-center gap-10">
      <li
        class="flex items-center gap-3 text-slate-500 hover:text-black cursor-pointer"
        @click="$emit('openDrawer')"
      >
        <img src="/cart.svg" alt="card" />
        <b>{{ totalPrice }} грн</b>
      </li>
      <router-link to="/favorites">
        <li
          class="flex items-center gap-3 text-slate-500 hover:text-black cursor-pointer"
        >
          <img src="/heart.svg" alt="card" />
          <span>Закладки</span>
        </li>
      </router-link>
      <li
        class="flex items-center gap-3 text-slate-500 hover:text-black cursor-pointer"
      >
        <img src="/profile.svg" alt="card" />
        <span>Профиль</span>
      </li>
    </ul>
  </header>
</template>

<style></style>
