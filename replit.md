# Replit.md - Nursery E-commerce Application

## Overview

This is a full-stack nursery e-commerce application designed to allow customers to browse and purchase plants and flowers online, and schedule pickup orders. It includes a comprehensive admin panel for order and inventory management, along with automated email notifications. The project aims to provide a user-friendly and visually appealing platform for a nursery business, with a focus on showcasing products and streamlining the order fulfillment process. It supports bilingual content (English/Chinese) and offers both pickup and shipping options.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with custom color scheme; Radix UI primitives and shadcn/ui for components
- **State Management**: Zustand for persistent cart state; TanStack Query for server state
- **Forms**: React Hook Form with Zod validation
- **Internationalization**: Full English/Chinese language support with locale persistence and product localization.
- **Key Client-Side Components**:
    - **Layout**: Header with navigation, cart toggle, hero section, categories, footer.
    - **Product Display**: Featured products, product cards with add-to-cart, category filtering.
    - **Shopping Cart**: Sliding panel with quantity management and persistence.
    - **Checkout**: Modal-based form with customer info, pickup/shipping scheduling, order validation.
    - **Admin Panel**: Tabbed interface (Products, Orders, Calendar); product CRUD, comprehensive order management with cancel functionality, visual pickup calendar (excludes cancelled orders), real-time updates.
    - **Order Tracking**: Dedicated customer page for order lookup by email.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful API (`/api` prefix)
- **Database**: PostgreSQL with Drizzle ORM (Neon Database for serverless PostgreSQL)
- **Development**: In-memory storage fallback for development
- **Session Management**: PostgreSQL-based sessions with `connect-pg-simple`
- **Database Schema**: Products (name, description, price, category, stock, images, bilingual fields), Orders (customer info, pickup/shipping details, order items).
- **Key Server-Side Components**:
    - **Storage Layer**: `IStorage` interface with MemStorage (dev) and PostgreSQL (prod) implementations.
    - **API Routes**: Products (GET, POST), Orders (CRUD, status management).
    - **Admin Security**: Secure admin login, protected routes, session management.

### System Design Choices
- **Image Handling**: Google Cloud Storage for scalable image hosting; images stored as URL arrays in PostgreSQL; modern `ObjectUploader` component with presigned URLs.
- **Delivery Options**: Integrated pickup and shipping options in checkout and admin views, with dynamic form validation and email tailoring.
- **Email Notifications**: Automated order confirmation emails via SendGrid with verified sender setup and customizable templates.
- **Home Page Design**: Focuses on a visual showcase gallery rather than direct sales, with a separate "All Plants" page for full shopping functionality.

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React
- **Routing**: wouter
- **State Management**: @tanstack/react-query, zustand
- **Forms**: react-hook-form, @hookform/resolvers
- **Validation**: zod, drizzle-zod
- **Styling**: tailwindcss, class-variance-authority, clsx
- **UI Components**: @radix-ui packages, shadcn/ui
- **Utilities**: date-fns, lucide-react

### Backend Dependencies
- **Framework**: express
- **Database**: drizzle-orm, @neondatabase/serverless
- **Session Management**: connect-pg-simple
- **Email Service**: @sendgrid/mail
- **Development**: tsx (TypeScript execution), vite (frontend integration)
- **Build**: esbuild (server bundling)