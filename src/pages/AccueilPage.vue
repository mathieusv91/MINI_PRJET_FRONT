<template>
  <div class="accueil">
    <h1>Bienvenue sur l'application PHARMACIE</h1>

    <p class="intro">
      Cette application permet de gérer les médicaments de manière simple :
      consultation, ajout, modification et suppression.
    </p>
    <div class="images">
      <div class="image">
        <img
          src="https://img.freepik.com/photos-premium/portrait-femme-noire-pharmacie-sourire-tablette-liste-inventaire-ligne-pour-medicaments-etagere-liste-controle-numerique-du-pharmacien-heureux-professionnel-sante-verifiant-stock-magasin_590464-165046.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Image accueil pharmacie 1"
        />
      </div>

      <div class="image">
        <img
          src="https://static.vecteezy.com/ti/photos-gratuite/p2/68820748-moderne-pharmacie-interieur-mettant-en-valeur-divers-medicaments-et-une-numerique-afficher-avec-une-brillant-atmosphere-photo.jpg"
          alt="Image accueil pharmacie 2"
        />
      </div>
    </div>

    <div class="actions">
      <router-link to="/medicaments" class="btn">
        Voir les médicaments
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.accueil {
  text-align: center;
  padding: 40px 20px;
}

h1 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.intro {
  max-width: 700px;
  margin: 0 auto 30px auto;
  font-size: 18px;
}

.images {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
}

.image img {
  width: 300px;
  border-radius: 10px;
}

.actions {
  display: flex; /*--pour aligner les images(cf : MDN WEB DOCS)*/
  justify-content: center;
  gap: 15px;
}

.btn {
  text-decoration: none;
  background: #42b883;
  color: white;
  padding: 10px 18px;
  border-radius: 8px;
}

.second {
  background: #35495e;
}
</style>
