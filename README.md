# Hestia Hotels - Backend

Multi-hotel management platform backend built with Node.js, Express, TypeScript, and Prisma.

## 🚀 Features

- **Multi-Hotel Management**: Support for multiple hotels with data isolation
- **User Management**: Role-based access control (Super Admin, Hotel Admin, Manager, Receptionist, Staff)
- **Booking System**: Complete booking lifecycle management
- **Room Management**: Room inventory and availability tracking
- **Inventory Management**: Track hotel supplies and inventory
- **Billing & Invoicing**: Generate invoices and track payments
- **Reports & Analytics**: Revenue, occupancy, and financial reports
- **Authentication**: JWT-based authentication with refresh tokens
- **Security**: Helmet, CORS, rate limiting, and input validation
- **Logging**: Winston logger with daily rotation

## 📋 Prerequisites

- Node.js >= 18.x
- PostgreSQL >= 14.x (or MongoDB)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd The_Hestia-Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   - Database URL
   - JWT secrets
   - CORS origin
   - Other service credentials

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run prisma:generate

   # Run migrations
   npm run prisma:migrate

   # (Optional) Open Prisma Studio
   npm run prisma:studio
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
# Build the application
npm run build

# Start the server
npm start
```

## 📁 Project Structure

```
The_Hestia-Backend/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app.ts                 # Express app configuration
│   ├── server.ts              # Server entry point
│   └── app/
│       ├── config/            # Configuration files
│       │   ├── env.ts
│       │   ├── database.ts
│       │   └── constants.ts
│       ├── middlewares/       # Express middlewares
│       │   ├── auth.middleware.ts
│       │   ├── hotel.middleware.ts
│       │   ├── error.middleware.ts
│       │   ├── validation.middleware.ts
│       │   └── rateLimiter.middleware.ts
│       ├── modules/           # Feature modules
│       │   ├── auth/
│       │   ├── hotel/
│       │   ├── user/
│       │   ├── booking/
│       │   ├── room/
│       │   ├── inventory/
│       │   ├── billing/
│       │   └── reports/
│       ├── routes/            # API routes
│       │   └── index.ts
│       ├── utils/             # Utility functions
│       │   ├── logger.ts
│       │   ├── AppError.ts
│       │   ├── response.ts
│       │   ├── auth.ts
│       │   └── helpers.ts
│       └── types/             # TypeScript types
├── logs/                      # Application logs
├── package.json
├── tsconfig.json
└── .env.example
```

## 🔑 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh-token` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user

### Hotels
- `GET /api/v1/hotels` - Get all hotels
- `POST /api/v1/hotels` - Create hotel (Super Admin only)
- `GET /api/v1/hotels/:id` - Get hotel by ID
- `PATCH /api/v1/hotels/:id` - Update hotel
- `DELETE /api/v1/hotels/:id` - Delete hotel (Super Admin only)

### Bookings, Rooms, Inventory, Billing, Reports
- Similar CRUD endpoints for each module
- All require authentication and hotel context (via `x-hotel-id` header)

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

For hotel-specific operations, include the hotel ID:

```
x-hotel-id: <hotel-uuid>
```

## 🏗️ Multi-Hotel Architecture

The platform uses a **single database with hotel_id isolation** approach:

- All hotels share the same database
- Each record has a `hotelId` field for data isolation
- Middleware enforces hotel-specific data access
- Super Admin can access all hotels
- Other users can only access their assigned hotels

## 📝 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm test` - Run tests
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

## 🧪 Testing

```bash
npm test
```

## 📦 Deployment

### Using Docker

```bash
# Build image
docker build -t hestia-backend .

# Run container
docker run -p 5000:5000 --env-file .env hestia-backend
```

### Manual Deployment

1. Build the application: `npm run build`
2. Set environment variables
3. Run migrations: `npm run prisma:migrate`
4. Start the server: `npm start`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

ISC

## 👥 Authors

Hestia Hotels Team
