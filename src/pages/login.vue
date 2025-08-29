<template>
  <v-app>
    <v-main>
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" lg="5">
            <v-card class="d-flex" elevation="10" rounded="xl">
              <v-col class="pa-8">
                <div class="text-center mb-8">
                  <v-img src="@/assets/imagem.png" alt="Logo" max-height="105" contain class="mx-auto mb-4"></v-img>
                  <h2 class="text-h5 font-weight-bold">Login</h2>
                </div>
                <v-text-field
                  label="E-mail"
                  outlined
                  dense
                  class="mb-4"
                ></v-text-field>
                <v-text-field
                  label="Senha"
                  outlined
                  dense
                  type="password"
                  class="mb-4"
                ></v-text-field>
                <v-btn
                  color="#1E88E5"
                  class="font-weight-bold"
                  style="color: white!important;" 
                  block
                  x-large
                  @click = "fazerLogin"
                  >
                  LOGIN
                </v-btn>
                <div class="mt-4 text-center">
                    <v-btn text small style= "color:black;" depressed class="no-border">
                    ESQUECEU A SENHA?
                  </v-btn>
                </div>
              </v-col>

              <v-col class="d-none d-md-flex align-center justify-center pa-8 bg-blue rounded-r-xl">
                <div class="text-center white--text">
                  <h3 class="text-h5 font-weight-bold mb-2">Bem vindo!</h3>
                  <p>Ainda não possui conta?<br>Faça seu cadastro aqui</p>
                  <v-btn outlined color="white" class="mt-4 rounded-pill">
                    SIGN UP
                  </v-btn>
                </div>
              </v-col>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'LoginPage',
  methods: {
    fazerLogin() {
      this.$router.push('/logado');
    }
  }
};

</script>

<style scoped>
.v-card {
  overflow: hidden;
}

.rounded-r-xl {
  border-top-right-radius: 12px !important;
  border-bottom-right-radius: 12px !important;
}

.bg-blue {
  background-color: #1E88E5 !important;
}

.v-divider {
  box-shadow: 0px 2px 4px -1px rgba(0, 0, 0, 0.2), 0px 4px 5px 0px rgba(0, 0, 0, 0.14), 0px 1px 10px 0px rgba(0, 0, 0, 0.12);
}

</style>