import { Job, PostJobFormData } from '../../../types';
import { JOBS, getJobById, getJobsByCategory, getFeaturedJobs, getUrgentJobs } from '../../../mocks/jobs';

export interface JobsService {
  getJobs(filters?: any): Promise<Job[]>;
  getJobById(id: string): Promise<Job | null>;
  getJobsByCategory(category: string): Promise<Job[]>;
  getFeaturedJobs(): Promise<Job[]>;
  getUrgentJobs(): Promise<Job[]>;
  createJob(data: PostJobFormData): Promise<Job>;
  searchJobs(query: string): Promise<Job[]>;
}

export class MockJobsService implements JobsService {
  async getJobs(filters?: any) {
    let jobs = [...JOBS];
    if (filters?.category && filters.category !== 'all') {
      jobs = jobs.filter(j => j.category === filters.category);
    }
    if (filters?.employerType && filters.employerType !== 'all') {
      jobs = jobs.filter(j => j.employerType === filters.employerType);
    }
    if (filters?.maxBudget) {
      jobs = jobs.filter(j => j.budget <= filters.maxBudget);
    }
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
      );
    }
    return jobs;
  }

  async getJobById(id: string) {
    return getJobById(id) || null;
  }

  async getJobsByCategory(category: string) {
    return getJobsByCategory(category);
  }

  async getFeaturedJobs() {
    return getFeaturedJobs();
  }

  async getUrgentJobs() {
    return getUrgentJobs();
  }

  async createJob(data: PostJobFormData) {
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: data.title,
      description: data.description,
      category: data.category,
      location: data.location,
      coordinates: { latitude: 37.7749, longitude: -122.4194 },
      budget: data.budget,
      budgetType: data.budgetType,
      date: data.date,
      startTime: data.startTime,
      endTime: data.endTime,
      duration: 'flexible',
      employerId: 'mock-employer',
      employerType: data.employerType,
      status: 'open',
      skills: data.skills.split(',').map(s => s.trim()).filter(Boolean),
      requirements: [],
      images: data.images,
      featured: false,
      urgent: false,
      createdAt: new Date().toISOString(),
      rating: 0,
      reviewCount: 0,
    };
    return newJob;
  }

  async searchJobs(query: string) {
    const q = query.toLowerCase();
    return JOBS.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q) ||
      j.category.toLowerCase().includes(q) ||
      j.skills.some(s => s.toLowerCase().includes(q))
    );
  }
}
