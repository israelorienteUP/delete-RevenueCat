<template>
  <button
    class="filter-btn"
    :class="{ active: isActive }"
    @click="$emit('click')"
  >
    <span class="icon" v-if="icon">
      <component :is="iconComponent" />
    </span>
    {{ label }}
  </button>
</template>

<script setup lang="ts">
import { computed, h } from 'vue';

const props = defineProps<{
  label: string;
  icon?: string;
  isActive?: boolean;
}>();

defineEmits(['click']);

const iconComponent = computed(() => {
  const icons: Record<string, () => any> = {
    all: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('circle', { cx: 12, cy: 12, r: 1 }),
      h('circle', { cx: 19, cy: 12, r: 1 }),
      h('circle', { cx: 5, cy: 12, r: 1 }),
      h('circle', { cx: 12, cy: 5, r: 1 }),
      h('circle', { cx: 12, cy: 19, r: 1 })
    ]),
    chatbots: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' })
    ]),
    miniapps: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('rect', { x: 3, y: 3, width: 7, height: 7 }),
      h('rect', { x: 14, y: 3, width: 7, height: 7 }),
      h('rect', { x: 14, y: 14, width: 7, height: 7 }),
      h('rect', { x: 3, y: 14, width: 7, height: 7 })
    ]),
    text: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
      h('polyline', { points: '14 2 14 8 20 8' }),
      h('line', { x1: 16, y1: 13, x2: 8, y2: 13 }),
      h('line', { x1: 16, y1: 17, x2: 8, y2: 17 }),
      h('polyline', { points: '10 9 9 9 8 9' })
    ]),
    image: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2 }),
      h('circle', { cx: 8.5, cy: 8.5, r: 1.5 }),
      h('polyline', { points: '21 15 16 10 5 21' })
    ]),
    audio: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('path', { d: 'M9 18V5l12-2v13' }),
      h('circle', { cx: 6, cy: 18, r: 3 }),
      h('circle', { cx: 18, cy: 16, r: 3 })
    ]),
    video: () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
      h('polygon', { points: '23 7 16 12 23 17 23 7' }),
      h('rect', { x: 1, y: 5, width: 15, height: 14, rx: 2, ry: 2 })
    ])
  };

  return icons[props.icon || ''] || null;
});
</script>

<style scoped>
.filter-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.filter-btn:hover {
  background-color: #f9fafb;
  border-color: #d1d5db;
}

.filter-btn.active {
  background-color: #1a1a1a;
  border-color: #1a1a1a;
  color: #fff;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
