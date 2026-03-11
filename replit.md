# BuildMoat - Human Infrastructure for AI Adoption

## Overview

BuildMoat is a strategic consulting website focused on helping enterprise AI leaders close the AI adoption gap through human infrastructure and community-driven behavior change. The platform introduces the MOAT Framework, a methodology for building the human systems that turn AI investments into daily habits. It is a full-stack TypeScript application with a React frontend and Express backend, designed to showcase AI adoption services and facilitate client engagement through consultation bookings.

## Recent Changes (March 2026)

- **AI Compliance Co-Pilot Service Page**: Full page at `/services/ai-compliance-copilot` with hero (grayscale bg image, dark overlay, metrics strip), problem/solution/deliverables sections, and two early-access CTAs (Discovery Call + Join The Waitlist). Waitlist popup modal collects First Name, Last Name, Work Email; submits to `/api/compliance-waitlist`; shows success confirmation.
- **Compliance Waitlist Backend**: `complianceWaitlist` table in schema, `/api/compliance-waitlist` POST endpoint saves to DB and sends admin email notification via nodemailer/SendGrid SMTP to hello@buildmoat.co.uk.
- **Unified Admin Inbox**: New page at `/admin/inbox` (AdminInbox.tsx) showing all submission types (MOAT leads, Product leads, Waitlists, Skills Mapper, Compliance Waitlist) in a single searchable, tab-filtered table. Accessible from all admin dashboard headers.
- **Services Nav Dropdown**: Navigation updated with Services dropdown (xl breakpoint) listing All Services and AI Compliance Co-Pilot.
- **Admin Endpoints**: `/api/admin/compliance-waitlist` and `/api/admin/skills-mapper` added; all admin pages link to Unified Inbox.
- **Contact Form**: "AI Compliance Co-Pilot" added to the service dropdown.
- **Resources Page**: MOAT Implementation Playbook removed; Guides section retained.

## Recent Changes (February 2026)

- **AI Skills Mapper**: Interactive lead magnet page at /ai-skills-mapper. Users fill a 10-field form (name, email, job title, company, role type, team size, AI usage, tasks & tools, AI challenge, urgency). OpenAI (gpt-4o-mini via Replit AI Integrations) generates a personalized HTML report with AI readiness score, skills gap analysis, role-specific opportunities, 30-day action plan, and team adoption strategy. Report displayed on page and emailed via SendGrid. Leads saved to database (skills_mapper_leads table), added to Google Sheets, and subscribed to Beehiiv newsletter with custom fields. Discovery call link: calendly.com/emekaogb/ai-skills-mapper.

## Recent Changes (January 2026)

- **AI Consumption Gap Calculator**: Interactive calculator at /ai-consumption-calculator for enterprise users to measure the gap between AI spend and actual usage. Features 6 inputs (company name, AI spend, employee count, usage rate slider, tool count, industry), calculates shelfware cost, adoption rate, tool fragmentation, and cost per active user. Provides tiered intervention recommendations (Tier 1: Optimization, Tier 2: Acceleration, Tier 3: Transformation). Includes email report capture with SendGrid delivery and Google Sheets integration.
- **Gated Downloads**: Free downloadable resources (AI Anxiety Guide, AI Transformation Gap ebook, 5 Persona Pain Point Libraries) now gated with name/email/company form. PDFs sent via email with attachments, leads saved to database and Google Sheets.
- **Persona Pain Point Libraries**: 5 one-pager guides for key personas (Head of AI, Change Director, VP Operations, Head of Innovation, Risk & Compliance Lead) capturing the 5 blockers they face and how community solves each one.
- **Branding Update**: Changed "Build Moat" to "BuildMoat" site-wide (navigation, footer, legal pages, meta tags)
- **Footer Updates**: New slogan "Human infrastructure for AI adoption", updated newsletter subtitle, removed "Strategic defensibility through community"
- **FAQ Page Rewrite**: Complete rewrite with 19 new questions covering AI adoption, human infrastructure, MOAT Framework, services, pricing
- **AI Adoption Office Guide**: New reference guide at /guides/ai-adoption-office covering the enterprise AI adoption operating model
- **Resources Page**: Added Guides section with AI Adoption Office reference material
- **Image Preloading**: Hero images now preload on app initialization for faster page loads
- **Contact Page**: Simplified hero to just "Get in touch"
- **About Page**: Updated founder description with expanded content about Emeka's background and MOAT Framework development
- **Workshop Page Theme Update**: Reverted to default black/white theme for brand consistency across the site
- **Workshop AI Adoption Focus**: Repositioned workshop to address AI adoption challenges (15% adoption gap) in financial services, using MOAT Framework

