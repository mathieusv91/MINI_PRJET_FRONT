<template>
  <div v-if="open" class="overlay">
    <div class="modal">
      <h3>Modifier</h3>

      <input v-model="form.denomination" placeholder="Dénomination" />
      <input v-model="form.formepharmaceutique" placeholder="Forme" />
      <input v-model="form.photo" placeholder="Photo (facultatif)" />

      <button @click="modifier">Valider</button>
      <button @click="$emit('close')">Annuler</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'; // pour vérifier les chgmt de valeurs

const props = defineProps({
  // composant parents recu de base
  open: Boolean, //fenetre ouverte ?
  medoc: Object, //medoc selectionné ?
});

const emit = defineEmits(['close', 'saved']); //évènement que le composant peut recevoir

const url = 'https://apipharmacie.pecatte.fr/api/5/medicaments';

const form = ref({
  id: null,
  denomination: '',
  formepharmaceutique: '',
  photo: '',
});

// copie les données du medoc quand on reçoit un nouveau medoc
watch(
  () => props.medoc,
  (newMedoc) => {
    if (newMedoc) {
      form.value = {
        id: newMedoc.id,
        denomination: newMedoc.denomination,
        formepharmaceutique: newMedoc.formepharmaceutique,
        photo: newMedoc.photo || '',
      };
    }
  },
  { immediate: true } // execution du watch directe
);

function modifier() {
  fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form.value),
  })
    .then((res) => res.json())
    .then((data) => {
      emit('saved', data); // données sauveg.
      emit('refresh'); //pour afficher le medoc après les modifs !!
      emit('close');
    });
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  background: white;
  padding: 16px;
  width: 280px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
