<template>
  <div class="layout">
    <div
      class="sidebar-overlay"
      :class="{ active: isSidebarOpen }"
      @click="closeSidebar"
    />
    <Sidebar
      :isOpen="isSidebarOpen"
      @close="closeSidebar"
      @openPaywall="openPaywall"
    />
    <div class="main-wrapper">
      <Header @toggleSidebar="toggleSidebar" />
      <main class="main-content" data-scrollable>
        <slot />
      </main>
    </div>

    <!-- Paywall Modal -->
    <PaywallModal
      :isOpen="isPaywallOpen"
      @close="closePaywall"
      @purchased="onPurchased"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isSidebarOpen = ref(false);
const isPaywallOpen = ref(false);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const closeSidebar = () => {
  isSidebarOpen.value = false;
};

const openPaywall = () => {
  closeSidebar();
  isPaywallOpen.value = true;
};

const closePaywall = () => {
  isPaywallOpen.value = false;
};

const onPurchased = () => {
  console.log('Purchase completed successfully!');
  // You can add additional logic here after the purchase
};
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  height: 100vh;
  background-color: #fafafa;
  overflow: hidden;
}

.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 99;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.sidebar-overlay.active {
  opacity: 1;
  visibility: visible;
}

.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
}

.main-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  /* Hide scrollbar for native feel */
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.main-content::-webkit-scrollbar {
  display: none;
}

@media (min-width: 768px) {
  .main-content {
    padding: 24px 32px;
  }
}
</style>
