<template>
  <v-app full-height v-scroll="onScroll" :style="body">
    <header-component />
    <v-main :style="{zIndex: 2, marginBottom: '40px'}">
      <router-view />
      <to-back-button :is-show="offsetTop" />
    </v-main>
  </v-app>
  <v-card class="body__image" :image="bg" />
</template>

<script setup>
import { ref } from "vue";
import HeaderComponent from "@/components/HeaderComponent.vue";
import ToBackButton from "@/components/ToBackButton.vue";
import bg from "@/assets/img/bg2.jpeg";

const offsetTop = ref(false);
function onScroll(e) {
  offsetTop.value = e.target?.scrollingElement?.scrollTop >= 100;
}

const body = {
  background:
    "linear-gradient(162deg, rgba(255,255,255,1) 25%, rgba(194,27,67,1) 53%, rgba(255,46,0,1) 80%)",
  filter:
    'progid:DXImageTransform.Microsoft.gradient(startColorstr="#ffffff",endColorstr="#ff2e00",GradientType=1)',
  backgroundRepeat: "no-repeat"
};
</script>


<style lang="scss" scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.body__image {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 0;
}
</style>
