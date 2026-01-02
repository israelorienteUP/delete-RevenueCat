<template>
  <div class="featured-card">
    <div class="featured-image">
      <img :src="image" :alt="title" />
    </div>
    <div class="featured-info">
      <h3 class="featured-title">{{ title }}</h3>
      <p class="featured-description">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  image: string;
}>();
</script>

<style scoped>
.featured-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  background-color: #fff;
  border-radius: 14px;
  border: 1px solid #f3f4f6;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 280px;
  max-width: 280px;
}

.featured-card:hover {
  border-color: #e5e7eb;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.featured-image {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.featured-title {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.featured-description {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
