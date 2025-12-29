import * as SecureStore from 'expo-secure-store';
import { store } from '@store/index';
import {
  setCredentials,
  logout as logoutAction,
  setLoading,
  setError,
} from '@store/slices/authSlice';
import { apiClient } from '../api/client';
import { databaseService } from '../database/database';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface OAuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name?: string;
  };
}

class AuthService {
  private readonly ACCESS_TOKEN_KEY = 'accessToken';
  private readonly REFRESH_TOKEN_KEY = 'refreshToken';
  private readonly USER_KEY = 'user';

  async login(credentials: LoginCredentials): Promise<void> {
    try {
      store.dispatch(setLoading(true));
      store.dispatch(setError(null));

      const response = await apiClient.post<OAuthTokenResponse>(
        '/auth/login',
        credentials
      );

      await this.saveTokens(response.accessToken, response.refreshToken);
      await this.saveUser(response.user);
      
      store.dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        })
      );

      // Save user to database
      await databaseService.saveUser(response.user);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Login failed. Please try again.';
      store.dispatch(setError(errorMessage));
      throw error;
    } finally {
      store.dispatch(setLoading(false));
    }
  }

  async loginWithOAuth(provider: string): Promise<void> {
    try {
      store.dispatch(setLoading(true));
      store.dispatch(setError(null));

      // Initiate OAuth flow - this would typically open a browser
      const response = await apiClient.post<OAuthTokenResponse>(
        `/auth/oauth/${provider}`,
        {}
      );

      await this.saveTokens(response.accessToken, response.refreshToken);
      await this.saveUser(response.user);
      
      store.dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        })
      );

      await databaseService.saveUser(response.user);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'OAuth login failed. Please try again.';
      store.dispatch(setError(errorMessage));
      throw error;
    } finally {
      store.dispatch(setLoading(false));
    }
  }

  async logout(): Promise<void> {
    try {
      // Call logout endpoint if needed
      try {
        await apiClient.post('/auth/logout');
      } catch (error) {
        // Ignore logout API errors
      }

      // Clear secure storage
      await SecureStore.deleteItemAsync(this.ACCESS_TOKEN_KEY);
      await SecureStore.deleteItemAsync(this.REFRESH_TOKEN_KEY);
      await SecureStore.deleteItemAsync(this.USER_KEY);

      // Clear Redux state
      store.dispatch(logoutAction());
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  async checkAuthStatus(): Promise<boolean> {
    try {
      const accessToken = await SecureStore.getItemAsync(this.ACCESS_TOKEN_KEY);
      const refreshToken = await SecureStore.getItemAsync(this.REFRESH_TOKEN_KEY);
      const userStr = await SecureStore.getItemAsync(this.USER_KEY);

      if (accessToken && refreshToken && userStr) {
        const user = JSON.parse(userStr);
        store.dispatch(
          setCredentials({
            user,
            accessToken,
            refreshToken,
          })
        );
        return true;
      }

      return false;
    } catch (error) {
      console.error('Auth check error:', error);
      return false;
    }
  }

  async refreshAccessToken(): Promise<string | null> {
    try {
      const refreshToken = await SecureStore.getItemAsync(this.REFRESH_TOKEN_KEY);
      if (!refreshToken) {
        return null;
      }

      const response = await apiClient.post<{
        accessToken: string;
        refreshToken?: string;
      }>('/auth/refresh', { refreshToken });

      await SecureStore.setItemAsync(
        this.ACCESS_TOKEN_KEY,
        response.accessToken
      );
      if (response.refreshToken) {
        await SecureStore.setItemAsync(
          this.REFRESH_TOKEN_KEY,
          response.refreshToken
        );
      }

      return response.accessToken;
    } catch (error) {
      console.error('Token refresh error:', error);
      await this.logout();
      return null;
    }
  }

  private async saveTokens(
    accessToken: string,
    refreshToken: string
  ): Promise<void> {
    await SecureStore.setItemAsync(this.ACCESS_TOKEN_KEY, accessToken);
    await SecureStore.setItemAsync(this.REFRESH_TOKEN_KEY, refreshToken);
  }

  private async saveUser(user: { id: string; email: string; name?: string }): Promise<void> {
    await SecureStore.setItemAsync(this.USER_KEY, JSON.stringify(user));
  }

  async getStoredAccessToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(this.ACCESS_TOKEN_KEY);
  }

  async getStoredRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(this.REFRESH_TOKEN_KEY);
  }
}

export const authService = new AuthService();

