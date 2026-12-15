# Lumora

Lumora is a full-stack eCommerce platform for shopping, order management,
returns, payments, coupons, product collections, and administration.

This repository contains the **Next.js client**. The server is maintained in
a separate repository.

## Tech Stack

### Frontend

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Redux Toolkit and RTK Query
- React Hook Form
- Axios
- Firebase Authentication
- Cloudinary
- GSAP
- Swiper
- ApexCharts
- DND Kit

### Backend

- Express
- TypeScript
- MongoDB and Mongoose
- JWT Authentication
- Cloudinary
- Nodemailer
- SSLCommerz

## Features

### Customer

- Local and Firebase social authentication
- Account confirmation and password management
- Profile, billing address, and shipping address management
- Product search, filtering, categories, and collections
- Product details, reviews, related products, and cart management
- Checkout and payment result handling
- Order history, tracking, cancellation, and invoice access
- Return requests with invoice and proof uploads

### Admin

- Dashboard and analytics
- Revenue, customer, product, payment, and refund metrics
- Product creation, cloning, editing, variations, and collections
- Coupon creation, expiration, and deletion
- Order status and delivery management
- Customer activation and blocking
- Return request approval and rejection
- Payment and refund management

## Architecture

The client uses **Feature-Sliced Design (FSD)**.

### Naming Conventions

- React component files: `PascalCase.tsx`
- React hook files: `camelCase.ts`
- Other files: `kebab-case.ts`

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- Access to a running Lumora API server
- Firebase project credentials for social authentication

### Install

```bash
git clone https://github.com/Nashiuz-Zaman/lumora-client.git
cd lumora-client
npm install
```

### Environment

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SERVER=https://example-server.com/api/v1

NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_VALUE
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

```bash
npm run dev       # Start Next.js development server
npm run lint      # Run Next.js/ESLint checks
npm run typecheck # Run TypeScript type checking
npm run build     # Create a production build
npm start         # Start the production build
```

## Server Setup

The Lumora server is maintained in a separate repository:

```bash
git clone https://github.com/Nashiuz-Zaman/lumora-server.git
cd lumora-server
npm install
npm run dev
```

The server environment should provide the API URL, MongoDB connection,
JWT secrets, SMTP credentials, Cloudinary configuration, and SSLCommerz
credentials described in the server repository.

In development, superadmin and demo admin accounts may be seeded
automatically. Additional seed data is available through the server's
provided seed scripts.

## Author

Developed by **Nashiuz Zaman**
