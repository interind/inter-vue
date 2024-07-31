<template>
  <v-layout>
    <header-component />
    <v-navigation-drawer
      :expand-on-hover="false"
      :rail="!$vuetify.display.mobile"
      location="right"
    >
      <v-list
        density="compact"
        nav
      >
        <v-list-item
          prepend-icon="mdi-view-dashboard"
          title="Home"
          value="home"
          @click="$router.push('/')"
        >
          <v-tooltip
            activator="parent"
            location="start"
          >
            Главная
          </v-tooltip>
        </v-list-item>
        <v-list-item
          prepend-icon="mdi-sale"
          class="text-red"
          title="Cards"
          value="cards"
          @click="$router.push('/cards')"
        >
          <v-tooltip
            activator="parent"
            location="start"
          >
            Товары
          </v-tooltip>
        </v-list-item>
        <v-list-item
          prepend-icon="mdi-map"
          title="About"
          value="about"
          @click="$router.push('/about')"
        >
          <v-tooltip
            activator="parent"
            location="start"
          >
            Прочие
          </v-tooltip>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-bottom-navigation v-show="$vuetify.display.mobile" class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/cards">Cards</router-link>
      <router-link to="/about">About</router-link>
    </v-bottom-navigation>
    <v-main>
      <router-view/>
    </v-main>
  </v-layout>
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
