# Replit.md - Nursery E-commerce Application

## Overview

This is a full-stack nursery e-commerce application built with React, Express, and PostgreSQL. The application allows customers to browse plants and flowers, add them to a cart, and schedule pickup orders. It includes a comprehensive admin panel with order management, pickup calendar, and automated email notifications using SendGrid.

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
   - Tabbed interface with Products, Orders, and Calendar views
   - Product management (CRUD operations with image support)
   - Comprehensive order management with detailed modal views
   - Visual pickup calendar with color-coded order status
   - Order status updates with real-time refresh
   - Automated email notifications via SendGrid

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
   - Comprehensive order management with detailed views
   - Visual pickup calendar showing scheduled appointments
   - Order status updates with immediate email notifications
   - Automated customer communication via SendGrid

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
- **Email Service**: @sendgrid/mail for automated order confirmations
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

## Recent Changes (August 11, 2025)

### Comprehensive Bilingual Support Implementation
- **Language Switching System**: Implemented complete English/Chinese language support with globe icon switcher in header
- **Translation Context**: Created language context with localStorage persistence for user preferences
- **UI Translations**: Updated all major components (hero, categories, featured products, navigation) with Chinese translations
- **Product Localization**: Extended database schema with Chinese fields (name_zh, description_zh, category_zh)
- **Complete Product Translations**: Added Chinese names and descriptions for all products:
  - Spider chrysanthemum → 蜘蛛菊 (beautiful chrysanthemum variety)
  - Yellow Red chrysanthemum → 黄红菊花 (colorful yellow-red chrysanthemum)
  - Flurry chrysanthemum → 雪花菊 (snow-white chrysanthemum variety)
  - Cymbidium Orchid → 蕙兰 (elegant orchid variety)
  - kyoho grape vine → 巨峰葡萄藤 (Japanese grape variety)
  - Categories: "户外花卉" (Outdoor Flowers), "果树植物" (Fruit Plants)
- **Localization Utilities**: Created product utility functions for seamless language switching
- **Database Migration**: Successfully applied schema changes with npm run db:push

### Order Tracking System Implementation  
- **Customer Order Lookup**: Created `/orders` page allowing customers to search their order history by email
- **Email-Based Search**: Implemented secure order lookup using customer email addresses
- **Navigation Integration**: Added "Track Orders" link to main navigation header
- **Order Display**: Comprehensive order cards showing status, delivery details, items, and pricing
- **Delivery Method Support**: Orders display appropriate information for pickup (date/time/location) or shipping (address/timeline)
- **Database Integration**: Added `getOrdersByEmail` method to storage layer for efficient order retrieval

### Shipping & Pickup Order Management (August 10, 2025)
- **Dual Delivery Methods**: Complete implementation of pickup and shipping options in checkout
- **Dynamic Form Validation**: Pickup orders require date/time, shipping orders require address fields
- **Admin Panel Updates**: Order management now shows delivery-method-specific information
- **Email Template Enhancement**: Confirmation emails tailored to delivery method (pickup vs shipping)
- **Pricing Integration**: $30 shipping fee automatically calculated and displayed
- **Order Details Modal**: Updated to show appropriate delivery information based on method

### Multi-Image Upload System & Visual Improvements
- **Multiple File Upload**: Enhanced image uploader to support up to 5 images at once
- **Form State Management**: Fixed form field reset issue by synchronizing imageUrls state with form validation
- **Visual Enhancements**: Updated Fruit Plants category background with authentic nursery grape vine photo
- **Upload Button Fix**: Added type="button" to prevent accidental form submissions during image uploads
- **Database Validation**: Improved price field validation to prevent empty string database errors

### Admin Security Implementation
- **Admin Authentication**: Implemented secure admin login system with username/password protection
- **Protected Routes**: Added ProtectedRoute component to guard admin panel access
- **Conditional UI**: Admin button only visible to authenticated admin users
- **Session Management**: Admin sessions persist in localStorage with proper logout functionality
- **Access Control**: Only authenticated admin users can access `/admin` routes and admin features

