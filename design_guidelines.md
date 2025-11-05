# Design Guidelines for buildmoat.co.uk

## Design Philosophy
**Aesthetic Reference**: McKinsey + Apple fusion - precise, restrained, inevitable. Strategic advisory firm authority, not agency or startup energy.

## Color System
- **Background**: Pure white (`#FFFFFF`)
- **Text**: Pure black (`#000000`)
- **No gradients, no grays, no color accents**
- Binary contrast only

## Typography
**Font Selection**: Choose ONE from:
- Inter
- Neue Montreal  
- HK Grotesk
- IBM Plex Sans

**Hierarchy**:
- **Hero Headlines**: 56-72px (desktop), 36-48px (mobile), font-weight: 600-700, line-height: 1.1
- **Section Headlines**: 40-48px (desktop), 32-40px (mobile), font-weight: 600, line-height: 1.2
- **Subheadings**: 24-32px, font-weight: 500, line-height: 1.3
- **Body Text**: 18-20px, font-weight: 400, line-height: 1.6
- **Small Text**: 14-16px, font-weight: 400

## Layout System
**Spacing Primitives**: Use Tailwind units of 8, 12, 16, 20, 24, 32 (e.g., `p-8`, `mt-20`, `gap-16`)

**Generous Breathing Room**:
- Section padding: `py-32` (desktop), `py-20` (mobile)
- Between elements: `mb-12` to `mb-20`
- Container max-width: `max-w-6xl` for content, `max-w-4xl` for text blocks
- Line length for readability: `max-w-prose` for paragraphs

**Grid Strategy**:
- Single column for most content (authority and focus)
- Two-column layout ONLY for services framework table
- No multi-column feature grids

## Components

### Navigation
- Fixed top navigation, white background
- Logo (text-based): "Build Moat" in selected font, black
- Links: About | Services | Contact
- CTA Button: "Book Assessment" (black button style)
- Clean horizontal layout, centered or right-aligned nav items

### Buttons
- **Primary**: Black background, white text, sharp corners (`rounded-none`)
- Padding: `px-8 py-4`
- Font-weight: 500
- Hover: Subtle opacity change only
- No blur backgrounds needed (no images behind buttons)

### Content Sections
- Full-width white background containers
- Centered content with max-width constraints
- Large top/bottom padding for breathing room
- Text blocks left-aligned within centered container

### Framework Table (Services Page)
- Clean two-column table layout
- Column 1: Pillar name (bold)
- Column 2: Description
- Horizontal dividers between rows (1px black)
- No background colors, pure structural presentation

### Proof Section
- Simple list format for BroxTown/HertsTown metrics
- Arrow bullets (→) for metric points
- Clean vertical spacing between items

## Page-Specific Layouts

### Homepage
1. **Hero**: Large headline + subheadline + single CTA button, massive top padding
2. **The Threat**: Headline + bulleted pain points (→ bullets)
3. **The Moat**: Headline + explanatory paragraphs
4. **Framework Overview**: Headline + 4-pillar table/list
5. **Proof**: Headline + community examples with metrics
6. **Final CTA**: Blueprint Session offer + two CTA buttons

### About Page
- Long-form narrative format
- Section breaks with generous whitespace
- Pull quotes or emphasized text for key insights
- Timeline/journey structure

### Services Page
- MOAT Framework detailed breakdown
- Blueprint Session details (price, timeline, deliverables)
- Process explanation
- CTA at bottom

### Contact Page
- Centered form or booking information
- Minimal fields
- Clear next steps
- Alternative contact methods (email)

## Images
**Critical**: NO images, NO photography, NO illustrations, NO icons
- Pure typographic website
- All visual hierarchy created through type scale, weight, and spacing
- The absence of imagery IS the design statement

## Animations
None. Static, confident presentation.

## Restrictions
- No decorative elements whatsoever
- No rounded corners except button sharp edges
- No shadows or depth effects
- No background patterns or textures
- Maximum restraint = maximum authority