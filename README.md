# TMG Test Monorepo

A full-stack monorepo application featuring a NestJS backend with Domain-Driven Design (DDD) architecture and a React frontend with a beautiful sunrise-themed UI.

## Features

- **Monorepo Structure** - Single repository for backend and frontend
- **Domain-Driven Design** - Clean architecture with clear separation of concerns
- **API Versioning** - Built-in URI-based API versioning
- **Type Safety** - Full TypeScript implementation
- **Database** - Prisma ORM with SQLite (easily switchable to PostgreSQL)
- **Form Validation** - Client and server-side validation
- **Beautiful UI** - Custom-designed sunrise-themed interface
- **Environment Variables** - Secure configuration management

## Project Structure

```
tmg-test/
├── backend/                    # NestJS API
│   ├── src/
│   │   ├── modules/
│   │   │   └── contact/       # Contact module (DDD structure)
│   │   │       ├── domain/            # Business logic
│   │   │       │   ├── entities/      # Domain entities
│   │   │       │   ├── value-objects/ # Value objects (Email, Phone)
│   │   │       │   └── repositories/  # Repository interfaces
│   │   │       ├── application/       # Use cases & DTOs
│   │   │       ├── infrastructure/    # Prisma & repositories
│   │   │       └── presentation/      # Controllers (v1)
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── .env                   # Environment variables (gitignored)
│   ├── .env.example          # Environment template
│   └── package.json
├── frontend/                  # React + Vite
│   ├── src/
│   │   ├── GoodMorningPage.tsx
│   │   ├── GoodMorningPage.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env                   # Environment variables (gitignored)
│   ├── .env.example          # Environment template
│   └── package.json
├── package.json              # Root workspace config
├── pnpm-workspace.yaml       # Workspace definition
└── ENV_SETUP.md             # Environment setup guide
```

## Technology Stack

### Backend
- **Framework**: NestJS 11
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Validation**: class-validator, class-transformer
- **Architecture**: Domain-Driven Design (DDD)

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite (Rolldown)
- **Language**: TypeScript
- **Styling**: Custom CSS with animations

### Infrastructure
- **Package Manager**: pnpm
- **Monorepo**: pnpm workspaces
- **Version Control**: Git

## Prerequisites 
- Node.js >= 18.0.0
- pnpm >= 8.0.0

## Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies for the monorepo
pnpm install
```

### 2. Setup Environment Variables

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env

# Edit the .env files with your configuration
```

### 3. Setup Database

```bash
# Run database migrations
pnpm --filter backend exec prisma migrate deploy

# Generate Prisma client
pnpm --filter backend exec prisma generate
```

### 4. Start Development Servers

```bash
# Start both frontend and backend in parallel
pnpm dev

# Or start individually:
pnpm backend:dev    # Backend only
pnpm frontend:dev   # Frontend only
```

The application will be available at:
- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:8081
- **API Documentation**: http://localhost:8081/api/v1/contacts

## Available Scripts

### Root Level

```bash
pnpm dev              # Start both frontend and backend
pnpm build            # Build all packages
pnpm lint             # Lint all packages
pnpm test             # Run tests in all packages
pnpm clean            # Remove all node_modules and dist folders
```

### Backend

```bash
pnpm backend:dev          # Start backend in watch mode
pnpm backend:build        # Build backend
pnpm backend:start        # Start backend (production)
pnpm backend:start:prod   # Start backend (production mode)
```

### Frontend

```bash
pnpm frontend:dev      # Start frontend dev server
pnpm frontend:build    # Build frontend for production
pnpm frontend:preview  # Preview production build
```

## 🌐 API Endpoints

### Base URL
```
http://localhost:8081/api/v1
```

### Endpoints

