# Lens — Luxury Eyewear E-Commerce

A premium, production-ready e-commerce website for selling sunglasses, built with React, Vite, TypeScript, and Supabase.

## Features

- **Storefront**: Home, Shop, Categories, Brands, New Arrivals, Best Sellers, Product Details, Wishlist, Cart, Checkout, Order Success, About, Contact, FAQ, Privacy, Terms, Login, Register, User Dashboard, 404.
- **Admin Dashboard**: Analytics, Products, Categories, Brands, Orders, Customers, Reviews, Coupons, Homepage Sections, Site Settings.
- **Authentication**: Email/password + Google login with role-based access (admin / customer).
- **Database**: PostgreSQL on Supabase with Row Level Security on every table.
- **Dynamic Content**: All products, categories, brands, reviews, homepage sections, and site settings load from the database. Admin can manage everything without touching code.
- **Design**: Luxury aesthetic with Cormorant Garamond + Inter typography, soft shadows, glass effects, Framer Motion animations, responsive layouts, dark mode support.

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Router DOM, TanStack Query, React Hook Form, Zod, Framer Motion, Lucide React
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Netlify (auto-deploy from GitHub)

## Project Structure

```
src/
├── components/      # Reusable UI components
│   ├── auth/         # Route guards
│   ├── common/       # Shared building blocks
│   ├── layout/       # Navbar, Footer, RootLayout
│   ├── product/      # ProductCard, QuickView
│   └── ui/           # shadcn/ui primitives
├── contexts/         # Auth, Cart, Wishlist contexts
├── hooks/            # TanStack Query hooks
├── lib/              # Supabase client, formatters, utils
├── pages/            # Route-level pages
│   └── admin/        # Admin dashboard pages
├── services/         # Supabase data access layer
└── types/            # TypeScript domain types
```

## Environment Variables

The Supabase credentials are pre-populated in `.env`:

```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

## Installation

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run typecheck # type check
```

## Database

The schema is managed via Supabase migrations (RLS enabled on all tables). Tables include: `profiles`, `products`, `product_images`, `categories`, `brands`, `orders`, `order_items`, `reviews`, `coupons`, `wishlist`, `cart`, `newsletter`, `contact_messages`, `site_settings`, `homepage_sections`.

Seed data is included for categories, brands, products, product images, reviews, coupons, homepage sections, and site settings.

## Admin Access

1. Register an account at `/register`.
2. In the Supabase dashboard, set the user's `app_metadata.role` to `"admin"` (or update the `profiles` table `role` column).
3. Log in at `/login` — admins are redirected to `/admin/dashboard`.

## Deployment

This project is configured for Netlify with automatic deployment from GitHub. The build command is `npm run build` and the publish directory is `dist`.

## License

© Lens. All rights reserved.
