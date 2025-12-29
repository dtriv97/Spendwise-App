import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text as RNText,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Card, Divider } from 'react-native-paper';
import { useAppSelector } from '../src/store/hooks';
import {
  formatCurrency,
  formatDate,
  calculateBudgetProgress,
} from '../src/utils';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const accounts = useAppSelector(state => state.transactions.accounts);
  const transactions = useAppSelector(state => state.transactions.transactions);
  const budgets = useAppSelector(state => state.budgets.budgets);

  // Get primary account (first account or default)
  const primaryAccount =
    Array.isArray(accounts) && accounts.length > 0 ? accounts[0] : null;

  // Get last 5 transactions, sorted by date (most recent first)
  const recentTransactions = Array.isArray(transactions)
    ? [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)
    : [];

  // Get current month's budget (for demo, using first monthly budget)
  const currentBudget =
    Array.isArray(budgets) && budgets.length > 0
      ? budgets.find(b => b.period === 'monthly') || budgets[0]
      : null;

  // Calculate budget progress percentage
  const budgetProgress = currentBudget
    ? calculateBudgetProgress(currentBudget.spent, currentBudget.amount)
    : 0;

  // Determine gradient colors based on budget usage
  const getBudgetColors = (): [string, string] => {
    if (!currentBudget) return ['#e0e0e0', '#bdbdbd'];
    if (budgetProgress >= 100) return ['#f44336', '#d32f2f']; // Red when over
    if (budgetProgress >= 75) return ['#ff9800', '#f57c00']; // Orange when close
    if (budgetProgress >= 50) return ['#ffc107', '#ffa000']; // Yellow-amber
    return ['#4caf50', '#388e3c']; // Green when safe
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={[styles.container, styles.centerContent]}>
          <RNText style={styles.title}>Welcome to Spendwise</RNText>
          <RNText style={styles.subtitle}>Please log in to get started</RNText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Bank Balance Section */}
        <Card style={styles.balanceCard} mode="elevated">
          <Card.Content>
            <Text variant="labelLarge" style={styles.balanceLabel}>
              Current Balance
            </Text>
            <Text variant="displaySmall" style={styles.balanceAmount}>
              {primaryAccount
                ? formatCurrency(
                    primaryAccount.balance,
                    primaryAccount.currency
                  )
                : formatCurrency(0)}
            </Text>
            {primaryAccount && (
              <Text variant="bodySmall" style={styles.accountName}>
                {primaryAccount.accountName}
              </Text>
            )}
          </Card.Content>
        </Card>

        {/* Quick Pay Button */}
        <TouchableOpacity
          style={styles.quickPayButton}
          onPress={() => {
            // Placeholder for quick pay functionality
            console.log('Quick pay pressed');
          }}
        >
          <LinearGradient
            colors={['#6200ee', '#7c4dff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.quickPayGradient}
          >
            <Text variant="titleMedium" style={styles.quickPayText}>
              💳 Quick Pay
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Budget Usage Section */}
        {currentBudget && (
          <Card style={styles.budgetCard} mode="elevated">
            <Card.Content>
              <View style={styles.budgetHeader}>
                <Text variant="titleMedium" style={styles.budgetTitle}>
                  Budget Usage
                </Text>
                <Text variant="bodySmall" style={styles.budgetPeriod}>
                  {currentBudget.name}
                </Text>
              </View>
              <View style={styles.budgetAmounts}>
                <Text variant="headlineSmall" style={styles.budgetSpent}>
                  {formatCurrency(currentBudget.spent, currentBudget.currency)}
                </Text>
                <Text variant="bodyMedium" style={styles.budgetTotal}>
                  /{' '}
                  {formatCurrency(currentBudget.amount, currentBudget.currency)}
                </Text>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBackground}>
                  <LinearGradient
                    colors={getBudgetColors()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                      styles.progressBarFill,
                      { width: `${Math.min(budgetProgress, 100)}%` },
                    ]}
                  />
                </View>
              </View>
              <Text variant="bodySmall" style={styles.budgetPercentage}>
                {budgetProgress.toFixed(0)}% used
              </Text>
            </Card.Content>
          </Card>
        )}

        {/* Recent Transactions Section */}
        <Card style={styles.transactionsCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Recent Transactions
            </Text>
            <Divider style={styles.divider} />
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction, index) => (
                <View key={transaction.id}>
                  <View style={styles.transactionItem}>
                    <View style={styles.transactionLeft}>
                      <Text
                        variant="bodyLarge"
                        style={styles.transactionDescription}
                      >
                        {transaction.description ||
                          transaction.merchant ||
                          'Transaction'}
                      </Text>
                      <Text variant="bodySmall" style={styles.transactionDate}>
                        {formatDate(transaction.date)}
                      </Text>
                    </View>
                    <Text
                      variant="titleMedium"
                      style={[
                        styles.transactionAmount,
                        transaction.type === 'credit'
                          ? styles.creditAmount
                          : styles.debitAmount,
                      ]}
                    >
                      {transaction.type === 'credit' ? '+' : '-'}
                      {formatCurrency(
                        Math.abs(transaction.amount),
                        transaction.currency
                      )}
                    </Text>
                  </View>
                  {index < recentTransactions.length - 1 && (
                    <Divider style={styles.transactionDivider} />
                  )}
                </View>
              ))
            ) : (
              <Text variant="bodyMedium" style={styles.emptyState}>
                No transactions yet
              </Text>
            )}
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  balanceCard: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  balanceLabel: {
    opacity: 0.7,
    marginBottom: 4,
  },
  balanceAmount: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  accountName: {
    opacity: 0.6,
  },
  quickPayButton: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickPayGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickPayText: {
    color: '#fff',
    fontWeight: '600',
  },
  budgetCard: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  budgetTitle: {
    fontWeight: '600',
  },
  budgetPeriod: {
    opacity: 0.6,
  },
  budgetAmounts: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  budgetSpent: {
    fontWeight: 'bold',
  },
  budgetTotal: {
    opacity: 0.6,
    marginLeft: 4,
  },
  progressBarContainer: {
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
  },
  budgetPercentage: {
    opacity: 0.7,
    textAlign: 'right',
  },
  transactionsCard: {
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  divider: {
    marginBottom: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  transactionLeft: {
    flex: 1,
    marginRight: 12,
  },
  transactionDescription: {
    fontWeight: '500',
    marginBottom: 4,
  },
  transactionDate: {
    opacity: 0.6,
  },
  transactionAmount: {
    fontWeight: '600',
  },
  creditAmount: {
    color: '#4caf50',
  },
  debitAmount: {
    color: '#212121',
  },
  transactionDivider: {
    marginLeft: 0,
  },
  emptyState: {
    textAlign: 'center',
    opacity: 0.6,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
    opacity: 0.7,
    color: '#000',
  },
});
