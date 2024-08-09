<template>
  <v-layout full-height v-scroll="onScroll">
    <header-component />
    <v-main>
      <router-view />
      <to-back-button :is-show="offsetTop" />
    </v-main>
  </v-layout>
</template>

<script setup>
  import { ref } from "vue";
  import HeaderComponent from '@/components/Header/HeaderComponent.vue';
  import ToBackButton from "@/components/ToBackButton.vue";

const offsetTop = ref(0);
function onScroll(e) {
  console.log(window.navigator.userAgent);
  offsetTop.value = e.target?.scrollingElement?.scrollTop >= 100;
}
</script>


<style lang="scss">
html {
  min-height: 100%;
}
.body {
  min-height: 100%;
  background: rgb(255,255,255);
  background: -moz-linear-gradient(162deg, rgba(255,255,255,1) 25%, rgba(194,27,67,1) 53%, rgba(255,46,0,1) 80%);
  background: -webkit-linear-gradient(162deg, rgba(255,255,255,1) 25%, rgba(194,27,67,1) 53%, rgba(255,46,0,1) 80%);
  background: linear-gradient(162deg, rgba(255,255,255,1) 25%, rgba(194,27,67,1) 53%, rgba(255,46,0,1) 80%);
  filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#ffffff",endColorstr="#ff2e00",GradientType=1);
  background-repeat: no-repeat;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  padding-bottom: 50px;
}

ul {
  padding-left: 20px;
}

.nav {
  a {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>
