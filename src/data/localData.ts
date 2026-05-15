import { PackageType, Transaction, UserProfile } from '../types';
import localDataJson from './localData.json';

export interface TestResultItem {
  id: string;
  subject: string;
  isCorrect: boolean;
}

export interface EntranceTestRecord {
  hasCompletedTest: boolean;
  testResults: TestResultItem[];
  roadmap: any;
  lastTestAt: string;
}

interface LocalDataState {
  userProfilePatches: Record<string, Partial<UserProfile>>;
  transactions: Transaction[];
  entranceTests: Record<string, EntranceTestRecord>;
}

export const localData: LocalDataState = localDataJson as LocalDataState;

const amountMap: Record<PackageType, string> = {
  FREE: '0',
  BASIC_VIP: '349.000',
  PRACTICE_VIP: '499.000',
  ADVANCED_VIP: '599.000'
};

export function applyUpgradeForUser(
  userId: string,
  data: {
    name: string;
    email: string;
    phone: string;
    packageType: PackageType;
    paymentMethod: string;
    notes?: string;
  }
) {
  const activatedAt = Date.now();
  const expirationDate = activatedAt + 365 * 24 * 60 * 60 * 1000;

  const updatedFields: Partial<UserProfile> = {
    packageType: data.packageType,
    packageStatus: 'ACTIVE',
    premiumStatus: 'active',
    approvalStatus: 'APPROVED',
    activatedAt,
    expirationDate
  };

  localData.userProfilePatches[userId] = {
    ...(localData.userProfilePatches[userId] || {}),
    ...updatedFields
  };

  const transaction: Transaction = {
    id: `tx_${activatedAt}`,
    userId,
    userName: data.name,
    userEmail: data.email,
    userPhone: data.phone,
    packageType: data.packageType,
    amount: amountMap[data.packageType],
    paymentMethod: data.paymentMethod,
    status: 'COMPLETED',
    createdAt: activatedAt,
    notes: data.notes || ''
  };

  localData.transactions.unshift(transaction);

  return updatedFields;
}

export function getTransactionsDesc() {
  return [...localData.transactions].sort((a, b) => b.createdAt - a.createdAt);
}

export function saveEntranceTestRecord(
  userId: string,
  record: Omit<EntranceTestRecord, 'lastTestAt'>
) {
  const payload: EntranceTestRecord = {
    ...record,
    lastTestAt: new Date().toISOString()
  };

  localData.entranceTests[userId] = payload;
  localData.userProfilePatches[userId] = {
    ...(localData.userProfilePatches[userId] || {}),
    hasCompletedTest: true,
    roadmap: payload.roadmap
  };

  return payload;
}

export function getUserProfilePatch(userId: string) {
  return localData.userProfilePatches[userId] || null;
}

export function saveInitialUserProfile(userId: string, profile: Partial<UserProfile>) {
  localData.userProfilePatches[userId] = {
    ...(localData.userProfilePatches[userId] || {}),
    ...profile
  };
}
