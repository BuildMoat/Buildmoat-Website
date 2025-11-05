# Design Guidelines for buildmoat.co.uk

## Design Philosophy
**Aesthetic Reference**: Basic Agency template - large bold typography, minimal black/white design, full-width imagery, card-based layouts. Strategic consultancy authority meets modern creative agency energy.

## Color System
- **Background**: Pure white (`#FFFFFF`)
- **Text**: Pure black (`#000000`)  
- **Overlays**: Black with opacity for text over images
- Binary contrast only - no gradients, no grays, no color accents

## Typography
**Font**: Inter (primary choice)

**Hierarchy**:
- **Hero Headlines**: 72-96px (desktop), 48-56px (mobile), font-weight: 700, line-height: 1.0, tracking: -0.02em
- **Section Headlines**: 56-64px (desktop), 40-48px (mobile), font-weight: 700, line-height: 1.1
- **Project Titles**: 32-40px, font-weight: 600, line-height: 1.2
- **Body Text**: 18-20px, font-weight: 400, line-height: 1.6
- **Captions/Labels**: 14-16px, font-weight: 500, uppercase tracking: 0.1em

## Layout System
**Spacing Primitives**: Tailwind units of 8, 12, 16, 24, 32, 40

**Section Structure**:
- Hero sections: Full viewport height (100vh) with centered content
- Content sections: `py-32` (desktop), `py-20` (mobile)
- Container: `max-w-7xl` for general content, `max-w-4xl` for text blocks
- Card grids: `gap-8` between items

## Components

### Navigation
- Fixed top, white background, subtle bottom border (1px black)
- Logo: "Build Moat" text-based, 24px, font-weight: 700
- Links: About | Services | Work | Contact (18px, font-weight: 500)
- CTA: "Book Assessment" black button
- Horizontal layout, items spread across nav

### Buttons
**On White Background**:
- Black background, white text, `px-8 py-4`, `rounded-none`
- Font-weight: 600, 16px

**On Images** (Hero/Full-width sections):
- White text, blurred black background (`backdrop-blur-md bg-black/40`)
- Same padding/sizing as above
- No hover states (button component handles this)

### Hero Section
- **Full viewport height** (100vh)
- Large background image (full-bleed, cover)
- Centered content overlay with black gradient overlay (bottom-to-top, 0-60% opacity)
- Massive headline (72-96px) in white
- Subheadline below (24px, white, max-w-2xl)
- Single CTA button with blurred background
- Scroll indicator at bottom

### Project/Work Cards
**Grid Layout**: 
- 2 columns on desktop (`grid-cols-2`), 1 on mobile
- `gap-8` between cards
- Aspect ratio 4:3 for images

**Card Structure**:
- Full-width image (grayscale filter on hover for variety)
- Black overlay on hover revealing project details
- Title overlay (32px, white, bottom-left, `p-8`)
- Category label (14px, uppercase, white, top-left)
- Click-through to project detail

### Content Sections
**Full-Width Image Sections**:
- Background image spanning full viewport width
- Text overlay with gradient or solid black panel (left/right side)
- Headline + body text + CTA within panel
- 60/40 or 50/50 split (image/text)

**Text-Only Sections**:
- Centered container (`max-w-4xl`)
- Large section headline
- Body text in `max-w-prose` blocks
- Generous `mb-16` between paragraphs

### Framework/Services Display
- Vertical list format with large numbers/icons
- Each item: Number (left), Title + Description (right)
- Horizontal divider lines (1px, black, 40% opacity)
- `py-12` padding per item

## Page Layouts

### Homepage
1. **Hero**: Full-screen image, large headline overlay, CTA button with blur
2. **The Moat** (Full-width image section): Image background, text panel overlay explaining concept
3. **Framework Grid**: 2x2 grid of framework pillars with icons/numbers
4. **Proof**: Image + text split section with community metrics
5. **Work Showcase**: 4-6 project cards in grid
6. **Final CTA**: Full-width dark section, centered headline + dual CTAs

### Services Page
- Hero with service overview image
- Framework breakdown (vertical list format)
- Blueprint Session details (text section, pricing table)
- Process visualization (numbered steps, 2-column layout)
- CTA section

### Work/Portfolio Page
- Grid of 6-12 project cards
- Filterable categories (top of page)
- Minimal pagination/load more

### About Page
- Hero image (team/office)
- Long-form narrative sections alternating text-only and image-text splits
- Pull quotes in larger type (32px, centered)
- Timeline with milestone markers

### Contact Page
- Split layout: Left (form), Right (full-height image)
- Minimal form fields (Name, Email, Message, Budget)
- Alternative contact info below form
- Office location/hours if applicable

## Images
**Required Placements**:
- Homepage hero: Workspace/strategy session, high-contrast B&W
- Service sections: Abstract business imagery, architecture, clean compositions
- Project cards: Work examples, results screenshots, before/after
- About page: Team, office, process shots

**Treatment**:
- High-contrast black and white conversions
- Sharp focus, minimal depth of field
- Professional photography aesthetic
- No stock imagery that looks generic

**Sources**: Unsplash, Pexels (search: "business strategy", "architecture minimal", "workspace monochrome", "corporate professional")

## Restrictions
- No decorative elements or patterns
- No shadows except subtle card hover (`shadow-2xl`)
- No animations/transitions except subtle opacity/scale on hover
- Maximum restraint in everything except typography scale