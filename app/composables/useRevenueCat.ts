import { ref, computed } from 'vue';
import { Capacitor } from '@capacitor/core';
import {
  Purchases,
  type CustomerInfo,
  type PurchasesOfferings,
  type PurchasesPackage,
  LOG_LEVEL,
} from '@revenuecat/purchases-capacitor';

// RevenueCat API Keys
const REVENUECAT_IOS_API_KEY = 'test_ZYsfJZfuHqKplZYEbgnsLtbCepW';
const REVENUECAT_ANDROID_API_KEY = 'test_ZYsfJZfuHqKplZYEbgnsLtbCepW';

// Global state
const isInitialized = ref(false);
const customerInfo = ref<CustomerInfo | null>(null);
const offerings = ref<PurchasesOfferings | null>(null);
const isLoading = ref(false);
const error = ref<string | null>(null);

// Computed
const isPremium = computed(() => {
  if (!customerInfo.value) return false;
  // Check the entitlement you configured in RevenueCat
  return customerInfo.value.entitlements.active['premium'] !== undefined;
});

const currentOffering = computed(() => {
  return offerings.value?.current ?? null;
});

const availablePackages = computed(() => {
  return currentOffering.value?.availablePackages ?? [];
});

export function useRevenueCat() {
  /**
   * Initialize the RevenueCat SDK
   */
  async function initialize() {
    if (isInitialized.value) return;

    const platform = Capacitor.getPlatform();

    // RevenueCat only works on native devices
    if (platform === 'web') {
      console.log('RevenueCat: Running on web, SDK not initialized');
      return;
    }

    try {
      isLoading.value = true;
      error.value = null;

      // Set log level (use DEBUG during development)
      await Purchases.setLogLevel({ level: LOG_LEVEL.DEBUG });

      // Initialize with the correct key based on platform
      const apiKey = platform === 'ios'
        ? REVENUECAT_IOS_API_KEY
        : REVENUECAT_ANDROID_API_KEY;

      await Purchases.configure({
        apiKey,
        // appUserID: 'optional_user_id', // Optional: User ID from your system
      });

      isInitialized.value = true;

      // Fetch initial customer info
      await fetchCustomerInfo();
      await fetchOfferings();

      // Set up listener for customer status changes
      Purchases.addCustomerInfoUpdateListener((info) => {
        customerInfo.value = info.customerInfo;
        console.log('RevenueCat: Customer info updated', info);
      });

      console.log('RevenueCat: Initialized successfully');
    } catch (e: any) {
      error.value = e.message || 'Error initializing RevenueCat';
      console.error('RevenueCat: Initialization error', e);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch customer info (active subscriptions, etc)
   */
  async function fetchCustomerInfo() {
    try {
      const result = await Purchases.getCustomerInfo();
      customerInfo.value = result.customerInfo;
      return result.customerInfo;
    } catch (e: any) {
      console.error('RevenueCat: Error fetching customer info', e);
      throw e;
    }
  }

  /**
   * Fetch available offerings (products configured in RevenueCat)
   */
  async function fetchOfferings() {
    try {
      const result = await Purchases.getOfferings();
      offerings.value = result.offerings;
      return result.offerings;
    } catch (e: any) {
      console.error('RevenueCat: Error fetching offerings', e);
      throw e;
    }
  }

  /**
   * Purchase a package
   */
  async function purchasePackage(pkg: PurchasesPackage) {
    try {
      isLoading.value = true;
      error.value = null;

      const result = await Purchases.purchasePackage({ aPackage: pkg });
      customerInfo.value = result.customerInfo;

      console.log('RevenueCat: Purchase successful', result);
      return result;
    } catch (e: any) {
      // User cancelled the purchase
      if (e.userCancelled) {
        console.log('RevenueCat: User cancelled purchase');
        return null;
      }

      error.value = e.message || 'Error processing purchase';
      console.error('RevenueCat: Purchase error', e);
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Restore previous purchases
   */
  async function restorePurchases() {
    try {
      isLoading.value = true;
      error.value = null;

      const result = await Purchases.restorePurchases();
      customerInfo.value = result.customerInfo;

      console.log('RevenueCat: Purchases restored', result);
      return result;
    } catch (e: any) {
      error.value = e.message || 'Error restoring purchases';
      console.error('RevenueCat: Error restoring', e);
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Set user ID (to link purchases to your system)
   */
  async function setUserId(userId: string) {
    try {
      const result = await Purchases.logIn({ appUserID: userId });
      customerInfo.value = result.customerInfo;
      return result;
    } catch (e: any) {
      console.error('RevenueCat: Error setting user ID', e);
      throw e;
    }
  }

  /**
   * Remove user link (logout)
   */
  async function logout() {
    try {
      const result = await Purchases.logOut();
      customerInfo.value = result.customerInfo;
      return result;
    } catch (e: any) {
      console.error('RevenueCat: Logout error', e);
      throw e;
    }
  }

  return {
    // State
    isInitialized,
    customerInfo,
    offerings,
    isLoading,
    error,

    // Computed
    isPremium,
    currentOffering,
    availablePackages,

    // Methods
    initialize,
    fetchCustomerInfo,
    fetchOfferings,
    purchasePackage,
    restorePurchases,
    setUserId,
    logout,
  };
}
