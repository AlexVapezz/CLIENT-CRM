<template>  
  <nav class="nav_bar">
    <div class="top_nav_elem">
      <RouterLink to="/" class="nav_link home">
        <img src="../assets/bank-icon.svg" alt="Bank logo" class="logo-icon" />
      </RouterLink>
      <RouterLink to="/customers" class="nav_link">Customers</RouterLink>
      <RouterLink to="/accounts" class="nav_link">Accounts</RouterLink>
      <RouterLink to="/services" class="nav_link">Services</RouterLink>
    </div>
  </nav>
</template>

<script setup>
// Add code here
</script>

<style scoped>
.nav_bar{
  display: flex;
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background-color: #1749c6;
  width: 8.5em;
}
.top_nav_elem{
  display: grid;
  height: fit-content;
  padding: 20px;
}

.nav_link{
  color: white;
  text-transform: uppercase;
  margin-bottom: 20px;
  transition: 0.2s;
}

.nav_link.home{
  margin-bottom: 3em;
  margin-top: 1em;
}

.logo-icon {
  width: 55px;
  height: 55px;
  filter: brightness(0) invert(1);
  /* convierte negro → blanco */
}

.nav_link:hover{
  color: white; /* opcional: cambiar color al hacer hover */
  text-shadow: 
    0 0 5px grey,
    0 0 10px grey,
    0 0 15px grey,
    0 0 20px grey;
}
</style>
