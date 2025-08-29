<template>
  <v-layout>
    <v-navigation-drawer v-model="drawer" app permanent>
      <v-list>
        <v-list-item
          prepend-avatar="https://randomuser.me/api/portraits/women/85.jpg"
          title="Geovana Freire"
          subtitle="geofreire@gmail.com"
        ></v-list-item>
      </v-list>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item v-for="item in navItems" :key="item.value" :prepend-icon="item.icon" :title="item.title" :value="item.value"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app elevation="1">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

      <v-toolbar-title class="font-weight-medium">Calendário</v-toolbar-title>

      <v-spacer></v-spacer>

      <v-btn text class="text-cyan login-button" @click="fazerLogout">
        <v-icon left>mdi-logout</v-icon>
        LOGOUT
      </v-btn>
    </v-app-bar>

    <v-main style="background-color: #f5f5f5;">
      <v-container class="custom-container">
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" class="text-center">
            <h1 class="text-h4 font-weight-bold mb-2">Você está logado!</h1>
            <p class="text-subtitle-1">Parabéns, acesso liberado.</p>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const drawer = ref(true);
const router = useRouter();

const navItems = ref([
  { title: 'Início', icon: 'mdi-view-grid', value: 'home' },
  { title: 'Estados', icon: 'mdi-home-city', value: 'states' },
  { title: 'Cidades', icon: 'mdi-home', value: 'cities' },
  { title: 'Campi', icon: 'mdi-map-marker', value: 'campi' },
  { title: 'Cursos', icon: 'mdi-book-open', value: 'courses' },
  { title: 'Formas de Ensino', icon: 'mdi-broadcast', value: 'teaching-forms' },
  { title: 'Calendários', icon: 'mdi-calendar-plus', value: 'calendars' },
  { title: 'Professor', icon: 'mdi-account-tie', value: 'professor' },
  { title: 'Starred', icon: 'mdi-star', value: 'starred' },
]);

function fazerLogout() {
  router.push('/');
}
</script>

<style scoped>
.login-button {
  font-size: 1em;
}

.custom-container {
  padding-top: 100px;
}
</style>