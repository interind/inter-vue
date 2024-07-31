<template>
  <header-component />
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/cards">Cards</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view/>
</template>

<script setup>
import HeaderComponent from './components/Header/HeaderComponent.vue';

</script>


<style lang="scss">
html {
  min-height: 100%;
}
.body {
  min-height: 100%;
  background: -moz-linear-gradient(20deg, rgba(237,182,0,1) 0%, rgba(229,134,134,1) 50%, rgba(14,141,225,0.9685231041122269) 100%);
  background: -webkit-linear-gradient(20deg, rgba(237,182,0,1) 0%, rgba(229,134,134,1) 50%, rgba(14,141,225,0.9685231041122269) 100%);
  background: linear-gradient(20deg, rgba(237,182,0,1) 0%, rgba(229,134,134,1) 50%, rgba(14,141,225,0.9685231041122269) 100%);
  background-repeat: no-repeat;
  filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#edb600",endColorstr="#0e8de1",GradientType=1);
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

}

nav {
  display: flex;
  gap: 20px;
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>
