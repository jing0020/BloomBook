# Xu's Nursery - Bilingual E-commerce Platform

A modern, full-stack nursery e-commerce website with comprehensive order management, bilingual support, and admin functionality. Built for Xu's Nursery in Fremont, California.

## 🌱 Features

### Customer Experience
- **Bilingual Support**: Complete English/Chinese localization with persistent language preference
- **Product Catalog**: Browse outdoor flowers and fruit plants with detailed descriptions
- **Shopping Cart**: Persistent cart with quantity management across sessions
- **Flexible Checkout**: Support for both pickup and shipping options with scheduling
- **Order Tracking**: Customer order lookup by email
- **Mobile Responsive**: Optimized for all device sizes

### Admin Panel
- **Product Management**: Full CRUD operations for inventory
- **Order Management**: Comprehensive order tracking with status updates and cancellation
- **Pickup Calendar**: Visual calendar showing scheduled pickups (excludes cancelled orders)
- **Real-time Updates**: Live data synchronization across admin views

### Technical Features
- **Image Management**: Cloud storage integration for product photos
- **Email Notifications**: Automated order confirmations via SendGrid
- **Database Integration**: PostgreSQL with Drizzle ORM
- **Session Management**: Secure admin authentication
- **Modern UI**: Tailwind CSS with Radix UI components

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Radix UI** + shadcn/ui for components
- **TanStack Query** for server state management
- **Zustand** for client state (cart persistence)
- **Wouter** for routing
- **React Hook Form** with Zod validation

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** database
- **Drizzle ORM** for database operations
- **Express Sessions** for authentication
- **SendGrid** for email services
- **Google Cloud Storage** for images

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- SendGrid API key (for email notifications)
- Google Cloud Storage (for product images)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/xus-nursery.git
cd xus-nursery
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Configure the following in your `.env` file:
```
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_session_secret
SENDGRID_API_KEY=your_sendgrid_api_key
GOOGLE_CLOUD_PROJECT_ID=your_gcp_project_id
PUBLIC_OBJECT_SEARCH_PATHS=/your-bucket/public
PRIVATE_OBJECT_DIR=/your-bucket/.private
```

4. Set up the database:
```bash
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:5000` to see the application.

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and context
│   │   └── App.tsx        # Main app component
├── server/                # Backend Express application
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data layer interface
│   ├── db.ts             # Database configuration
│   └── index.ts          # Server entry point
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema definitions
└── uploads/              # Local file uploads (development)
```

## 🌍 Internationalization

The application supports full bilingual functionality:

- **Language Files**: Located in `client/src/lib/translations.ts`
- **Context Provider**: Language state management in `client/src/lib/language-context.tsx`
- **Product Localization**: Database fields for both English and Chinese content
- **UI Translation**: All interface elements support both languages
- **Persistence**: Language preference saved in localStorage

## 🔧 Admin Access

Access the admin panel at `/admin` with the configured admin credentials. The admin interface provides:

- **Products Tab**: Add, edit, and manage inventory
- **Orders Tab**: View, update status, and cancel orders  
- **Calendar Tab**: Visual pickup scheduling (excludes cancelled orders)

## 📧 Email Configuration

Order confirmation emails are sent automatically via SendGrid:

1. Configure your SendGrid API key in environment variables
2. Verify your sender email address in SendGrid
3. Emails are sent for all new orders with order details and pickup/shipping information

## 🎨 Customization

### Styling
- Colors and themes: `client/src/index.css`
- Component variants: Individual component files
- Responsive breakpoints: Tailwind CSS configuration

### Content
- Product categories: Update in database and navigation
- Business information: `client/src/components/footer.tsx`
- Hero content: `client/src/components/hero.tsx`

## 📱 Deployment

The application is ready for deployment on platforms like:
- **Replit Deployments** (recommended for quick setup)
- **Vercel** (frontend) + **Railway/Render** (backend)
- **Heroku**
- **Digital Ocean App Platform**

Ensure all environment variables are configured in your deployment platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Xu's Nursery**
- Location: Irvington, Fremont CA 94538
- Hours: Mon-Fri 3PM-6PM, Sat-Sun 10AM-6PM
- Facebook: [Xu's Nursery Facebook Page](https://www.prod.facebook.com/profile.php?id=61553061830205&mibextid=wwXIfr)

---

*Seasoned garden enthusiasts bringing you beautiful outdoor flowers and fresh fruit plants in Fremont.*