<template>
  <div>
    <button class="btn" @click="open = true">Ajouter</button>
    <div v-if="open" class="fond"> <!--si "open" alors ca affiche la fenetre-->
      <div class="fenetre"> <!--fenetre formulaire d'ajout-->
        <h3>Ajouter un médicament</h3>

        <input v-model="form.denomination" placeholder="Dénomination" /><!--dénomination de l'ojet form + recup. val. saisie-->
        <input
          v-model="form.formepharmaceutique"
          placeholder="Forme pharmaceutique" 
        /><!--avant écrire-->
        <input v-model.number="form.qte" type="number" placeholder="Quantité" />
        <input v-model="form.photo" placeholder="Photo (facultatif)" />

        <button @click="ajouterMedicament">Ajouter</button>
        <button @click="open = false">Fermer</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const url3 = 'https://apipharmacie.pecatte.fr/api/5/medicaments'; //url d'import dans l'API ciblée
const open = ref(false); // vzrizble reactive pr ouvrir/fermer fenetre d'ajout
const message = ref('');
const form = ref({
  denomination: '',
  formepharmaceutique: '',
  qte: 0,
  photo: '',
});

function ajouterMedicament() { //Requete "POST" envoyée à API
  fetch(url3, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form.value), // données convertie en JSON
  })
    .then((res) => res.json())
    .then((data) => {
      message.value = data.message;

      if (data.status === 1) { //Si l'ajout est reussi
        open.value = false; //  alors on ferme la fenetre
      }
    });
}
</script>

<style scoped>
.btn {
  position: fixed;
  top: 20px;
  right: 20px;
}

.fond {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.fenetre {
  background: white;
  padding: 20px;
  width: 280px;
}
</style>
