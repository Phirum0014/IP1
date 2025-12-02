<template>
  <header>
    <div class="header-title">Header</div>
    <nav>
      <!-- Navigation Links -->
      <router-link to="/page1" class="nav-link" active-class="active">Page 1</router-link>
      <router-link to="/page2" class="nav-link" active-class="active">Page 2</router-link>
      <router-link to="/page3" class="nav-link" active-class="active">Page 3</router-link>
    </nav>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HeaderSection',
})
</script>

<style scoped>
header {
  height: 64px; /* Approx 4rem */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  border-bottom: 1px solid black;
  background-color: white;
  flex-shrink: 0;
}

.header-title {
  font-size: 1.25rem;
  font-weight: normal;
}

nav {
  display: flex;
  gap: 24px;
}

.nav-link {
  text-decoration: none;
  font-size: 1.125rem;
  color: black;
}

.nav-link:hover {
  color: #4b5563; /* Gray-600 */
}

/* Active State: Red and Bold */
.nav-link.active {
  font-weight: bold;
  color: #dc2626; /* Red-600 */
}
</style>
