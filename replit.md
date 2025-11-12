# Build Moat - Community-Based Competitive Advantage Platform

## Overview

Build Moat is a marketing and consulting website focused on helping founder-led businesses create AI-proof competitive advantages through strategic community design. The platform introduces the MOAT Framework, a methodology for transforming customers into loyal, defensible communities. It is a full-stack TypeScript application with a React frontend and Express backend, designed to showcase community strategy services and facilitate client engagement through consultation bookings. The project's ambition is to provide services that enable businesses to build unique, community-driven competitive moats that are resilient to AI commoditization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

The frontend uses React 18 with TypeScript, Vite, Wouter for routing, and TanStack Query for server state management. The UI is built with Shadcn/ui (Radix UI primitives) and Tailwind CSS, adhering to a minimalist black/white aesthetic with large, bold Inter typography, card-based layouts, and sharp, non-rounded corners. Elevation is achieved via opacity-based overlays. Key routes include the homepage, services overview, detailed service pages, contact, and assessment forms.

### Backend

The backend is built with Express.js and TypeScript, utilizing ESM modules. It employs a Vite middleware for development with HMR and a separate build process for production. The API is RESTful, prefixed with `/api`, and uses a storage abstraction layer with PostgreSQL via Drizzle ORM. Key API endpoints handle newsletter subscriptions (Beehiiv), contact form submissions (SendGrid), MOAT Assessment submissions, Product Assessment submissions, and a comprehensive authentication system.

### Data Storage

PostgreSQL is used as the primary database, accessed via the Neon serverless driver and Drizzle ORM. The schema includes tables for `users`, `leads`, `assessments`, `assessment_answers`, `product_leads`, `product_assessments`, and `product_assessment_answers`, all utilizing UUID primary keys. Drizzle handles schema migrations.

### Authentication and Authorization

The system includes a full authentication system with bcrypt hashing, Express sessions, and a PostgreSQL session store. Protected API and frontend routes ensure secure access to admin functionalities. A password reset flow is implemented using SendGrid for email token delivery.

### Features

-   **MOAT Assessment**: A 20-question interactive quiz evaluating business defensibility against AI, featuring lead capture and automated score-based email delivery with personalized recommendations.
-   **Product Assessment**: A 20-question assessment for product managers to evaluate AI commoditization risk, including lead capture and score-based email delivery.

## External Dependencies

### UI/Component Libraries

-   **@radix-ui/**: Primitives for accessible components.
-   **lucide-react**: Icon system.
-   **embla-carousel-react**: Content carousels.
-   **cmdk**: Command palette.

### State Management

-   **@tanstack/react-query**: Asynchronous state management.
-   **react-hook-form**: Form handling.
-   **date-fns**: Date manipulation.

### Database & ORM

-   **drizzle-orm**, **drizzle-kit**: ORM and schema management.
-   **@neondatabase/serverless**: Serverless PostgreSQL connections.
-   **drizzle-zod**: Automatic Zod schema generation.

### Build Tools

-   **Vite**: Frontend build tool.
-   **esbuild**: Server bundling.
-   **PostCSS**, **Tailwind CSS**, **Autoprefixer**: Styling utilities.
-   **TypeScript**: Type checking.

### Third-Party Services

-   **Beehiiv**: Newsletter subscription management.
-   **SendGrid**: Email delivery for contact forms, assessment results, and password resets, integrated via Replit Connector.