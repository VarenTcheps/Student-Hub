import { Review } from '../../../types';

export interface ReviewsService {
  getReviewsForUser(userId: string): Promise<Review[]>;
  getReviewsForJob(jobId: string): Promise<Review[]>;
  createReview(review: Omit<Review, 'id' | 'date'>): Promise<Review>;
}

export class MockReviewsService implements ReviewsService {
  async getReviewsForUser(userId: string) {
    return [];
  }

  async getReviewsForJob(jobId: string) {
    return [];
  }

  async createReview(data: Omit<Review, 'id' | 'date'>) {
    return {
      id: `rev_${Date.now()}`,
      ...data,
      date: new Date().toISOString(),
    };
  }
}
