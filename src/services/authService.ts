import { apiClient } from './apiClient';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export const authService = {
  // Mocked login for now
  async login(payload: LoginRequest): Promise<User> {
    // Replace with: const { data } = await apiClient.post('/auth/login', payload);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      id: '1',
      name: 'Demo User',
      email: payload.email,
    };
  },

  // Mocked register for now
  async register(payload: RegisterRequest): Promise<User> {
    // Replace with: const { data } = await apiClient.post('/auth/register', payload);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      id: '2',
      name: payload.name,
      email: payload.email,
    };
  },
};