#### Create Contact
```http
POST /contacts
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "+1 (555) 123-4567",
  "email": "john@example.com"
}

Response: 201 Created
{
  "id": "uuid",
  "name": "John Doe",
  "phone": "+1 (555) 123-4567",
  "email": "john@example.com",
  "createdAt": "2025-11-28T08:00:00.000Z",
  "updatedAt": "2025-11-28T08:00:00.000Z"
}
```

#### Get All Contacts
```http
GET /contacts

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "John Doe",
    "phone": "+1 (555) 123-4567",
    "email": "john@example.com",
    "createdAt": "2025-11-28T08:00:00.000Z",
    "updatedAt": "2025-11-28T08:00:00.000Z"
  }
]
```

## Architecture

### Domain-Driven Design (DDD)

The backend follows DDD principles with clear separation:

1. **Domain Layer**
   - Entities: Core business objects (Contact)
   - Value Objects: Validated primitives (Email, Phone)
   - Repository Interfaces: Data access contracts

2. **Application Layer**
   - Use Cases: Business logic orchestration
   - DTOs: Data transfer objects
   - Input validation

3. **Infrastructure Layer**
   - Prisma Service: Database client
   - Repository Implementation: Data persistence

4. **Presentation Layer**
   - Controllers: HTTP request handlers
   - Versioned routes (v1, v2, etc.)

## Environment Variables

See [ENV_SETUP.md](./ENV_SETUP.md) for detailed environment configuration.

### Backend (.env)
```env
NODE_ENV=development
PORT=8081
DATABASE_URL="file:./dev.db"
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
API_PREFIX=api
API_VERSION=1
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8081/api/v1
```

## Database

### Prisma Commands

```bash
# Generate Prisma client
pnpm --filter backend exec prisma generate

# Create a migration
pnpm --filter backend exec prisma migrate dev --name migration_name

# Apply migrations
pnpm --filter backend exec prisma migrate deploy

# Open Prisma Studio (database GUI)
pnpm --filter backend exec prisma studio

# Reset database
pnpm --filter backend exec prisma migrate reset
```

### Schema Location
`backend/prisma/schema.prisma`

### Database File
`backend/dev.db` (SQLite - gitignored)

## Frontend Features

### Good Morning Page
- Sunrise-themed gradient background
- Animated floating orbs
- Form validation with error messages
- Success state with animations
- Responsive design
- API integration

### Form Validation
- Name: Required, non-empty
- Phone: Required, valid format
- Email: Required, valid format

## Testing

```bash
# Run all tests
pnpm test

# Backend tests
pnpm --filter backend test
pnpm --filter backend test:watch
pnpm --filter backend test:cov
pnpm --filter backend test:e2e

# Frontend tests
pnpm --filter frontend test
```

## Building for Production

```bash
# Build all packages
pnpm build

# Build individually
pnpm backend:build
pnpm frontend:build

# Start backend in production mode
pnpm backend:start:prod
```

## Development Tips

### Adding a New Module

1. Create module structure in `backend/src/modules/`
2. Follow DDD layers: domain, application, infrastructure, presentation
3. Register in `app.module.ts`

### Database Changes

1. Update `prisma/schema.prisma`
2. Run `prisma migrate dev --name description`
3. Run `prisma generate`

### API Versioning

Create new version:
1. Add new controller in `presentation/v2/`
2. Use `@Controller({ path: 'resource', version: '2' })`

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 8081
lsof -ti:8081 | xargs kill -9
```

### Database Issues
```bash
# Reset database
pnpm --filter backend exec prisma migrate reset

# Regenerate client
pnpm --filter backend exec prisma generate
```

### Environment Variables Not Loading
- Restart dev servers after .env changes
- Ensure frontend variables are prefixed with `VITE_`

## Code Style

- **TypeScript**: Strict mode enabled
- **Linting**: ESLint configured
- **Formatting**: Prettier configured
- **Validation**: class-validator decorators

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and tests
4. Submit a pull request

## License

UNLICENSED - Private project

## Author

Built with Claude Code

---

**Happy Coding!**