## Recent Changes (December 2025)

- **30-Day Pilot Redesign**: Complete overhaul of /30-day-pilot page with 8 comprehensive sections: Hero, Reality, Three Pillars (Visible/Social/Measurable), What's Different comparison, 4-week timeline, 6 deliverables, Audience fit criteria, CTA with name/email/company fields
- **Google Sheets Integration**: Waitlist signups automatically appended to connected Google Sheet using Replit connector

## Recent Changes (November 2025)

- **Google Analytics Integration**: Implemented GA4 tracking with measurement ID G-E0N28WEC59, including automatic SPA page view tracking on route changes
- **Hero Section Updated**: Main page hero now features "Build The Moat AI Cannot Cross" with metrics-focused subheadline emphasizing 30-50% CAC reduction and category leadership for £1M-£50M businesses
- **Services Page Updated**: Hero subheadline changed to "MOAT Audits, transformation programs, and strategic advisory for £1M-£50M businesses facing AI commoditization" with CTA button removed for cleaner design
- **FAQ Page Expansion**: Comprehensive FAQ page with 19 questions across 5 categories (About The MOAT Framework, Timeline & Results, Applicability & Fit, Working With BuildMoat, Still Unsure?)
- **SEO Optimization**: Complete site-wide SEO optimization with meta tags, Open Graph, Twitter cards, and natural keyword integration
- **Positioning Shift**: All "startup" references removed site-wide, repositioned for established businesses (£1M-£50M revenue)
- **Framework Page Enhancement**: Full author details added (Emeka Ogbonnaya with LinkedIn link, profile image, and links to Broxtown, Hertstown, and The MOAT newsletter)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

The frontend uses React 18 with TypeScript, Vite, Wouter for routing, and TanStack Query for server state management. The UI is built with Shadcn/ui (Radix UI primitives) and Tailwind CSS, adhering to a minimalist black/white aesthetic with large, bold Inter typography, card-based layouts, and sharp, non-rounded corners. Elevation is achieved via opacity-based overlays. Key routes include the homepage, services overview, detailed service pages, contact, and assessment forms.

### Backend

The backend is built with Express.js and TypeScript, utilizing ESM modules. It employs a Vite middleware for development with HMR and a separate build process for production. The API is RESTful, prefixed with `/api`, and uses a storage abstraction layer with PostgreSQL via Drizzle ORM. Key API endpoints handle newsletter subscriptions (Beehiiv), contact form submissions (SendGrid), MOAT Assessment submissions, Product Assessment submissions, and a comprehensive authentication system.

### Data Storage

PostgreSQL is used as the primary database, accessed via the Neon serverless driver and Drizzle ORM. The schema includes tables for `users`, `leads`, `assessments`, `assessment_answers`, `product_leads`, `product_assessments`, `product_assessment_answers`, and `waitlist_emails`, all utilizing UUID primary keys. Drizzle handles schema migrations.

### Authentication and Authorization

The system includes a full authentication system with bcrypt hashing, Express sessions, and a PostgreSQL session store. Protected API and frontend routes ensure secure access to admin functionalities. A password reset flow is implemented using SendGrid for email token delivery.

### Features

-   **MOAT Assessment**: A 20-question interactive quiz evaluating business defensibility against AI, featuring lead capture and automated score-based email delivery with personalized recommendations.
-   **Product Assessment**: A 20-question assessment for product managers to evaluate AI commoditization risk, including lead capture and score-based email delivery.
-   **Workshop Waitlist**: Waitlist signup at /workshop for BuildMoat Workshop (January 2026) with name, email, and role fields. Uses default black/white theme for brand consistency, personalized confirmation emails, database storage, and Google Sheets integration.
-   **30-Day Pilot Waitlist**: Comprehensive waitlist signup at /30-day-pilot for 30-Day AI Adoption Pilot (January 2026) with name, email, and company fields. Features 8 sections including 4-week timeline, comparison table, deliverables, and audience fit criteria. Default black/white theme for brand consistency.
-   **AI Consumption Gap Calculator**: Interactive calculator at /ai-consumption-calculator for measuring AI spend vs. usage gap. Calculates shelfware cost, adoption rate, tool fragmentation, and cost per active user. Provides tiered intervention recommendations with email report delivery.
-   **Gated Downloads**: Free downloadable PDFs (AI Anxiety Guide, AI Transformation Gap) gated with lead capture form. Resources sent via email with PDF attachments.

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
-   **SendGrid**: Email delivery for contact forms, assessment results, password resets, and workshop waitlist confirmations, integrated via Replit Connector.
-   **Google Sheets**: Waitlist signup data storage via Replit Connector, automatically syncs emails to connected spreadsheet.