# Environment Variables Setup

This document explains how to configure environment variables for the monorepo.

## Quick Start

1. Copy the example files to create your local environment files:
   ```bash
   # Backend
   cp backend/.env.example backend/.env

   # Frontend
   cp frontend/.env.example frontend/.env
   ```

2. Update the values in the `.env` files according to your needs.

## Backend Environment Variables

Located in: `backend/.env`

### Application Configuration
- **NODE_ENV**: Environment mode (`development`, `production`, `test`)
- **PORT**: Port number for the backend server (default: `3000`)

### Database Configuration
- **DATABASE_URL**: Database connection string
  - SQLite: `file:./dev.db`
  - PostgreSQL: `postgresql://user:password@localhost:5432/dbname`

### CORS Configuration
- **CORS_ORIGINS**: Comma-separated list of allowed origins
  - Example: `http://localhost:5173,http://localhost:5174,http://localhost:3000`

### API Configuration
- **API_PREFIX**: Base path for all API endpoints (default: `api`)
- **API_VERSION**: API version number (default: `1`)

## Frontend Environment Variables

Located in: `frontend/.env`

### API Configuration
- **VITE_API_URL**: Backend API base URL
  - Example: `http://localhost:3000/api/v1`
  - Note: Vite requires environment variables to be prefixed with `VITE_`

## Security Notes

- **.env files are gitignored** and should NEVER be committed to version control
- **.env.example files** are committed and serve as templates
- Always use different values in production
- Database files (*.db, *.sqlite) are also gitignored

## Accessing Environment Variables

### Backend (NestJS)
```typescript
const port = parseInt(process.env.PORT || '3000', 10);
const apiUrl = process.env.API_URL;
```

### Frontend (Vite + React)
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Production Deployment

For production:
1. Set `NODE_ENV=production` in backend
2. Update `DATABASE_URL` to production database
3. Set production API URL in frontend `VITE_API_URL`
4. Update `CORS_ORIGINS` to allow only production domains
5. Never use default ports or localhost URLs

## Troubleshooting

**Backend not reading .env?**
- Make sure the file is named exactly `.env` (not `.env.txt`)
- Restart the backend server after changes

**Frontend environment variable undefined?**
- Ensure variable is prefixed with `VITE_`
- Restart the Vite dev server after adding new variables
- Clear browser cache if needed
