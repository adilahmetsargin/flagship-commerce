# Flagship Commerce

Modern, portfolio-grade ecommerce platform built with Next.js 14 App Router, TypeScript, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod, Supabase-ready data access, Recharts, Jest and Playwright.

## Features

- Dynamic product listing with category, stock and debounced search filters
- Product detail pages with metadata and optimized images
- Persistent Zustand cart and simulated Stripe checkout endpoint
- Admin dashboard with product form validation, inventory metrics and analytics chart
- RBAC-ready middleware using a demo `role` cookie
- Global error boundary, toast notifications and dark mode
- Unit tests for catalog, cart and admin validation plus E2E coverage for checkout and admin flows

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Netlify

Use these settings:

- Build command: `npm run build`
- Publish directory: `.next`
- Node version: `20`

This MVP runs with mock product data and simulated checkout, so no environment variables are required for the first deployment.

## Tests

```bash
npm test
npm run test:e2e
```
