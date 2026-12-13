import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import axios from 'axios';

import authService from '../services/authService';
import { getApiErrorMessage } from '../utils/apiError';

import type {
  LoginCredentials,
  RegisterCredentials,
  User,
} from '../types/auth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  authError: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshUser = useCallback(async (): Promise<User | null> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      setUser(null);
      if (!axios.isAxiosError(error) || error.response?.status !== 401) {
        setAuthError(
          getApiErrorMessage(error, 'Unable to verify your ProjectFlow session.'),
        );
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    const authenticatedUser = await authService.login(credentials);
    setUser(authenticatedUser);
    setAuthError(null);
  };

  const register = async (
    credentials: RegisterCredentials,
  ): Promise<void> => {
    const registeredUser = await authService.register(credentials);
    setUser(registeredUser);
    setAuthError(null);
  };

  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setAuthError(null);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: user !== null,
        authError,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }

  return context;
}
