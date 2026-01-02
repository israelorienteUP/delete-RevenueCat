<template>
  <div class="app-card" :class="{ 'small': size === 'small' }">
    <div class="app-image">
      <img :src="image" :alt="title" />
    </div>
    <div class="app-info">
      <h3 class="app-title">{{ title }}</h3>
      <p class="app-description">{{ description }}</p>
      <div class="app-stats" v-if="stats">
        <span class="stat">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          {{ stats.likes }}
        </span>
        <span class="stat">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          {{ stats.messages }}
        </span>
        <span class="stat" v-if="stats.rating">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          {{ stats.rating }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Stats {
  likes: string;
  messages: string;
  rating?: string;
}

defineProps<{
  title: string;
  description: string;
  image: string;
  stats?: Stats;
  size?: 'normal' | 'small';
}>();
</script>

<style scoped>
.app-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  background-color: #fff;
  border-radius: 12px;
  border: 1px solid #f3f4f6;
  cursor: pointer;
  transition: all 0.2s;
}

.app-card:hover {
  border-color: #e5e7eb;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.app-image {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.app-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.app-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.app-title {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.app-description {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.app-stats {
  display: flex;
  gap: 12px;
  margin-top: auto;
}

.stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #9ca3af;
}

.stat svg {
  color: #d1d5db;
}

/* Small size variant */
.app-card.small .app-image {
  width: 48px;
  height: 48px;
}

.app-card.small .app-title {
  font-size: 13px;
}

.app-card.small .app-description {
  font-size: 11px;
  -webkit-line-clamp: 1;
}
</style>
