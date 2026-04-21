<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  (e: 'submit', itemName: string): void;
}>();

const props = defineProps<{
  isLoading: boolean;
}>();

const inputVal = ref('');

const handleSubmit = () => {
  if (!inputVal.value.trim() || props.isLoading) return;
  emit('submit', inputVal.value.trim());
  inputVal.value = '';
};
</script>

<template>
  <div class="roast-input glass-panel">
    <h2>💸 你又想乱花钱买什么了？</h2>
    <p class="subtitle">把它写下来，让 AI 毒舌朋友帮你拔草！</p>
    
    <form @submit.prevent="handleSubmit" class="input-form">
      <input 
        v-model="inputVal" 
        type="text" 
        placeholder="例如：拍立得相机、大牌口红、健身环..." 
        :disabled="isLoading"
      />
      <button 
        type="submit" 
        class="btn-primary"
        :disabled="!inputVal.trim() || isLoading"
      >
        <span v-if="isLoading">召唤毒舌中...</span>
        <span v-else>帮我拔草！</span>
      </button>
    </form>
  </div>
</template>

<style scoped>
.roast-input {
  padding: 30px;
  text-align: center;
  margin-bottom: 30px;
}

h2 {
  color: var(--text-main);
  margin-bottom: 10px;
}

.subtitle {
  color: var(--text-muted);
  margin-bottom: 24px;
  font-size: 15px;
}

.input-form {
  display: flex;
  gap: 12px;
  max-width: 600px;
  margin: 0 auto;
}

@media (max-width: 600px) {
  .input-form {
    flex-direction: column;
  }
}
</style>
