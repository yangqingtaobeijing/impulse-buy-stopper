<script setup lang="ts">
import { ref } from 'vue';
import RoastInput from './components/RoastInput.vue';
import RoastCard from './components/RoastCard.vue';
import CoolingList from './components/CoolingList.vue';
import { useDesires, type RoastResult } from './composables/useDesires';
import { simulateRoast } from './services/mockAi';

const { desires, addDesire, updateStatus, removeDesire } = useDesires();

const isLoading = ref(false);
const latestItem = ref('');
const latestRoast = ref<RoastResult | null>(null);

const handleRoastRequest = async (itemName: string) => {
  isLoading.value = true;
  latestItem.value = itemName;
  latestRoast.value = null; // Clear previous roast
  
  try {
    const roast = await simulateRoast(itemName);
    latestRoast.value = roast;
    addDesire(itemName, roast);
  } catch (error) {
    console.error("Failed to generate roast", error);
    alert("召唤毒舌朋友失败，请再试一次！");
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <header>
    <div class="logo">🌿</div>
    <h1>买前冷静期</h1>
    <p>Impulse Buy Stopper - 守护你的钱包</p>
  </header>

  <main>
    <RoastInput :is-loading="isLoading" @submit="handleRoastRequest" />
    
    <RoastCard :item-name="latestItem" :roast="latestRoast" />
    
    <CoolingList 
      :desires="desires" 
      @update-status="updateStatus"
      @remove="removeDesire"
    />
  </main>
</template>

<style scoped>
header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  font-size: 48px;
  margin-bottom: 10px;
  animation: float 3s ease-in-out infinite;
}

h1 {
  font-size: 2.5em;
  margin-bottom: 5px;
  color: #2c5e4a;
}

p {
  color: var(--text-muted);
  font-size: 1.1em;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}
</style>