### Previous Changes (August 9, 2025)

### Image Storage System Implementation
- **Cloud Storage Integration**: Implemented Google Cloud Storage for scalable image hosting
- **Database Schema**: Images stored as URL arrays in PostgreSQL `images` column (jsonb type)
- **Upload System**: Modern ObjectUploader component with presigned URLs for direct cloud uploads
- **Serving Routes**: Added `/objects/` routes for secure image serving from cloud storage
- **Admin Panel Enhancement**: Updated with drag-drop image upload interface and proper cloud storage integration
- **Architecture**: Images stored in cloud (not database files) with URL references - industry best practice for performance and scalability

### Database Migration to PostgreSQL
- **Complete Migration**: Transitioned from in-memory storage to persistent PostgreSQL database
- **Cloud Database**: Using Neon Database (serverless PostgreSQL) for production reliability
- **Data Persistence**: All products, orders, and customer data now permanently stored
- **Session Management**: PostgreSQL-based user sessions for admin functionality

## Previous Changes (August 4, 2025)

### About Us Page Addition
- **New About Page**: Created comprehensive `/about` page with nursery background, mission, and offerings
- **Footer Navigation**: Updated "About Us" link in footer to properly navigate to the new About page
- **Content Structure**: Organized information into Our Story, Our Mission, What We Offer, and Visit Us sections
- **Design Consistency**: Maintained visual consistency with existing page layouts and responsive design

### Home Page Redesign for Showcase Experience (August 3, 2025)
- **Search Removal**: Completely removed search functionality from header and home page for cleaner design
- **Featured Plants Showcase**: Updated to display only images and descriptions, removing commercial elements (prices, cart buttons, stock info)
- **Uniform Card Layout**: Made all Featured Plants cards the same size with consistent spacing and alignment
- **Gallery Focus**: Home page now serves as a beautiful showcase gallery rather than a sales-focused storefront
- **Hero Section Updates**: Updated hero text to "Transform Your Garden" with description "Discover plants and flowers you love from our premium collections" using user's chrysanthemum background photo

### Navigation & User Experience Improvements
- **All Plants Page**: Created comprehensive `/plants` page with full product listing and shopping functionality
- **Enhanced Navigation**: Updated header "Plants" link and Featured Plants "View All" button to direct to new All Plants page
- **Footer Categories**: Added "Outdoor Flowers" and "Fruit Plants" links in footer that properly navigate to category pages
- **Smooth Scrolling**: Added automatic scroll-to-top functionality for better user experience on category and all plants pages

### Technical Architecture Updates
- **Route Management**: Added `/plants` and `/about` routes in App.tsx for comprehensive site navigation
- **Component Separation**: Clear distinction between showcase components (home) and shopping components (category/all plants pages)
- **Consistent UI Patterns**: Unified card layouts and navigation patterns across all plant listing pages

### Previous Features (July 31, 2025)
#### Admin Panel Enhancements
- **Order Details Modal**: Clickable eye icon to view complete order information including customer details, pickup schedule, and order items
- **Pickup Calendar**: Visual calendar component showing all scheduled pickups with color-coded status indicators
- **Tabbed Interface**: Organized admin panel with Products, Orders, and Calendar tabs for better workflow
- **Real-time Updates**: Auto-refresh functionality updates order data every 5 seconds

#### Email Notification System
- **SendGrid Integration**: Professional order confirmation emails sent automatically
- **Verified Sender Setup**: Configured with verified email address for reliable delivery
- **Email Templates**: HTML and text versions with order details, pickup information, and business branding
- **Error Handling**: Graceful fallback with detailed logging when email service unavailable

#### Technical Improvements
- **API Key Management**: Full access SendGrid API key configured for email sending
- **Order Status Management**: PUT endpoint for updating order status from admin panel
- **Enhanced Error Handling**: Comprehensive logging and user feedback for all operations