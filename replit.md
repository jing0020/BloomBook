# Replit.md - Nursery E-commerce Application

## Overview

This is a full-stack nursery e-commerce application built with React, Express, and PostgreSQL. The application allows customers to browse plants and flowers, add them to a cart, and schedule pickup orders. It includes an admin panel for product management and uses a modern tech stack with TypeScript, Tailwind CSS, and Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom color scheme for nursery branding
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: 
  - Zustand for cart state with persistence
  - TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration for development and production

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful API with `/api` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Development**: In-memory storage fallback for development
- **Session Management**: PostgreSQL-based sessions with connect-pg-simple

### Database Schema
- **Products Table**: Stores plant information including name, description, price, category, stock, and images
- **Orders Table**: Stores customer orders with pickup scheduling and order items
- **Schema Validation**: Drizzle-Zod integration for runtime validation

## Key Components

### Client-Side Components
1. **Layout Components**:
   - Header with navigation and cart toggle
   - Hero section with background image
   - Categories grid display
   - Footer with contact information

2. **Product Components**:
   - Featured products grid with loading states
   - Product cards with add-to-cart functionality
   - Category filtering system

3. **Shopping Cart**:
   - Sliding cart panel
   - Item quantity management
   - Persistent cart state across sessions

4. **Checkout System**:
   - Modal-based checkout form
   - Customer information collection
   - Pickup date/time scheduling
   - Order validation and submission

5. **Admin Panel**:
   - Product management (CRUD operations)
   - Order management and status updates
   - Form-based product creation with image support

### Server-Side Components
1. **Storage Layer**:
   - IStorage interface for data operations
   - MemStorage implementation for development
   - PostgreSQL integration for production

2. **API Routes**:
   - Products: GET, POST with category filtering
   - Orders: CRUD operations with status management
   - Input validation using Zod schemas

3. **Development Setup**:
   - Vite integration for HMR in development
   - Static file serving for production
   - Request logging middleware

## Data Flow

1. **Product Browsing**:
   - Client fetches products via TanStack Query
   - Products displayed in category grids
   - Real-time stock information

2. **Cart Management**:
   - Items added to Zustand store
   - State persisted to localStorage
   - Cart totals calculated dynamically

3. **Order Process**:
   - Customer fills checkout form
   - Form validation with Zod
   - Order submitted to backend API
   - Confirmation displayed to user

4. **Admin Operations**:
   - Product CRUD through dedicated admin page
   - Real-time inventory management
   - Order status updates

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React with TypeScript
- **Routing**: wouter for lightweight routing
- **State Management**: @tanstack/react-query, zustand
- **Forms**: react-hook-form, @hookform/resolvers
- **Validation**: zod, drizzle-zod
- **Styling**: tailwindcss, class-variance-authority, clsx
- **UI Components**: Multiple @radix-ui packages for primitives
- **Utilities**: date-fns, lucide-react for icons

### Backend Dependencies
- **Framework**: express with TypeScript support
- **Database**: drizzle-orm, @neondatabase/serverless
- **Session Management**: connect-pg-simple for PostgreSQL sessions
- **Development**: tsx for TypeScript execution, vite for frontend integration
- **Build**: esbuild for server bundling

### Development Tools
- **Build System**: Vite with React plugin
- **TypeScript**: Full TypeScript support across frontend and backend
- **Development**: Hot module replacement and error overlays
- **Replit Integration**: Custom plugins for Replit environment

## Deployment Strategy

### Development Mode
- **Server**: Express server with tsx for TypeScript execution
- **Frontend**: Vite dev server with HMR
- **Database**: In-memory storage with sample data
- **Integration**: Vite middleware integration for unified development

### Production Build
- **Frontend**: Vite builds to `dist/public` directory
- **Backend**: esbuild bundles server to `dist/index.js`
- **Database**: PostgreSQL with Drizzle migrations
- **Serving**: Express serves static files from build directory

### Database Management
- **Development**: Sample data initialization in MemStorage
- **Production**: PostgreSQL schema management with Drizzle
- **Migrations**: Drizzle-kit for schema changes
- **Connection**: Environment-based DATABASE_URL configuration

The application is designed to be easily deployable on Replit with automatic environment detection and appropriate fallbacks for development scenarios.