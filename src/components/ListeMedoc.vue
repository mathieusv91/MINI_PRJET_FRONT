<template>
  <div>
    <h1>Liste des médicaments</h1>
    <!--/*titre */-->
    <!--pour la recherche de medoc + appel function GetMedoc -->
    <input
      v-model="search"
      @input="getMedoc"
      placeholder="Rechercher un médicament"
    />
    <!--liste des médoc retrouvé avec l'API -->
    <ul>
      <li v-for="m in medicaments" :key="m.id">
        <strong>{{ m.denomination }}</strong
        ><br />
        <!--on veut id, formpharmaceutique et sa quantité (avec "m" pour rappeler parmi medoc API) -->
        - ID : {{ m.id }} - FormPharma : {{ m.formepharmaceutique }} - Quantité
        : {{ m.qte }}
        <br />
        <!--image+bouton-->
        <img
          v-if="m.photo"
          :src="baseImages + m.photo"
          alt="image médicament"
          width="120"
        /><br />
        <button @click="ajouterUn(m)">+1</button>
        <button @click="DiminuerUn(m)">-1</button>
        <button @click="modifierMedoc(m)">Modifier</button>
        <button @click="supprimerMedoc(m.id)">Supprimer</button>

        <ModifierMedoc
          :medoc="medocSelectionne"
          :open="openModifier"
          @close="openModifier = false"
          @refresh="getMedoc()"
        /><!--pour afficher le medocs après les modifs sans raffraichir la page-->
      </li>
    </ul>
  </div>
</template>

<script setup>
const message = ref(''); // stocker mess retoruné de l'API
import { ref, onMounted } from 'vue';
import ModifierMedoc from './ModifierMedoc.vue';
const url = 'https://apipharmacie.pecatte.fr/api/5/medicaments'; // API
const baseImages = 'https://apipharmacie.pecatte.fr/images/'; // recup. img medocs
const search = ref(''); //valeur recherché

const openModifier = ref(false);
const medocSelectionne = ref(null);

const medicaments = ref([]); // Tableau qui a la listes des medocs

function getMedoc() {
  // Requete HTTP recup. données
  const url2 = search.value ? url + '?search=' + search.value : url;
  fetch(url2)
    .then((res) => res.json())
    .then((data) => {
      medicaments.value = data; // Stocke les medocs récup. dans la variable réactive
    });
}
onMounted(() => {
  getMedoc();
});

function supprimerMedoc(id) {
  // Supp. medoc grâce à l'id
  fetch(url + '/' + id, { method: 'DELETE' })
    .then((res) => res.json())
    .then((data) => {
      message.value = data.message;
      getMedoc();
    });
}

function ajouterUn(m) {
  // Ajt +1 medoc
  fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: m.id,
      qte: m.qte + 1,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      message.value = data.message;
      getMedoc();
    });
}

function DiminuerUn(m) {
  // Dim. +1 medoc
  fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: m.id,
      qte: m.qte - 1,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      message.value = data.message;
      getMedoc();
    });
}

function modifierMedoc(m) {
  medocSelectionne.value = m;
  openModifier.value = true;
}
</script>
