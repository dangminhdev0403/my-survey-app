export type PackageType = 'FREE' | 'BASIC_VIP' | 'PRACTICE_VIP' | 'ADVANCED_VIP';
export type PackageStatus = 'PENDING' | 'ACTIVE' | 'EXPIRED';

export interface UpgradeRequest {
  id: string;
  userId: string;
  uid: string;
  name: string;
  email: string;
  phone: string;
  packageType: PackageType;
  paymentMethod: string;
  notes?: string;
  createdAt: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface UserProfile {
  name: string;
  email: string;
  targetUni: string;
  targetScore: string;
  hasCompletedTest: boolean;
  roadmap?: any;
  packageType: PackageType;
  packageStatus: PackageStatus;
  premiumStatus?: 'active' | 'none';
  approvalStatus?: 'NONE' | 'PENDING' | 'APPROVED' | 'REJECTED';
  activatedAt?: number;
  expirationDate?: number;
  isAdmin?: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  packageType: PackageType;
  amount: string;
  paymentMethod: string;
  status: 'COMPLETED' | 'FAILED';
  createdAt: number;
  notes?: string;
}
