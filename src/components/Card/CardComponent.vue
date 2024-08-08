<template>
  <div :class="styleCard.card">
    <div
      :class="styleCard.card__content"
      :style="{background: card?.color || '#fff', backgroundImage: `url(${card?.img || ''})`}"
    >
      <h2 :class="styleCard.card__title">
        {{ card?.title || "" }}
      </h2>
      <hr :class="styleCard.card__hr">
      <p :class="styleCard.card__paragraph">
        {{ card?.description || "" }}
      </p>
    </div>
    <div :class="styleCard.card__links">
      <router-link
        v-for="({title, href}, index) in card?.links"
        :key="`${title}${index}${card?.title}`"
        :class="styleCard.card__link"
        :to="`/${href}`"
        >
          {{ title }}
      </router-link>
    </div>
  </div>
</template>

<script setup>
import styleCard from './CardComponent.module.scss';
defineProps({
  card: {}
});
</script>