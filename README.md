# TransactiQ - AI-Powered Financial Management Platform

**Live demo:** [https://transactiq-six.vercel.app](https://transactiq-six.vercel.app)

TransactiQ is a modern, full-stack personal finance and expense management platform built with Next.js 15, Prisma, Tailwind CSS, Clerk, and Google Gemini AI. It empowers users to take control of their finances with intelligent receipt scanning, automated monthly budgeting, recurring transaction processing, and deep financial analytics.

![TransactiQ Platform](public/banner.jpeg)

---

## Key Features

- **Multi-Account Tracking**: Create and manage multiple accounts (Savings, Current/Checking) with real-time balance calculations.
- **AI Receipt Scanner**: Extract merchant, amount, category, and date directly from uploaded receipts using Google Gemini 1.5 Flash Vision.
- **Smart Budget Alerts**: Set monthly budget thresholds and receive proactive notifications when approaching limits.
- **Recurring Transactions**: Automatically schedule and process recurring subscriptions, income, and expenses with Inngest background cron jobs.
- **Interactive Visual Analytics**: Explore expense breakdowns by category and historical income vs. expense trends powered by Recharts.
- **Enterprise-Grade Security**: Shield endpoints with Arcjet rate-limiting, bot detection, and token-bucket mutation protections.
- **Modern Authentication**: Seamless sign-in and account management powered by Clerk OAuth.
- **Automated Email Reports**: Beautiful transactional emails and monthly financial summaries crafted with React Email and Resend.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router, Server Actions, Turbopack) |
| **Language** | JavaScript / React 19 |
| **Database & ORM** | PostgreSQL, Prisma ORM |
| **Authentication** | Clerk Auth |
| **AI / Machine Learning** | Google Generative AI (Gemini 1.5 Flash) |
| **Styling & Components** | Tailwind CSS, Radix UI, shadcn/ui, Lucide Icons |
| **Data Visualization** | Recharts |
| **Background Jobs** | Inngest (Event-driven workflows & cron triggers) |
| **Emails** | React Email, Resend |
| **Security & Rate Limiting** | Arcjet |

---

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- PostgreSQL database (local or hosted via Supabase / Neon)
- Clerk, Arcjet, Resend, and Gemini API keys

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ayush-00001/TransactiQ.git
cd TransactiQ
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Fill in your credentials in `.env`.

4. Push the database schema:
```bash
npx prisma db push
# or run migrations
npx prisma migrate deploy
```

5. Seed demo data (optional):
```bash
npx prisma studio
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Architecture Overview

```
transactiq/
├── actions/             # Next.js Server Actions (account, budget, transaction, dashboard)
├── app/                 # Next.js App Router pages, layouts, and API routes
│   ├── (auth)/          # Authentication routes (sign-in, sign-up)
│   ├── (main)/          # Core application routes (dashboard, account, transaction)
│   └── api/             # Webhook handlers (Inngest, Clerk)
├── components/          # Reusable UI components and feature-specific drawers/cards
├── data/                # Static categories and landing page content
├── emails/              # React Email newsletter and notification templates
├── hooks/               # Custom React hooks (useFetch)
├── lib/                 # Core utilities, Prisma client, Arcjet, Inngest clients
├── prisma/              # Prisma schema definition and migration history
└── public/              # Static branding assets and images
```

---

## License

This project is licensed under the MIT License.
