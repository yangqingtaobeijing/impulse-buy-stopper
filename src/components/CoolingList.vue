<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import type { DesireItem } from '../composables/useDesires';

const props = defineProps<{
  desires: DesireItem[];
}>();

const emit = defineEmits<{
  (e: 'update-status', id: string, status: 'grass_pulled' | 'failed'): void;
  (e: 'remove', id: string): void;
}>();

const now = ref(Date.now());
let timerId: number | null = null;

onMounted(() => {
  timerId = window.setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onUnmounted(() => {
  if (timerId !== null) clearInterval(timerId);
});

const formatTimeLeft = (endTime: number) => {
  const diff = endTime - now.value;
  if (diff <= 0) return '00:00:00';
  
  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);
  
  return `${h.toString().padStart(2, '0')}小时 ${m.toString().padStart(2, '0')}分 ${s.toString().padStart(2, '0')}秒`;
};
</script>

<template>
  <div class="cooling-list">
    <h3>🧘‍♀️ 冷静清单</h3>
    
    <div v-if="desires.length === 0" class="empty-state">
      暂无冲动记录，保持理智！
    </div>
    
    <div class="list">
      <div 
        v-for="item in desires" 
        :key="item.id" 
        class="list-item glass-panel"
        :class="item.status"
      >
        <div class="item-header">
          <h4>{{ item.name }}</h4>
          <span class="status-badge" :class="item.status">
            {{ item.status === 'cooling' ? '⏳ 冷静中' : (item.status === 'grass_pulled' ? '✅ 已拔草' : '❌ 冲动了') }}
          </span>
        </div>
        
        <div class="item-body">
          <p class="date">记录时间: {{ new Date(item.createdAt).toLocaleString() }}</p>
          
          <div v-if="item.status === 'cooling'" class="countdown">
            <span>剩余冷静时间:</span>
            <span class="time">{{ formatTimeLeft(item.endTime) }}</span>
          </div>
          
          <div class="actions">
            <template v-if="item.status === 'cooling'">
              <button class="btn-success" @click="emit('update-status', item.id, 'grass_pulled')">
                我悟了，不买了
              </button>
              <button class="btn-danger" @click="emit('update-status', item.id, 'failed')">
                没忍住，买了
              </button>
            </template>
            <button class="btn-text" @click="emit('remove', item.id)">
              删除记录
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cooling-list {
  margin-top: 40px;
}

h3 {
  color: var(--text-main);
  margin-bottom: 20px;
  font-size: 1.5em;
}

.empty-state {
  text-align: center;
  padding: 40px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 16px;
  color: var(--text-muted);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.list-item {
  padding: 20px;
  transition: all 0.3s ease;
}

.list-item.grass_pulled {
  background: rgba(168, 230, 207, 0.2);
  border-color: rgba(168, 230, 207, 0.5);
}

.list-item.failed {
  background: rgba(255, 183, 178, 0.2);
  border-color: rgba(255, 183, 178, 0.5);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

h4 {
  margin: 0;
  font-size: 1.2em;
  color: #333;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85em;
  font-weight: 600;
  background: rgba(255,255,255,0.8);
}

.status-badge.cooling { color: #f39c12; }
.status-badge.grass_pulled { color: #2ecc71; }
.status-badge.failed { color: #e74c3c; }

.date {
  font-size: 0.85em;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.countdown {
  font-weight: bold;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,0.6);
  padding: 10px 16px;
  border-radius: 8px;
}

.time {
  color: #f39c12;
  font-family: monospace;
  font-size: 1.2em;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

button {
  padding: 8px 16px;
  font-size: 0.9em;
}

.btn-success {
  background: var(--primary-color);
  color: #2c5e4a;
}
.btn-success:hover { background: var(--primary-hover); }

.btn-danger {
  background: var(--danger-color);
  color: #7a3a36;
}
.btn-danger:hover { background: var(--danger-hover); }

.btn-text {
  background: transparent;
  color: var(--text-muted);
  box-shadow: none;
  margin-left: auto;
}
.btn-text:hover {
  text-decoration: underline;
}
</style>
