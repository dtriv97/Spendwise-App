# Spendwise App

Source code for a budget tracking payments app using the newly developed NZ Open Banking protocols.

## Project Structure

```
Spendwise-App/
├── mobile/                    # React Native Expo mobile app
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── screens/          # Screen components
│   │   ├── store/            # Redux store and slices
│   │   ├── services/          # API, database, and auth services
│   │   ├── types/            # TypeScript type definitions
│   │   ├── utils/            # Helper functions
│   │   └── constants/       # App constants
│   ├── app/                  # Expo Router screens
│   └── package.json
│
└── backend/                   # Minimal backend microservices
    └── services/
        ├── auth-service/      # OAuth handler for NZ Open Banking
        ├── bank-service/      # Bank API integration
        └── budget-service/    # Budget calculation service
```

## Tech Stack

### Mobile App
- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **UI Library**: React Native Paper (Material Design)
- **Database**: SQLite (expo-sqlite)
- **Navigation**: Expo Router
- **Security**: Expo Secure Store for token storage

### Backend Services
- **Runtime**: Node.js (LTS)
- **Language**: TypeScript
- **Framework**: Express.js
- **Architecture**: Microservices

## Getting Started

### Prerequisites
- Node.js (LTS version)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android development)

### Mobile App Setup

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration values.

   **Demo Mode**: To see the app with placeholder data (useful for UI development), set `EXPO_PUBLIC_DEMO=true` in your `.env` file. When enabled, the app will show demo accounts, transactions, and budgets without requiring authentication. Set it to `false` or remove it to use the normal authentication flow.

5. Start the development server:
```bash
npm start
```

### Backend Services Setup

Each service can be run independently:

#### Auth Service
```bash
cd backend/services/auth-service
npm install
cp .env.example .env
# Update .env with your values
npm run dev
```

#### Bank Service
```bash
cd backend/services/bank-service
npm install
cp .env.example .env
# Update .env with your values
npm run dev
```

#### Budget Service
```bash
cd backend/services/budget-service
npm install
cp .env.example .env
# Update .env with your values
npm run dev
```

## Architecture

### Mobile App Architecture

- **Redux Store**: Centralized state management with slices for auth, transactions, budgets, and app state
- **SQLite Database**: Local storage for offline-first functionality
- **API Client**: Axios-based client with automatic token refresh
- **Secure Storage**: Tokens stored securely using Expo Secure Store

### Backend Architecture

- **Microservices**: Three independent services for auth, banking, and budget calculations
- **RESTful APIs**: Each service exposes REST endpoints
- **OAuth 2.0**: Authentication flow for NZ Open Banking integration

## Security Considerations

- Tokens stored in secure storage (Expo Secure Store)
- Environment variables for sensitive configuration
- HTTPS required for production
- Certificate pinning recommended for NZ Open Banking APIs
- SQLite encryption for sensitive local data

## Development

### Code Quality
- ESLint for linting
- Prettier for code formatting
- TypeScript for type safety

### Database Migrations
The SQLite database schema is defined in `mobile/src/services/database/schema.ts`. The database is automatically initialized on app start.

## Next Steps

1. Implement authentication flow with NZ Open Banking
2. Integrate bank API endpoints
3. Build transaction fetching and caching
4. Create budget tracking UI
5. Implement offline sync mechanism
6. Add testing setup (Jest + React Native Testing Library)

## License

[Add your license here]
