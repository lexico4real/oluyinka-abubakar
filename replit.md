# Overview

This is a modern portfolio website for Oluyinka Abubakar, a Lead Software Engineer. The application showcases professional experience, projects, skills, and includes a contact form for potential clients or employers. Built as a full-stack web application with a React frontend and Express backend, it demonstrates expertise in modern web development technologies and serves as both a portfolio and a technical showcase.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side application is built with React and TypeScript, utilizing modern development patterns:

- **Framework**: React 18 with TypeScript for type safety and component-based architecture
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable interface elements
- **Styling**: Tailwind CSS with CSS custom properties for theming, supporting both light and dark modes
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture

The server-side follows a REST API pattern with Express.js:

- **Framework**: Express.js with TypeScript for the web server
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Validation**: Zod schemas for request/response validation shared between client and server
- **Storage Strategy**: Abstracted storage interface with in-memory implementation for development and database implementation for production
- **API Design**: RESTful endpoints for portfolio content (experiences, projects, blog posts, testimonials) and contact form submissions

## Data Storage Solutions

The application uses a flexible storage approach:

- **Database**: PostgreSQL as the primary database, configured through Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Schema**: Shared TypeScript types between frontend and backend for consistency

## Authentication and Authorization

Currently implements a simple approach suitable for a portfolio site:

- **Contact Forms**: No authentication required for contact submissions
- **Content Management**: Static content served through API endpoints
- **Session Management**: Express sessions with PostgreSQL session store for future admin features

## External Dependencies

### Cloud Services

- **Neon Database**: Serverless PostgreSQL hosting for production database
- **Font Services**: Google Fonts for typography (Inter font family)
- **Image Hosting**: Unsplash for placeholder images and professional headshots

### Development Tools

- **Replit Integration**: Configured for Replit development environment with runtime error overlay
- **Build Pipeline**: Vite for frontend builds, esbuild for backend compilation
- **Type Checking**: TypeScript compiler for static type analysis

### Third-Party Packages

- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS with autoprefixer for cross-browser compatibility
- **Icons**: Lucide React for consistent iconography, React Icons for brand icons
- **Utilities**: Class Variance Authority for component styling variants, date-fns for date manipulation
- **Development**: TSX for running TypeScript in development, various Replit-specific plugins

The architecture emphasizes type safety, developer experience, and scalability while maintaining simplicity for a portfolio application.
