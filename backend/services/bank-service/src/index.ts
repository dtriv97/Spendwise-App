import express, { Request, Response } from 'express';
import cors from 'cors';
import { config } from './config';

const app = express();

app.use(cors({ origin: config.cors.origin }));
app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'bank-service' });
});

// Get user accounts
app.get('/bank/accounts', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization header required' });
    }
    
    // TODO: Implement NZ Open Banking API integration
    // This would:
    // 1. Validate access token
    // 2. Call NZ Open Banking API to get accounts
    // 3. Transform and return account data
    
    res.json({
      accounts: [
        {
          id: 'account-1',
          accountNumber: '1234567890',
          accountName: 'Everyday Account',
          accountType: 'transaction',
          balance: 5000.0,
          currency: 'NZD',
          bankName: 'Example Bank',
        },
      ],
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get account details
app.get('/bank/accounts/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization header required' });
    }
    
    // TODO: Implement account details fetch from NZ Open Banking API
    
    res.json({
      id,
      accountNumber: '1234567890',
      accountName: 'Everyday Account',
      accountType: 'transaction',
      balance: 5000.0,
      currency: 'NZD',
      bankName: 'Example Bank',
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get transactions
app.get('/bank/transactions', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    const { accountId, fromDate, toDate, limit } = req.query;
    
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization header required' });
    }
    
    // TODO: Implement transaction fetching from NZ Open Banking API
    // This would:
    // 1. Validate access token
    // 2. Call NZ Open Banking API with filters
    // 3. Transform and return transaction data
    
    res.json({
      transactions: [
        {
          id: 'txn-1',
          accountId: accountId || 'account-1',
          amount: 100.0,
          currency: 'NZD',
          description: 'Coffee purchase',
          date: new Date().toISOString(),
          type: 'debit',
          merchant: 'Coffee Shop',
        },
      ],
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Bank service running on port ${PORT}`);
});

