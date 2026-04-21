import { ref, watch } from 'vue';

export type DesireStatus = 'cooling' | 'grass_pulled' | 'failed';

export interface RoastResult {
  flaw1: string;
  flaw2: string;
  flaw3: string;
  conclusion: string;
}

export interface DesireItem {
  id: string;
  name: string;
  createdAt: number;
  endTime: number;
  roast: RoastResult;
  status: DesireStatus;
}

const DESIRES_STORAGE_KEY = 'impulse_buy_stopper_desires';

export function useDesires() {
  const desires = ref<DesireItem[]>([]);

  // Load from local storage
  const saved = localStorage.getItem(DESIRES_STORAGE_KEY);
  if (saved) {
    try {
      desires.value = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse desires from local storage', e);
    }
  }

  // Save to local storage whenever it changes
  watch(desires, (newVal) => {
    localStorage.setItem(DESIRES_STORAGE_KEY, JSON.stringify(newVal));
  }, { deep: true });

  const addDesire = (name: string, roast: RoastResult) => {
    const now = Date.now();
    // 48 hours in milliseconds
    const coolingDuration = 48 * 60 * 60 * 1000;
    
    const newItem: DesireItem = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      createdAt: now,
      endTime: now + coolingDuration,
      roast,
      status: 'cooling'
    };
    
    // Add to the beginning of the list
    desires.value.unshift(newItem);
  };

  const updateStatus = (id: string, status: DesireStatus) => {
    const item = desires.value.find(d => d.id === id);
    if (item) {
      item.status = status;
    }
  };

  const removeDesire = (id: string) => {
    desires.value = desires.value.filter(d => d.id !== id);
  };

  return {
    desires,
    addDesire,
    updateStatus,
    removeDesire
  };
}
