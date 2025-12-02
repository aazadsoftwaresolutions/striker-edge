import { create } from 'zustand';
import { User } from '../services/authService';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (user: User) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  signIn: (user) =>
    set({
      user,
      isAuthenticated: true,
    }),
  signOut: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),
}));


