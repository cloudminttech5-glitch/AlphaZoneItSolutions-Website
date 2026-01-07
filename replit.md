# Alpha Zone IT Solutions Website

## Overview

This is a marketing website for Alpha Zone Information Technology LLC, a Dubai-based IT services company. The site showcases their comprehensive IT solutions including software development, web design, data management, IT infrastructure, digital marketing, and training services. Built as a single-page application with smooth scroll navigation, contact form, and modern animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for scroll animations and interactive elements
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express
- **Purpose**: Currently serves as a static file server for the built React application
- **Database**: PostgreSQL configured via Drizzle ORM (schema in `shared/schema.ts`)
- **Build Process**: Custom esbuild script bundles server code with selective dependency bundling

### Project Structure
```
client/           # React frontend application
  src/
    components/   # Reusable UI components
    pages/        # Route page components
    hooks/        # Custom React hooks
    lib/          # Utility functions
server/           # Express backend
shared/           # Shared code between frontend/backend (schema, types)
migrations/       # Drizzle database migrations
```

### Design Patterns
- Component-based architecture with clear separation of concerns
- Path aliases (`@/` for client, `@shared/` for shared code)
- CSS-in-JS avoided in favor of Tailwind utility classes
- Form validation schema defined with Zod, shared for client-side validation

## External Dependencies

### UI Framework
- **Radix UI**: Accessible component primitives (dialog, dropdown, tabs, etc.)
- **shadcn/ui**: Pre-built components using Radix + Tailwind

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and migrations
- **drizzle-kit**: Migration management (`npm run db:push`)

### Animation & Interaction
- **Framer Motion**: Scroll-triggered animations and page transitions
- **Embla Carousel**: Carousel/slider functionality

### Form Handling
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **@hookform/resolvers**: Connects Zod schemas to React Hook Form

### Fonts
- Plus Jakarta Sans (body text)
- Outfit (display/headings)
- Loaded via Google Fonts in `index.html`