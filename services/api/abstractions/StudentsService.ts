import { Student } from '../../../types';
import { STUDENTS, getStudentById, getStudentsBySkill } from '../../../mocks/students';

export interface StudentsService {
  getStudents(filters?: any): Promise<Student[]>;
  getStudentById(id: string): Promise<Student | null>;
  getStudentsBySkill(skill: string): Promise<Student[]>;
  searchStudents(query: string): Promise<Student[]>;
}

export class MockStudentsService implements StudentsService {
  async getStudents(filters?: any) {
    let students = [...STUDENTS];
    if (filters?.skill) {
      students = students.filter(s => s.skills.some(sk => sk.toLowerCase() === filters.skill.toLowerCase()));
    }
    if (filters?.maxRate) {
      students = students.filter(s => s.hourlyRate <= filters.maxRate);
    }
    return students;
  }

  async getStudentById(id: string) {
    return getStudentById(id) || null;
  }

  async getStudentsBySkill(skill: string) {
    return getStudentsBySkill(skill);
  }

  async searchStudents(query: string) {
    const q = query.toLowerCase();
    return STUDENTS.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.skills.some(sk => sk.toLowerCase().includes(q)) ||
      s.university.toLowerCase().includes(q) ||
      s.bio.toLowerCase().includes(q)
    );
  }
}
