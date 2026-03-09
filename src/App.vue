<template>
<div>
  <img
    class="logo"
    src="https://upload.wikimedia.org/wikipedia/fr/c/c2/Logo_de_l%27%C3%A9cole_d%27ing%C3%A9nieurs_ISIS.png"
    alt="ISIS Ingénieurs"
    width="150"
  />

  <img
    class="pharma"
    src="https://as2.ftcdn.net/jpg/03/38/68/77/1000_F_338687795_qeSaIbhXypXerVlZZzJcjuvCkUCUXUxE.jpg"
    alt="Pharma"
    width="150"
  />

  <nav>
    <router-link to="/">Accueil</router-link>
    <router-link to="/medicaments">Médicaments</router-link>
  </nav>

  <router-view />
</div>
</template>

<script setup>
</script>