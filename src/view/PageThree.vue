<template>
  <div class="page-container">
    <h1>Welcome to Page 3</h1>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'PageThree',
})
</script>

<style scoped>
.page-container {
  text-align: center;
}

h1 {
  font-size: 1.875rem; /* 3xl */
  font-weight: normal;
  color: black;
}
</style>
