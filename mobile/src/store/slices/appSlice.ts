import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AppState {
  isOnline: boolean;
  isLoading: boolean;
  error: string | null;
  theme: 'light' | 'dark';
}

const initialState: AppState = {
  isOnline: true,
  isLoading: false,
  error: null,
  theme: 'light',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setOnlineStatus,
  setLoading,
  setError,
  setTheme,
  clearError,
} = appSlice.actions;
export default appSlice.reducer;

