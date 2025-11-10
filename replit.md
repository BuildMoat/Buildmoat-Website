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
- `/services` - MOAT Framework services overview with 4 service offerings
- `/services/blueprint-session` - Detailed page for MOAT Blueprint Session (£4,000 | 2 weeks)
- `/services/foundation-build` - Detailed page for MOAT Foundation Build (£15,000–£50,000 | 3–6 months)
- `/services/transformation-program` - Detailed page for MOAT Transformation Program (£40,000–£80,000 | 6–9 months)
- `/services/strategic-advisory` - Detailed page for MOAT Strategic Advisory (£5,000–£15,000/month | Ongoing)
- `/contact` - Consultation booking form
- `/resources` - Placeholder for future content
- `/faq` - Frequently Asked Questions
- `/assessment` - MOAT Assessment (20-question quiz with lead capture and score-based email delivery)
- `/admin` - Admin dashboard (protected, requires authentication, includes logout button in header)
- `/login` - Admin login page
- `/forgot-password` - Password reset request page
- `/reset-password` - Password reset page (with token)
- `/privacy` - Privacy Policy page (UK GDPR compliant)
- `/terms` - Terms and Conditions page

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
- Database-backed storage using PostgreSQL (DatabaseStorage class)

**API Endpoints:**
- POST `/api/newsletter/subscribe` - Newsletter subscription via Beehiiv API
- POST `/api/contact` - Contact form with SendGrid email delivery and honeypot spam protection
- POST `/api/assessments` - Assessment submission with lead capture, scoring, and email delivery

### Data Storage Solutions

**Current Implementation:**
- PostgreSQL database using Neon serverless driver
- DatabaseStorage class implements IStorage interface
- Drizzle ORM for type-safe database operations

**Database Infrastructure:**
- Drizzle ORM configured for PostgreSQL dialect (neon-http driver)
- Neon Database serverless connection
- Schema location: `shared/schema.ts`
- Database connection: `server/db.ts`
- Environment variable: `DATABASE_URL`

**Schema Design:**
- `users` - User accounts with UUID primary keys
- `leads` - Assessment lead capture with contact and firmographic data
- `assessments` - Assessment submissions with total score, score band, and email status
- `assessment_answers` - Individual question responses with points per answer
- All tables use UUID primary keys generated via PostgreSQL `gen_random_uuid()`
- Zod validation schemas generated from Drizzle schemas
- Type inference for Insert/Select operations

**Migration Strategy:**
- Schema changes pushed directly using `npm run db:push`
- No manual SQL migrations required
- Drizzle handles schema synchronization automatically

### Authentication and Authorization

**Implementation Complete:**
- Full authentication system with bcrypt password hashing
- Express session middleware with PostgreSQL session store (connect-pg-simple)
- Protected API routes using requireAuth middleware
- Protected frontend routes (Admin page redirects to login if not authenticated)
- Password reset flow with email token delivery via SendGrid

**Admin Credentials:**
- Username: "Admin"
- Password: "Aloraban1!" (stored as bcrypt hash in database)
- User ID: Pre-seeded in database via storage initialization

**Session Management:**
- Cookie-based sessions with httpOnly flag for security
- Sessions stored in memory using memorystore (reliable for development)
- Session secret from environment variable SESSION_SECRET
- Session expires after 24 hours of inactivity
- Sessions persist during server runtime but reset on server restart
- **Important**: Due to browser third-party cookie blocking in Replit webview iframe, authentication must be tested by opening the app in a new tab/window or different browser

**Auth API Endpoints:**
- POST `/api/auth/login` - Login with username/password
- POST `/api/auth/logout` - Logout and destroy session
- GET `/api/auth/session` - Check current session status
- POST `/api/auth/forgot-password` - Request password reset (sends email with token)
- POST `/api/auth/reset-password` - Reset password using token

**Protected Routes:**
- All `/api/admin/*` endpoints require authentication
- Frontend `/admin` page checks session and redirects to `/login` if not authenticated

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

**Third-Party Services:**
- **Beehiiv** - Newsletter subscription management (configured)
  - Environment: BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID
  - Newsletter link: https://the-moat.beehiiv.com
- **SendGrid** - Email delivery service (configured via Replit Connector)
  - Implementation: Replit-managed SendGrid connector (connection:conn_sendgrid_*)
  - Client creation: Fresh MailService instance per request via `getUncachableSendGridClient()`
  - Credential validation: REPLIT_CONNECTORS_HOSTNAME, X_REPLIT_TOKEN, connector settings
  - Verified sender: Managed through Replit connector settings
  - Used for:
    - Contact form: dual emails (admin notification + user confirmation)
    - Assessment: dual emails (user results + admin notification)
    - Password reset: token delivery email
  - Security: No shared state between requests, fresh credentials per send
- No analytics tracking implemented (future consideration)
- No payment processing (consultation booking is inquiry-based via Calendly)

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

## MOAT Assessment Feature

### Overview
Interactive 20-question assessment that evaluates business defensibility against AI disruption and competitive pressure. Includes lead capture and automated score-based email delivery with personalized recommendations.

### User Flow
1. **Introduction Screen** - Value proposition, benefits, time estimate
2. **Assessment Questions** - 20 questions across 4 categories with progress tracking
3. **Lead Capture Form** - Required and optional firmographic data collection
4. **Results Display** - Score, band classification, and next steps
5. **Email Delivery** - Automated personalized email based on score band

### Question Categories
1. **Customer Acquisition & Loyalty** (5 questions)
2. **Competitive Differentiation** (5 questions)
3. **Community & Belonging** (5 questions)
4. **Strategic Positioning** (5 questions)

### Scoring System
- Total possible score: 100 points (20 questions × 5 points max)
- Score bands with personalized email templates:
  - **Existential Threat (0-19)**: Business in serious danger, urgent transformation required
  - **Critical (20-39)**: Highly vulnerable, expert guidance needed immediately
  - **Vulnerable (40-59)**: Concerning vulnerabilities, 18-24 month window to act
  - **Defensible (60-79)**: Good fundamentals, room to strengthen moat
  - **Fortress (80-100)**: Genuinely defensible, AI-proof competitive advantages

### Lead Capture Form
- **Required Fields**: firstName, lastName, email, companyName, role, industry, companySize, biggestChallenge
- **Optional Fields**: website, location, howDidYouHear
- **Consent**: Checkbox agreement to receive results and occasional emails (required)
- **Button Text**: "Get My Results →" with arrow icon
- **Privacy Notice**: "Your information is secure and will never be shared"

### Technical Implementation
- **Questions Data**: `shared/assessmentQuestions.ts` - Centralized question/option/scoring configuration
- **Frontend**: `client/src/pages/Assessment.tsx` - Multi-step wizard with React Hook Form validation
- **Backend**: `server/routes.ts` - `/api/assessments` endpoint with server-side score calculation
- **Database**: PostgreSQL with leads, assessments, and assessment_answers tables
- **Email**: SendGrid integration with HTML/text templates per score band (5 bands)
- **Security**: Server-side validation, HTML escaping, email status tracking, answer integrity checks