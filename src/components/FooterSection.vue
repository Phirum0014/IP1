<template>
  <footer>
    <span class="footer-text">Footer</span>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'FooterSection',
})
</script>

<style scoped>
footer {
  height: 80px;
  width: 100%;
  border-top: 1px solid black;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  flex-shrink: 0;
}

.footer-text {
  font-size: 1.25rem;
  font-weight: normal;
}
</style>
