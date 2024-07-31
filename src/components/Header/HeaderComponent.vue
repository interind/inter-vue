<template>
  <header :class="style.header">
    <router-link to="/">
      <v-icon :class="style.header__logo" icon="mdi-home" />
    </router-link>
    <div :class="style.header__burger">
      <div :class="[style.header__contacts, style[isActiveClassMenu]]">
        <v-icon
          :class="style.header__logo"
          v-for="({icon}, index) in contacts"
          @click="isActiveDialog(index)"
          :key="icon"
          :icon="`mdi-${icon}`"
        />
      </div>
      <v-icon
        :class="style.header__menu"
        @click="toggleMenu"
        :icon="`mdi-menu-${isActiveClassMenu}`"
      />
    </div>
    <v-dialog
      v-model="isActive"
      width="auto"
      transition="dialog-bottom-transition"
    >
      <v-card
        max-width="500"
        min-width="300"
        :title="contact.title"
      >
        <v-card-text>
          {{ contact.info }}
        </v-card-text>
      </v-card>
    </v-dialog>
  </header>
</template>

<script setup>
  import { computed, ref } from 'vue';
  import style from './HeaderComponent.module.scss';

  const isMenu = ref(false);
  const isActive = ref(false);
  const isActiveClassMenu = computed(() => isMenu.value ? 'open' : 'close');
  const toggleMenu = () => {
    isMenu.value = !isMenu.value;
  };

  const contacts = [
    {title: 'Телефоны:', icon: 'phone', info: '+79221091899'},
    {title: 'E-mail:', icon: 'email', info: 'interind@yandex.ru'},
    {title: 'Адрес:', icon: 'home', info: '623105. Свердловская область, г. Первоуральск, ул. Бажова 10А'}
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

<style>

</style>