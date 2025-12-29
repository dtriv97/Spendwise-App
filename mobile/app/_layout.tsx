import { Stack } from 'expo-router';
import { Provider as PaperProvider } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '../src/store';
import { useEffect } from 'react';
import { databaseService } from '../src/services/database/database';
import { lightTheme } from '../src/constants/theme';

export default function RootLayout() {
  useEffect(() => {
    // Initialize database on app start
    databaseService.initialize().catch((error) => {
      console.error('Failed to initialize database:', error);
    });
  }, []);

  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={lightTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
        </Stack>
      </PaperProvider>
    </ReduxProvider>
  );
}

