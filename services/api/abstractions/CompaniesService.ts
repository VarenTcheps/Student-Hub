import { Company } from '../../../types';
import { COMPANIES, getCompanyById } from '../../../mocks/companies';

export interface CompaniesService {
  getCompanies(filters?: any): Promise<Company[]>;
  getCompanyById(id: string): Promise<Company | null>;
  searchCompanies(query: string): Promise<Company[]>;
}

export class MockCompaniesService implements CompaniesService {
  async getCompanies(filters?: any) {
    return [...COMPANIES];
  }

  async getCompanyById(id: string) {
    return getCompanyById(id) || null;
  }

  async searchCompanies(query: string) {
    const q = query.toLowerCase();
    return COMPANIES.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.industry.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }
}
