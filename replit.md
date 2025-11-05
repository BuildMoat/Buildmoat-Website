# Build Moat - Community-Based Competitive Advantage Platform

## Overview

Build Moat is a marketing and consulting website that helps founder-led businesses build AI-proof competitive moats through strategic community design. The platform presents the MOAT Framework methodology for creating defensible business advantages by transforming customers into loyal communities that competitors cannot replicate.

This is a full-stack TypeScript application with a React frontend and Express backend, designed to showcase community strategy services and facilitate client engagement through consultation bookings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight React Router alternative)
- TanStack Query (React Query) for server state management

**UI Component System:**
- Shadcn/ui component library (Radix UI primitives with custom styling)
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Design system follows minimalist black/white aesthetic inspired by "Basic Agency" template

**Design Philosophy:**
- Pure binary contrast (black #000000 and white #FFFFFF only)
- Large bold typography using Inter font family
- Card-based layouts with consistent spacing primitives
- No rounded corners (border-radius: 0) for sharp, modern aesthetic
- Elevation system using opacity-based overlays instead of shadows

**Routing Structure:**
- `/` - Homepage with hero, framework overview, and CTAs
- `/about` - Origin story and philosophy
- `/services` - MOAT Framework details
- `/contact` - Consultation booking form
- `/resources` - Placeholder for future content

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system throughout
- Custom Vite integration for SSR-ready development

**Development Workflow:**
- Vite middleware mode for HMR during development
- Separate build process for client (Vite) and server (esbuild)
- Production serves static files from built client

**API Design:**
- RESTful structure with `/api` prefix convention
- Storage abstraction layer (IStorage interface) for CRUD operations
- Currently using in-memory storage (MemStorage) with ready interface for database migration

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map-based MemStorage class
- User schema defined with Drizzle ORM types

**Database Infrastructure (Configured but Inactive):**
- Drizzle ORM configured for PostgreSQL dialect
- Neon Database serverless driver included
- Schema location: `shared/schema.ts`
- Migration output: `./migrations`
- Environment variable: `DATABASE_URL` (required when database is provisioned)

**Schema Design:**
- Users table with UUID primary keys (PostgreSQL `gen_random_uuid()`)
- Zod validation schemas generated from Drizzle schemas
- Type inference for Insert/Select operations

**Migration Strategy:**
- The storage interface (IStorage) abstracts database operations
- Switching from MemStorage to database implementation requires:
  1. Database provisioning (Postgres/Neon)
  2. Running `npm run db:push` to sync schema
  3. Implementing database-backed storage class
  4. Swapping storage instance in server code

### Authentication and Authorization

**Current State:**
- User schema includes username/password fields
- No active authentication middleware implemented
- Session management dependency included (connect-pg-simple) but not configured
- Credential-based fetch requests configured throughout

**Future Implementation Path:**
- Express session middleware with PostgreSQL session store
- Password hashing (bcrypt/argon2) needed before production
- Protected routes for authenticated user actions
- Cookie-based sessions with httpOnly flags

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* family (20+ primitives for accessible components)
- lucide-react for icon system
- embla-carousel-react for content carousels
- cmdk for command palette patterns

**State Management:**
- @tanstack/react-query (v5) for async state
- react-hook-form with @hookform/resolvers for form handling
- date-fns for date manipulation

**Database & ORM:**
- drizzle-orm with drizzle-kit for schema management
- @neondatabase/serverless for serverless Postgres connections
- drizzle-zod for automatic Zod schema generation

**Build Tools:**
- Vite with @vitejs/plugin-react
- esbuild for server bundling
- PostCSS with Tailwind CSS and Autoprefixer
- TypeScript for type checking (tsc in check mode)

**Development Tools:**
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer for Replit integration
- tsx for TypeScript execution in development

**Asset Management:**
- Stock images stored in `attached_assets/stock_images/`
- Vite alias `@assets` points to `attached_assets` directory
- Images imported directly into React components

**Third-Party Services (Not Yet Integrated):**
- No email service configured (needed for contact form)
- No analytics tracking implemented
- No payment processing (consultation booking is inquiry-based)

### Content Strategy

**Marketing Copy:**
- Stored in `attached_assets/` as reference documents
- Homepage flow: Threat → Promise → Framework → Proof → CTA
- About page emphasizes real-world community building experience
- Services page details MOAT Framework pillars

**Core Value Proposition:**
- Community as defensive moat against AI commoditization
- Framework: Mission, Organic Leadership, Authentic Engagement, Tribal Identity
- Proof points: BroxTown & HertsTown case studies with 95%+ retention