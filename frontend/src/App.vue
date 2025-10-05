<template>
  <Navbar />
  <div class="main_content">
    <router-view />
  </div>
</template>

<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<style scoped>
.main_content{
  display: flex;
  position: absolute;
  width: calc(100% - 8.5em);
  left: 8.5em;
  top: 0;
  height: 100%;
  background-color: white;
  overflow: auto;
}
</style>
