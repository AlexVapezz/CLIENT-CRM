const fs = require('fs');
const path = require('path');

// obtenemos el nombre del componente desde los argumentos
const componentName = process.argv[2];

if (!componentName) {
  console.error('Debes indicar un nombre: npm run make:component NombreAqui');
  process.exit(1);
}

// ruta destino
const componentDir = path.join(__dirname, 'src', 'components');
const componentPath = path.join(componentDir, `${componentName}.vue`);

// plantilla base del componente
const template = `<template>
  <div class="${componentName.toLowerCase()}">
    <h2>${componentName} Component</h2>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hola desde ${componentName} 🎉')
</script>

<style scoped>
.${componentName.toLowerCase()} {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
</style>
`;

// creamos el archivo si no existe
if (fs.existsSync(componentPath)) {
  console.error(`El componente ${componentName}.vue ya existe, prueba otro nombre`);
  process.exit(1);
}

fs.writeFileSync(componentPath, template, 'utf8');
console.log(`✅ Componente creado: src/components/${componentName}.vue`);
