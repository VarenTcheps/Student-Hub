export interface AuthService {
  signIn(email: string, password: string): Promise<{ user: any; token: string }>;
  signUp(email: string, password: string, data: any): Promise<{ user: any; token: string }>;
  signOut(): Promise<void>;
  getCurrentUser(): Promise<any | null>;
  onAuthStateChanged(callback: (user: any) => void): () => void;
}

export class MockAuthService implements AuthService {
  async signIn(email: string, password: string) {
    return { user: { id: 'mock-user', email }, token: 'mock-token' };
  }

  async signUp(email: string, password: string, data: any) {
    return { user: { id: 'mock-user', email, ...data }, token: 'mock-token' };
  }

  async signOut() {}

  async getCurrentUser() {
    return null;
  }

  onAuthStateChanged(callback: (user: any) => void) {
    callback(null);
    return () => {};
  }
}
