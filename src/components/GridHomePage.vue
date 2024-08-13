<template>
  <section class="flex-home">
    <v-card
      class="title-card"
      max-width="350"
      :elevation="10"
      color="light-gray"
      :text="info.description"
    />
    <carousel-cards :list="info.carouselImages" />
    <div class="grid-home">
      <v-card
        v-for="{ description, title, id, img } in info.products"
        class="grid-home__card"
        color="light-gray"
        :key="id"
        :image="img"
        :subtitle="title"
        :text="description"
        @click="$router.push(`cards/${id}`)"
        link
      >
        <template v-slot:actions>
          <v-btn
            append-icon="mdi-chevron-right"
            color="red-lighten-2"
            text="подробнее"
            variant="outlined"
            block
          ></v-btn>
        </template>
      </v-card>
    </div>
  </section>
</template>

<script setup>
import CarouselCards from "@/components/CarouselCards.vue";
import info from "@/data/home";

</script>

<style lang="scss" scoped>
.flex-home {
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.title-card {
  min-width: 80%;
  margin: 0 auto;
  background: rgb(255, 255, 255);
  background: -moz-linear-gradient(
    162deg,
    rgba(255, 255, 255, 1) 25%,
    rgb(241, 134, 159) 53%,
    rgba(255, 46, 0, 0.7) 80%
  );
  background: -webkit-linear-gradient(
    162deg,
    rgba(255, 255, 255, 1) 25%,
    rgb(241, 134, 159) 53%,
    rgba(255, 46, 0, 0.7) 80%
  );
  background: linear-gradient(
    162deg,
    rgba(255, 255, 255, 1) 25%,
    rgb(241, 134, 159) 53%,
    rgba(255, 46, 0, 0.7) 80%
  );
  text-align: center;
}

.grid-home {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  justify-items: center;
  align-items: stretch;
  grid-auto-rows: 1fr;
  gap: 50px;
  max-width: 1920px;
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;

  &__card,
  &__card:before,
  &__card:after {
    position: relative;
    box-sizing: border-box;
  }

  &__card {
    padding: 10px;
    border-radius: 0.7em;
    opacity: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: flex-start;
    gap: 20px;
    max-width: 500px;

    transition: all 0.4s cubic-bezier(0.33, 1, 0.68, 1);
    transition-property: background, transform, color, opacity;

    &:not(:empty):before {
      box-shadow: -2px 2px 8px 2px hsla(0, 0%, 0%, 0.2);
    }

    &:empty {
      opacity: 0.3;
    }

    &:before,
    &:after {
      content: "";
      position: absolute;
      border-radius: 0.7em;
      z-index: -1;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      transition: opacity 0.4s cubic-bezier(0.33, 1, 0.68, 1);
    }

    &:after {
      box-shadow: -20px 20px 12px 6px hsla(0, 0%, 0%, 0.2);
      opacity: 1;
    }
  }

  @media screen and (min-width: 2500px) {
    & {
      min-height: auto;
    }
  }

  /* --------- Card Animation ---------- */
  @media (hover: hover) {
    &__card {
      opacity: 0.8;
      &:after {
        box-shadow: -20px 20px 12px 6px hsla(0, 0%, 0%, 0.2);
        opacity: 0;
      }
    }

    &__card:not(:empty):hover,
    &__card:not(:empty):focus {
      z-index: 1;
      opacity: 1;
      transform: scale(0.98) rotateZ(-1deg);
      cursor: pointer;

      &:after {
        opacity: 1;
      }

      &:before {
        opacity: 0;
      }
    }
  }
}
</style>

