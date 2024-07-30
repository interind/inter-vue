<template>
      <div class="grid">
      <card-component
        v-for="(card, index) in cards"
        :key="index"
        :card="card"
      />
    </div>
</template>

<script setup>
  import CardComponent from '@/components/Card/CardComponent.vue';
  const cards = [
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]},
      {title: "Название продукта", description: "Краткое описание продукта, минимальные характеристики", links: [{title: "гост", href: 'cards'}, {title: "ту", href: 'cards'}]}
    ];
</script>

<style lang="scss" scoped>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 700px));
    justify-content: space-around;
    gap: 10px 20px;
  }
</style>