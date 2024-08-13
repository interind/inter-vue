<template>
  <v-app-bar class="header" color="primary" scroll-behavior="fully-hide" density="compact">
    <template v-slot:prepend>
      <router-link :class="header__logo" to="/">
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="35">
          <g fill-rule="evenodd">
            <path d="M1487.128 413.78L726.756.288.581 443.122l745.744 418.3zm0 0"
              transform="matrix(.04032 0 0 .0406 0 0)" fill="#fff" stroke-width=".567" stroke="#1b1918" />
            <path
              d="M55.59 16.84l-9.024-4.645-25.773 14.922 9.242 5.38zm0 0M39 7.871l-9.691-5.437L4.457 17.973l9.281 5.257zm0 0"
              fill="#e30016" />
            <path
              d="M59.965 16.8L29.305.013.023 17.992l30.07 16.985zM2.23 18.032L29.305 1.363 57.68 16.84 30.055 33.785zm0 0"
              fill="#e30016" />
            <path
              d="M903.1 777.846L799.928 914.938h-53.863V617.28h85.347v137.093l103.269-137.093h53.765v297.66H903.1zm0 0M1165.825 882.132l-103.172 137.093h-53.863v-297.66h85.347v137.093l103.269-137.092h53.765v297.659h-85.346zm0 0"
              transform="matrix(.04032 0 0 .0406 -11.154 -15.657)" fill="#fff" stroke-width="7.384"
              stroke="#e30016" />
          </g>
        </svg>
      </router-link>
    </template>
    <v-app-bar-title tag="h1">ИнтерИндустрия</v-app-bar-title>
    <template v-slot:append>
      <div class="header__burger">
        <div :class="['header__contacts', isActiveClassMenu]">
          <v-tooltip location="start" v-for="({ icon, title }, index) in contacts" :key="icon">
            <template v-slot:activator="{ props }">

              <v-icon class="header__logo" @click="isActiveDialog(index)" :icon="`mdi-${icon}`" v-bind="props">
              </v-icon>
            </template>
            <span>{{ title }}</span>
          </v-tooltip>
        </div>
        <v-icon class="header__menu" @click="toggleMenu" :icon="`mdi-menu-${isActiveClassMenu}`" />
      </div>
      <v-dialog v-model="isActive" width="auto" transition="dialog-bottom-transition">
        <v-card max-width="500" min-width="300" :title="contact.title">
          <v-card-text>
            {{ contact.info }}
          </v-card-text>
        </v-card>
      </v-dialog>

    </template>
  </v-app-bar>
</template>

<script setup>
import { computed, ref } from 'vue';

const isMenu = ref(false);
const isActive = ref(false);
const isActiveClassMenu = computed(() => isMenu.value ? 'open' : 'close');
const toggleMenu = () => {
  isMenu.value = !isMenu.value;
};

const contacts = [
  { title: 'Телефоны:', icon: 'phone', info: '+79221091899' },
  { title: 'E-mail:', icon: 'email', info: 'interind@yandex.ru' },
  { title: 'Адрес:', icon: 'map-marker', info: '623105. Свердловская область, г. Первоуральск, ул. Бажова 10А' }
];
const contact = {
  title: contacts[0].title,
  info: contacts[0].info
};

const isActiveDialog = (index) => {
  isActive.value = !isActive.value;
  contact.title = contacts[index].title;
  contact.info = contacts[index].info;
};
</script>

<style lang="scss" scoped>
.header {
  &__burger {
    margin-right: 10px;
  }
  &__burger,
  &__contacts {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__logo {
    display: flex;
    margin-left: 10px;

    &:hover {
      opacity: .7;
    }
  }

  .v-toolbar__content {
    max-width: 2500px;
  }
}

.open {
  visibility: hidden;
  overflow: hidden;
  opacity: 0;
  width: 0;
  transition: all .7s ease-in-out;
}

.close {
  visibility: visible;
  overflow: visible;
  opacity: 1;
  width: 100%;
  transition: all 1s ease-in-out;
}
</style>