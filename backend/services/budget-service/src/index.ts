import express, { Request, Response } from 'express';
import cors from 'cors';
import { config } from './config';

const app = express();

app.use(cors({ origin: config.cors.origin }));
app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'budget-service' });
});

// Calculate budget spending
app.post('/budget/calculate', async (req: Request, res: Response) => {
  try {
    const { budgetId, transactions, startDate, endDate } = req.body;
    
    // TODO: Implement budget calculation logic
    // This would:
    // 1. Filter transactions by date range and category
    // 2. Calculate total spent
    // 3. Compare against budget limit
    // 4. Return spending analysis
    
    const totalSpent = transactions?.reduce(
      (sum: number, txn: any) => sum + Math.abs(txn.amount),
      0
    ) || 0;
    
    res.json({
      budgetId,
      totalSpent,
      remaining: 1000 - totalSpent, // Example budget
      percentageUsed: (totalSpent / 1000) * 100,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get budget recommendations
app.get('/budget/recommendations', async (req: Request, res: Response) => {
  try {
    const { spendingHistory } = req.query;
    
    // TODO: Implement budget recommendation logic
    // This would analyze spending patterns and suggest budgets
    
    res.json({
      recommendations: [
        {
          category: 'Food & Dining',
          suggestedAmount: 500,
          period: 'monthly',
        },
      ],
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Budget service running on port ${PORT}`);
});

