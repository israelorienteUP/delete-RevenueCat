<template>
  <Teleport to="body">
    <div class="paywall-overlay" :class="{ active: isOpen }" @click.self="$emit('close')">
      <div class="paywall-modal" :class="{ active: isOpen }">
        <!-- Header -->
        <div class="paywall-header">
          <button class="close-btn" @click="$emit('close')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Content -->
        <div class="paywall-content" data-scrollable>
          <div class="paywall-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#e11d48"/>
              <path d="M2 17L12 22L22 17" stroke="#e11d48"/>
              <path d="M2 12L12 17L22 12" stroke="#e11d48"/>
            </svg>
          </div>

          <h2 class="paywall-title">Upgrade to Premium</h2>
          <p class="paywall-subtitle">Unlock all features and remove ads</p>

          <!-- Benefits -->
          <ul class="benefits-list">
            <li class="benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Unlimited access to all apps</span>
            </li>
            <li class="benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>No ads</span>
            </li>
            <li class="benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Exclusive AI features</span>
            </li>
            <li class="benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Priority support</span>
            </li>
          </ul>

          <!-- Pacotes -->
          <div class="packages-list" v-if="availablePackages.length > 0">
            <button
              v-for="pkg in availablePackages"
              :key="pkg.identifier"
              class="package-btn"
              :class="{ selected: selectedPackage?.identifier === pkg.identifier }"
              @click="selectedPackage = pkg"
            >
              <div class="package-info">
                <span class="package-title">{{ getPackageTitle(pkg) }}</span>
                <span class="package-price">{{ pkg.product.priceString }}</span>
              </div>
              <span class="package-period">{{ getPackagePeriod(pkg) }}</span>
            </button>
          </div>

          <!-- Fallback when no packages (web or not configured) -->
          <div class="packages-list" v-else>
            <button class="package-btn selected">
              <div class="package-info">
                <span class="package-title">Monthly</span>
                <span class="package-price">$4.99</span>
              </div>
              <span class="package-period">per month</span>
            </button>
            <button class="package-btn">
              <div class="package-info">
                <span class="package-title">Annual</span>
                <span class="package-price">$39.99</span>
              </div>
              <span class="package-period">per year (save 33%)</span>
            </button>
          </div>
        </div>

        <div class="paywall-footer">
          <button
            class="subscribe-btn"
            @click="handlePurchase"
            :disabled="isLoading"
          >
            <span v-if="isLoading">Processing...</span>
            <span v-else>Subscribe Now</span>
          </button>

          <button class="restore-btn" @click="handleRestore" :disabled="isLoading">
            Restore Purchases
          </button>

          <p class="terms-text">
            By subscribing, you agree to our
            <a href="#">Terms of Use</a> and
            <a href="#">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Capacitor } from '@capacitor/core';
import type { PurchasesPackage } from '@revenuecat/purchases-capacitor';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close', 'purchased']);

const {
  availablePackages,
  isLoading,
  purchasePackage,
  restorePurchases,
  initialize
} = useRevenueCat();

const selectedPackage = ref<PurchasesPackage | null>(null);
const isWeb = ref(false);

onMounted(async () => {
  isWeb.value = Capacitor.getPlatform() === 'web';
  await initialize();
  if (availablePackages.value.length > 0) {
    selectedPackage.value = availablePackages.value[0];
  }
});

function getPackageTitle(pkg: PurchasesPackage): string {
  const type = pkg.packageType;
  const titles: Record<string, string> = {
    'MONTHLY': 'Monthly',
    'ANNUAL': 'Annual',
    'WEEKLY': 'Weekly',
    'LIFETIME': 'Lifetime',
    'SIX_MONTH': 'Semi-annual',
    'THREE_MONTH': 'Quarterly',
  };
  return titles[type] || pkg.identifier;
}

function getPackagePeriod(pkg: PurchasesPackage): string {
  const type = pkg.packageType;
  const periods: Record<string, string> = {
    'MONTHLY': 'per month',
    'ANNUAL': 'per year',
    'WEEKLY': 'per week',
    'LIFETIME': 'one-time payment',
    'SIX_MONTH': 'every 6 months',
    'THREE_MONTH': 'every 3 months',
  };
  return periods[type] || '';
}

async function handlePurchase() {
  // If running on web, show alert
  if (isWeb.value) {
    alert('Purchases only work on native app (iOS/Android). Run on device to test.');
    return;
  }

  // If no packages available, show alert
  if (availablePackages.value.length === 0) {
    alert('No products available. Configure products in RevenueCat Dashboard and App Store Connect.');
    return;
  }

  if (!selectedPackage.value) {
    alert('Please select a plan to continue.');
    return;
  }

  try {
    const result = await purchasePackage(selectedPackage.value);
    if (result) {
      emit('purchased');
      emit('close');
    }
  } catch (e: any) {
    console.error('Purchase error:', e);
    alert('Purchase error: ' + (e.message || 'Please try again'));
  }
}

async function handleRestore() {
  if (isWeb.value) {
    alert('Restore only works on native app (iOS/Android).');
    return;
  }

  try {
    await restorePurchases();
    alert('Purchases restored successfully!');
    emit('close');
  } catch (e: any) {
    console.error('Restore error:', e);
    alert('Restore error: ' + (e.message || 'Please try again'));
  }
}
</script>

<style scoped>
.paywall-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 200;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.paywall-overlay.active {
  opacity: 1;
  visibility: visible;
}

.paywall-modal {
  background-color: #fff;
  border-radius: 24px 24px 0 0;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  transform: translateY(100%);
  transition: transform 0.3s ease;
  padding-bottom: env(safe-area-inset-bottom);
}

.paywall-modal.active {
  transform: translateY(0);
}

.paywall-header {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px;
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 10;
}

.close-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: #f3f4f6;
  color: #6b7280;
  transition: all 0.2s;
}

.close-btn:active {
  background-color: #e5e7eb;
}

.paywall-content {
  padding: 0 24px 24px;
  text-align: center;
  overflow-y: auto;
  flex: 1;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

.paywall-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #fef2f2 0%, #fce7f3 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.paywall-title {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.paywall-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin-bottom: 24px;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  text-align: left;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #374151;
}

.packages-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.package-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
}

.package-btn:active {
  transform: scale(0.98);
}

.package-btn.selected {
  background-color: #fef2f2;
  border-color: #e11d48;
}

.package-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.package-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.package-price {
  font-size: 20px;
  font-weight: 700;
  color: #e11d48;
}

.package-period {
  font-size: 13px;
  color: #6b7280;
}

.paywall-footer {
  padding: 20px 24px;
  border-top: 1px solid #f3f4f6;
}

.subscribe-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #e11d48 0%, #be123c 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border-radius: 14px;
  transition: all 0.2s;
  margin-bottom: 12px;
}

.subscribe-btn:active:not(:disabled) {
  transform: scale(0.98);
  opacity: 0.9;
}

.subscribe-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.restore-btn {
  width: 100%;
  padding: 12px;
  background: transparent;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  transition: all 0.2s;
  margin-bottom: 16px;
}

.restore-btn:active:not(:disabled) {
  background-color: #f3f4f6;
}

.terms-text {
  font-size: 11px;
  color: #9ca3af;
  line-height: 1.5;
}

.terms-text a {
  color: #6b7280;
  text-decoration: underline;
}
</style>
