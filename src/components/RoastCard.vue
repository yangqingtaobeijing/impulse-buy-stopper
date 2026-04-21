<script setup lang="ts">
import type { RoastResult } from '../composables/useDesires';

defineProps<{
  itemName: string;
  roast: RoastResult | null;
}>();
</script>

<template>
  <transition name="fade">
    <div v-if="roast" class="roast-card glass-panel">
      <h3>关于你想买的【{{ itemName }}】...</h3>
      
      <ul class="flaws">
        <li><strong>缺点1:</strong> {{ roast.flaw1 }}</li>
        <li><strong>缺点2:</strong> {{ roast.flaw2 }}</li>
        <li><strong>缺点3:</strong> {{ roast.flaw3 }}</li>
      </ul>
      
      <div class="conclusion">
        <span class="icon">🙅‍♀️</span>
        <p>{{ roast.conclusion }}</p>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.roast-card {
  padding: 30px;
  margin-bottom: 30px;
  background: rgba(255, 183, 178, 0.15); /* Soft pink tint for warning */
  border-color: rgba(255, 183, 178, 0.4);
}

h3 {
  color: #d16e67;
  margin-bottom: 20px;
}

.flaws {
  list-style-type: none;
  padding: 0;
  margin: 0 0 20px 0;
}

.flaws li {
  margin-bottom: 12px;
  line-height: 1.5;
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.6);
  padding: 12px 16px;
  border-radius: 12px;
}

.conclusion {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: bold;
  color: #b54942;
  font-size: 1.1em;
  padding-top: 16px;
  border-top: 1px dashed rgba(209, 110, 103, 0.3);
}

.icon {
  font-size: 1.5em;
}

/* Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
