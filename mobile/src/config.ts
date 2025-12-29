/**
 * Application configuration
 * Environment variables prefixed with EXPO_PUBLIC_ are available at build time
 */

export const config = {
  // Demo mode: when enabled, shows placeholder data instead of requiring authentication
  isDemoMode: process.env.EXPO_PUBLIC_DEMO === 'true' || process.env.EXPO_PUBLIC_DEMO === '1',
  
  // API configuration
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000',
} as const;

