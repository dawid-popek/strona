# Overview

This is a full-stack web application for M&M Studio, a professional hair salon in Zgierz, Poland. The application serves as a modern, responsive website showcasing the salon's services, gallery, contact information, and booking integration. Built with React on the frontend and Express on the backend, it features a clean, elegant design with smooth animations and professional presentation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for smooth scroll animations and transitions
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite for fast development and optimized builds

## Backend Architecture  
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development**: TSX for TypeScript execution
- **Storage**: In-memory storage implementation with interface for future database integration
- **API**: RESTful API structure (currently minimal, ready for expansion)

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Provider**: Neon Database serverless PostgreSQL
- **Schema**: User management schema with username/password authentication
- **Migrations**: Drizzle Kit for database schema management

## Styling and Design System
- **Design Tokens**: CSS custom properties for consistent theming
- **Color Palette**: Warm, professional salon colors (beige, soft gold, charcoal)
- **Typography**: Google Fonts (Lora serif for headings, Open Sans for body text)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Library**: Comprehensive UI component system with consistent styling

## Development Workflow
- **Build Process**: Separate client and server builds with Vite and esbuild
- **Development Server**: Hot module replacement with Vite middleware
- **Type Safety**: Shared TypeScript schemas between client and server
- **Path Aliases**: Configured for clean imports (@/, @shared/)

# External Dependencies

## Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing

## UI and Styling
- **@radix-ui/***: Accessible, unstyled UI primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework
- **framer-motion**: Animation library for React
- **lucide-react**: Modern icon library
- **class-variance-authority**: Utility for creating component variants

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

## Business Integrations
- **Booksy**: External booking system integration (redirects to Booksy platform)
- **Google Maps**: Location and directions integration
- **Unsplash**: Image hosting for gallery and hero sections

## Form and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema definition
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

## Production Considerations
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Date Handling**: date-fns for date manipulation and formatting
- **Build Optimization**: Separate client/server builds with appropriate bundling
- **Security**: Production headers, request limits, and error handling
- **Monitoring**: Health check endpoints and application logging
- **Deployment**: Multi-platform support (Render, Railway, Heroku, Vercel)

# Deployment Architecture
## Build Process
1. **Frontend Build**: Vite optimizes React app → `dist/public/`
2. **Backend Build**: esbuild bundles Express server → `dist/index.js`
3. **Static Serving**: Express serves built frontend in production
4. **Health Monitoring**: `/api/health` and `/api/status` endpoints

## Hosting Platform Configurations
- **Render**: `render.yaml` with auto-deploy from Git
- **Railway**: `railway.json` with Nixpacks builder
- **Heroku**: `Procfile` with slug optimization
- **Vercel**: `vercel.json` with serverless functions
- **Docker**: Multi-stage build with Alpine Linux

## Environment Variables
- `NODE_ENV`: production/development mode switching
- `PORT`: Server port (default: 5000)
- `DATABASE_URL`: PostgreSQL connection string (if using DB)

## Security Features
- Content Security Policy headers
- Request size limits (10MB)
- XSS and clickjacking protection
- Non-root Docker user