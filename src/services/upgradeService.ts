import { PackageType } from '../types';
import { applyUpgradeForUser, getTransactionsDesc } from '../data/localData';

export const upgradeService = {
  async autoActivateUpgrade(userId: string, data: {
    name: string,
    email: string,
    phone: string,
    packageType: PackageType,
    paymentMethod: string,
    notes?: string
  }) {
    try {
      const updatedFields = applyUpgradeForUser(userId, data);
      return { success: true, updatedFields };
    } catch (error: any) {
      console.error('Auto activation error:', error);
      return { success: false, error: error.message };
    }
  },

  async getAllTransactions() {
    try {
      return getTransactionsDesc();
    } catch (error) {
      console.error('Fetch transactions error:', error);
      return [];
    }
  }
};