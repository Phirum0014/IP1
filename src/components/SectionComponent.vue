<script setup lang="ts">
// Define props using TypeScript interface
defineProps<{
  label: string
}>()
</script>

<template>
  <div
    class="w-full h-12 border-b border-black flex items-center justify-center bg-white hover:bg-gray-50 cursor-pointer transition-colors"
  >
    <span class="text-black text-lg">{{ label }}</span>
  </div>
</template>
