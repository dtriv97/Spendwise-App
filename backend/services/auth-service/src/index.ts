import express, { Request, Response } from 'express';
import cors from 'cors';
import { config } from './config';

const app = express();

app.use(cors({ origin: config.cors.origin }));
app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'auth-service' });
});

// OAuth initiation endpoint
app.post('/auth/oauth/:provider', async (req: Request, res: Response) => {
  try {
    const { provider } = req.params;
    
    // TODO: Implement OAuth flow for NZ Open Banking
    // This would typically:
    // 1. Generate OAuth authorization URL
    // 2. Redirect user to bank's authorization page
    // 3. Handle callback with authorization code
    // 4. Exchange code for tokens
    
    res.json({
      message: `OAuth flow initiated for ${provider}`,
      authUrl: `${config.nzOpenBanking.authUrl}?client_id=${config.nzOpenBanking.clientId}&redirect_uri=${config.nzOpenBanking.redirectUri}&response_type=code`,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Token refresh endpoint
app.post('/auth/refresh', async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token required' });
    }
    
    // TODO: Implement token refresh logic
    // This would:
    // 1. Validate refresh token
    // 2. Generate new access token
    // 3. Optionally generate new refresh token
    
    res.json({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    });
  } catch (error: any) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
});

// Login endpoint (for non-OAuth authentication if needed)
app.post('/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // TODO: Implement login logic
    // For NZ Open Banking, this might not be needed if using OAuth only
    
    res.json({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      user: {
        id: 'user-id',
        email,
        name: 'User Name',
      },
    });
  } catch (error: any) {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Logout endpoint
app.post('/auth/logout', async (req: Request, res: Response) => {
  try {
    // TODO: Implement logout logic (invalidate tokens, etc.)
    res.json({ message: 'Logged out successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Auth service running on port ${PORT}`);
});

