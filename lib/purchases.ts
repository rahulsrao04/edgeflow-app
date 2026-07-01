import Purchases, { LOG_LEVEL } from 'react-native-purchases';
import { Platform } from 'react-native';

const IOS_KEY = 'appl_YOUR_IOS_KEY_HERE';
const ANDROID_KEY = 'goog_YOUR_ANDROID_KEY_HERE';

export function initPurchases() {
  Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
  if (Platform.OS === 'ios') {
    Purchases.configure({ apiKey: IOS_KEY });
  } else {
    Purchases.configure({ apiKey: ANDROID_KEY });
  }
}

export async function checkProAccess(): Promise<boolean> {
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    return customerInfo.entitlements.active['pro'] !== undefined;
  } catch {
    return false;
  }
}

export async function purchasePro(): Promise<{ success: boolean; cancelled: boolean }> {
  try {
    const offerings = await Purchases.getOfferings();
    const pkg = offerings.current?.availablePackages[0];
    if (!pkg) return { success: false, cancelled: false };
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    const success = customerInfo.entitlements.active['pro'] !== undefined;
    return { success, cancelled: false };
  } catch (e: any) {
    if (e.userCancelled) return { success: false, cancelled: true };
    return { success: false, cancelled: false };
  }
}

export async function restorePurchases(): Promise<boolean> {
  try {
    const customerInfo = await Purchases.restorePurchases();
    return customerInfo.entitlements.active['pro'] !== undefined;
  } catch {
    return false;
  }
}