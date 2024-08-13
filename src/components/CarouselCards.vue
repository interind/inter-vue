<template>
  <v-carousel
    v-show="list?.length"
    :show-arrows="false"
    height="400"
    cycle
    hide-delimiter-background
  >
    <v-carousel-item
      v-for="(item, index) in list"
      :key="index"
      :src="item.link"
      :alt="item.alt"
      transition
      cover
    ></v-carousel-item>
  </v-carousel>
</template>

<script setup>

 defineProps({
  list: []
});

</script>

<style lang="scss">
</style>