<template>
  <div class="flex">
    <h2>{{ productsCards?.title }}</h2>
    <div class="grid">
      <card-component
        v-for="(card, index) in productsCards?.cards"
        :key="index"
        :card="card"
      />
    </div>
  </div>
</template>

<script setup>

import { onBeforeMount, ref, watch } from 'vue';
import info from '@/data/home';
import { useRoute, useRouter } from 'vue-router';
import CardComponent from '@/components/Card/CardComponent.vue';
const route = useRoute();
const router = useRouter();
const { products } = info;
const productsCards = ref({});

onBeforeMount(() => {
  productsCards.value = products.find(({ id }) => id === +route.params.id) || {};
  if (!productsCards.value?.id) {
    router.push('/');
  }
});

watch(
  () => route.params.id,
  newId => {
    console.log(newId);
    productsCards.value = products.find(({ id }) => id === +route.params.id) || {};

    if (!productsCards.value?.id) {
      router.push('/');
    }
  }
);

</script>

<style lang="scss" scoped>
  .flex {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 10px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 400px));
    justify-content: space-around;
    gap: 10px 20px;
  }
</style>