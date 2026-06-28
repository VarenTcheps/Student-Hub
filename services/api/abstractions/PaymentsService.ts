export interface PaymentsService {
  createPayment(amount: number, jobId: string): Promise<{ id: string; status: string }>;
  processPayout(amount: number, userId: string): Promise<{ id: string; status: string }>;
  getTransactionHistory(userId: string): Promise<any[]>;
}

export class MockPaymentsService implements PaymentsService {
  async createPayment(amount: number, jobId: string) {
    return { id: `pay_${Date.now()}`, status: 'completed' };
  }

  async processPayout(amount: number, userId: string) {
    return { id: `payout_${Date.now()}`, status: 'pending' };
  }

  async getTransactionHistory(userId: string) {
    return [];
  }
}
