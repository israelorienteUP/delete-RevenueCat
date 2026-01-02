<template>
  <div class="section-header">
    <div class="section-title">
      <span class="icon" v-if="icon">
        <svg v-if="icon === 'sparkle'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
        <svg v-else-if="icon === 'wand'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 4V2"/>
          <path d="M15 16v-2"/>
          <path d="M8 9h2"/>
          <path d="M20 9h2"/>
          <path d="M17.8 11.8 19 13"/>
          <path d="M15 9h0"/>
          <path d="M17.8 6.2 19 5"/>
          <path d="m3 21 9-9"/>
          <path d="M12.2 6.2 11 5"/>
        </svg>
        <svg v-else-if="icon === 'fire'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
        </svg>
        <svg v-else-if="icon === 'plus'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14"/>
          <path d="M12 5v14"/>
        </svg>
      </span>
      <h2>{{ title }}</h2>
    </div>
    <button v-if="showViewAll" class="view-all-btn">
      View all
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  icon?: string;
  showViewAll?: boolean;
}>();
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title h2 {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
}

.view-all-btn {
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.view-all-btn:hover {
  color: #1a1a1a;
}
</style>
