import { createApp } from 'vue';
import App from './App.vue';
import vuetify from './plugins/vuetify';
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';
import router from './router';

createApp(App).use(router).use(router).use(router).use(vuetify).mount('#app');
