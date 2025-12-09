# KarbKing Tabacaria - POS System

## Overview

KarbKing Tabacaria is a Point of Sale (POS) application for a tobacco shop ("Tabacaria" in Portuguese). The system is designed as a utility-focused productivity tool that prioritizes speed, efficiency, and clear information hierarchy. It features a dark-mode neon-accented UI with offline-first capabilities using IndexedDB for local data persistence.

The application allows users to:
- Browse and search products by name and category
- Add products to a shopping cart
- Complete sales transactions with receipt generation
- Manage product inventory (add, edit, delete products)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: React Query for server state, React hooks for local state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme and neon accent colors (purple, blue, green)
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Development Server**: Vite for hot module replacement
- **Build Process**: esbuild for server bundling, Vite for client bundling

### Data Storage Solutions
- **Client-Side (Primary)**: IndexedDB for offline-first product and sales storage
- **Client-Side (Cart)**: LocalStorage for cart persistence across sessions
- **Server-Side (Prepared)**: PostgreSQL with Drizzle ORM (schema defined, ready for implementation)

The application currently operates in offline-first mode using IndexedDB, but has full PostgreSQL infrastructure ready for when online sync is needed.

### Database Schema
- **Products**: id, name, price, category
- **Sales**: id, items (JSON), total, createdAt
- **Categories**: Predefined list (Tabaco, Acessórios, Bebidas, Snacks, Outros)

### Key Design Patterns
- **Offline-First**: All CRUD operations work locally via IndexedDB
- **Demo Data Seeding**: Automatic product population on first run
- **Responsive Design**: Desktop sidebar cart, mobile bottom sheet cart
- **Component Composition**: Reusable components with consistent styling

## External Dependencies

### UI Framework
- Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling
- Lucide React for icons (with custom SVG icons)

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