# 🏗️ OPTION B - Career Gap Architect

## 🚀 Tech Stack
- **Frontend**: Next.js 16, Tailwind CSS v3, Framer Motion.
- **Backend**: Node.js (Express), Prisma ORM.
- **Database**: PostgreSQL.
- **AI Engine**: Google Gemini 3 Flash Preview.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js installed.
- PostgreSQL server running.
- Google Gemini API Key.

### 1. Backend Setup
1. Enter the directory: `cd backend-nodejs-test`.
2. Install dependencies: `npm install`.
3. Create a `.env` file:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/postgres?schema=public"
   GEMINI_API_KEY="your_api_key_here"

### 2. Setup Datanase
1. Bash ```npx prisma generate
npx prisma migrate dev --name init```
2. Bash ```npm run dev```

### 3. Frontend Setup
1. Bash ```npm install```
2. Bash ```npm run dev```