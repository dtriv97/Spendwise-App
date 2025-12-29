import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useAppSelector } from '../src/store/hooks';

export default function HomeScreen() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Welcome to Spendwise
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        {isAuthenticated
          ? 'You are logged in'
          : 'Please log in to get started'}
      </Text>
      <Button mode="contained" onPress={() => {}} style={styles.button}>
        Get Started
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 30,
    textAlign: 'center',
    opacity: 0.7,
  },
  button: {
    marginTop: 20,
  },
});

