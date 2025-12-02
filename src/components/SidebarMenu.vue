<template>
  <aside>
    <div class="menu-item-header">Menu</div>

    <!-- Menu Items -->
    <!-- Using query parameters to handle active state without complex routing -->
    <div @click="toSection(1)" class="menu-item" :class="{ active: isActive(1) }">Section 1</div>
    <div @click="toSection(2)" class="menu-item" :class="{ active: isActive(2) }">Section 2</div>
    <div @click="toSection(3)" class="menu-item" :class="{ active: isActive(3) }">Section 3</div>
    <div @click="toSection(4)" class="menu-item" :class="{ active: isActive(4) }">Section 4</div>

    <!-- Spacer to fill height -->
    <div class="spacer"></div>
  </aside>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'SidebarMenu',
  methods: {
    toSection(sectionId: number) {
      // Updates the URL query parameter ?section=X
      this.$router.push({ query: { ...this.$route.query, section: sectionId } })
    },
    isActive(sectionId: number) {
      // Checks if the current URL query parameter matches the section ID
      return Number(this.$route.query.section) === sectionId
    },
  },
})
</script>

<style scoped>
aside {
  display: flex;
  flex-direction: column;
  width: 250px;
  border-right: 1px solid black;
  background-color: white;
  flex-shrink: 0;
  overflow-y: auto;
}

.menu-item-header {
  border-bottom: 1px solid black;
  padding: 0 16px;
  height: 48px;
  display: flex;
  align-items: center;
  font-size: 1.25rem;
}

.menu-item {
  border-bottom: 1px solid black;
  padding: 12px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 1.125rem;
  transition: background-color 0.2s;
}

.menu-item:hover {
  background-color: #f9fafb; /* Light gray */
}

.menu-item.active {
  background-color: #f0fdf4; /* Azure-ish light green/blue tint */
  font-weight: bold;
}

.spacer {
  flex: 1;
}
</style>
