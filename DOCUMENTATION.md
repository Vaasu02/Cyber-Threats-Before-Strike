# ApniSec - Full Stack Assignment

A Strict OOP-based Next.js Application for Cybersecurity Issue Management.

## 🚀 Live Demo
[Insert Your Vercel URL Here]

---

## 🏗️ Architecture (Strict OOP)
This project adheres to a strict Object-Oriented Programming structure as required.

### **Layers**
1.  **Controllers** (`lib/core/base.controller.ts`, `lib/modules/*/controller.ts`)
    - Handle HTTP Requests/Responses.
    - Parse Body/Query parameters.
    - Delegate logic to Services.
    - Return standardized JSON responses.
2.  **Services** (`lib/core/base.service.ts`, `lib/modules/*/service.ts`)
    - Contain Business Logic.
    - Perform Validation (Zod).
    - Handle External Integrations (Resend Email).
3.  **Repositories** (`lib/core/base.repository.ts`, `lib/modules/*/repository.ts`)
    - Direct Database Access via Prisma.
    - Abstract Generic CRUD operations.
4.  **Core Utilities**
    - `Database`: Singleton Prisma Client.
    - `RateLimiter`: Token Bucket algorithm Class.
    - `AppError`: Custom Error Hierarchy.

### **Tech Stack**
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Recharts.
- **Backend**: Next.js API Routes, OOP Pattern, Prisma ORM, Supabase (PostgreSQL).
- **Auth**: Custom JWT implementation (`jose`, `bcryptjs`, Cookies).
- **Email**: Resend SDK.

---

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file:
```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
JWT_SECRET="your-secret"
RESEND_API_KEY="re_..."
```

### 3. Initialize Database
```bash
npx prisma db push
```

### 4. Run Development Server
```bash
npm run dev
```

---

## ✅ Features Implemented

- [x] **Strict OOP Backend**: All logic is class-based.
- [x] **Rate Limiting**: Custom 100 req/15min implementation.
- [x] **Authentication**: Custom Register/Login/Logout with JWT.
- [x] **Issue Management**: Create, List, and Status tracking.
- [x] **Email Notifications**: Welcome emails and Issue alerts.
- [x] **SEO Optimized**: Landing page with semantic HTML.
- [x] **Dashboard**: Dark mode, Charts, and Data visualization.

---

## 🧪 API Endpoints

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Get JWT Cookie
- `GET /api/issues` - List User Issues (Rate Limited)
- `POST /api/issues` - Create Issue (Rate Limited)

---

## 📸 Screenshots
(Screenshots would go here)
