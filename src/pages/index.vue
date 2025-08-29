<template>
  <v-app>
      <v-app-bar app elevation="1">
      <v-toolbar-title class="font-weight-medium">Calendário</v-toolbar-title>
      <v-spacer></v-spacer>
    
      <router-link to="/login" class="text-decoration-none">
        <v-btn text class="text-cyan login-button">
        <v-icon left>mdi-login</v-icon>
        Login
        </v-btn>
      </router-link>
    </v-app-bar>

    <v-divider></v-divider>

    <v-main class="d-flex flex-column align-center justify-center text-center">
      <h1 class="text-h4 font-weight-bold mb-2">Bem-vindo ao meu aplicativo!</h1>
      <p>Você chegou ao ponto crucial, bem-vindo ao centro da informação.</p>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'IndexPage',
};
</script>

<style scoped>
.login-button {
  font-size: 1em; 
}
</style>