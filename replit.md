# KarbKing Tabacaria - POS System

## Overview

KarbKing Tabacaria is a Point of Sale (POS) application for a tobacco shop ("Tabacaria" in Portuguese). The system is designed as a utility-focused productivity tool that prioritizes speed, efficiency, and clear information hierarchy. It features an ultra-dark modern UI with neon accent colors and offline-first capabilities using IndexedDB for local data persistence.

The application allows users to:
- Browse and search products by name and category
- Add products to a shopping cart with popup confirmation
- Complete sales transactions with thermal receipt printing
- Manage product inventory (add, edit, delete products with stock tracking)
- Manage product categories (create, edit, delete custom categories)
- View sales history with analytics dashboard

## User Preferences

Preferred communication style: Simple, everyday language (Portuguese).
Theme preference: Ultra-dark modern theme with neon purple/blue/green accents.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: React Query for server state, React hooks for local state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with ultra-dark theme (4% lightness background) and neon accent colors
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for cart popup notifications

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Development Server**: Vite for hot module replacement
- **Build Process**: esbuild for server bundling, Vite for client bundling

### Data Storage Solutions
- **IndexedDB (Primary)**: Products and sales stored offline-first
- **LocalStorage**: Cart persistence and category management
- **Server-Side (Prepared)**: PostgreSQL with Drizzle ORM (schema defined, ready for implementation)

### Database Schema
- **Products**: id, name, price, category, stock, lowStockThreshold
- **Sales**: id, items (JSON), total, createdAt
- **Categories**: id, name, color (stored in localStorage)

### Key Features
- **Offline-First**: All CRUD operations work locally via IndexedDB
- **Inventory Management**: Stock tracking with low-stock alerts
- **Category Management**: Dynamic categories with custom colors
- **Cart Notifications**: Animated popup when adding products
- **Receipt Printing**: Thermal printer support (80mm) with auto-print option
- **Sales Analytics**: Daily/weekly/monthly revenue reports and charts
- **Demo Data Seeding**: Automatic product population on first run
- **Responsive Design**: Desktop sidebar cart, mobile bottom sheet cart

## Pages
- `/` - POS page (product grid + cart)
- `/produtos` - Product management (CRUD + categories)
- `/vendas` - Sales history and analytics dashboard

## External Dependencies

### UI Framework
- Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling
- Lucide React for icons
- Framer Motion for animations

### Data Layer
- **Drizzle ORM**: Database toolkit with PostgreSQL dialect
- **Drizzle Zod**: Schema validation integration
- **IndexedDB**: Browser storage for offline functionality

### Build & Development
- **Vite**: Frontend build tool and dev server
- **esbuild**: Fast TypeScript/JavaScript bundler for server
- **tsx**: TypeScript execution for development

### Form & Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation

### Database (When Provisioned)
- PostgreSQL via `DATABASE_URL` environment variable
- connect-pg-simple for session storage (if sessions are added)
