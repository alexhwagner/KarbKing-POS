# KarbKing Tabacaria - Design Guidelines

## Design Approach
**Utility-Focused POS Application** - This is a productivity tool requiring speed, efficiency, and clear information hierarchy. Design prioritizes usability and rapid task completion over decorative elements.

## Core Visual Identity

### Color System
- **Base:** Dark mode foundation (#0f0f1a to #1a1a2e range)
- **Neon Accents:** Purple (#9b59ff, #b794f6) and Blue (#00d4ff, #60a5fa) for primary actions and highlights
- **Success/Positive:** Neon green (#00ff88) for confirmations and totals
- **Text:** White (#ffffff) for primary, gray-400 (#9ca3af) for secondary
- **Cards/Surfaces:** Slightly lighter than background (#1e1e30, #252538)

### Typography
- **Font Family:** System fonts for performance: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- **Hierarchy:**
  - App Name/Headers: Bold, 24-32px
  - Product Names: Medium, 16-18px
  - Prices: Semibold, 18-20px (prominent for POS context)
  - Labels/Meta: Regular, 14px
  - Receipt Text: Monospace, 12-14px (thermal printer aesthetic)

### Layout & Spacing
- **Spacing Units:** Tailwind scale - primarily use 2, 4, 6, 8, 12, 16, 24 for consistent rhythm
- **Card Padding:** 16-24px internal padding
- **Grid Gaps:** 12-16px between product cards
- **Border Radius:** 12-16px for cards, 8px for buttons, 6px for inputs

## Component Design

### Product Cards
- Rounded cards with subtle gradient backgrounds
- Hover state: Neon border glow (purple/blue) + slight scale transform
- Product image area (if applicable) at top, name and price below
- Category badge with colored background in top-right corner
- Quick add button with neon accent color

### Cart Interface
- Fixed sidebar or bottom sheet on mobile
- Real-time total with large, neon-green highlighted price
- Quantity controls: Minus/Plus buttons with center number display
- Remove item: Red accent with trash icon
- Smooth item addition animations (slide-in or fade-scale)

### Buttons
- **Primary Actions** (Finalizar Compra, Add Product): Neon gradient background, white text, medium shadow
- **Secondary Actions**: Transparent with neon border, neon text
- **Icon Buttons**: Circle or rounded square, subtle background
- All buttons: 44px minimum touch target height
- Hover: Brightness increase + subtle scale
- Active: Slight scale down

### Search & Filters
- Search bar: Full-width with neon accent border on focus
- Search icon embedded on left side
- Category filters: Pill-shaped buttons, active state with neon background

### Receipt/Ticket Preview
- White background mimicking thermal paper
- Monospace font throughout
- Center-aligned content
- Dotted separator lines between sections
- Bold text for totals
- Company name in larger bold text at top
- Print button: Fixed at bottom with clear CTA

## Layout Structure

### Main View (Products + Cart)
- **Desktop:** Two-column layout - Products grid (70%) + Cart sidebar (30%)
- **Mobile:** Single column with floating cart button, cart slides up as modal
- **Product Grid:** 2-3 columns on desktop, 1-2 on tablet, 1 on mobile

### Product Management
- List/Grid toggle view
- Inline edit capabilities with modal for detailed edits
- Floating "Add Product" button (bottom-right, neon gradient, with + icon)

### Navigation
- Minimal top bar with app name and key actions
- Tab-based navigation: "Vender" (POS), "Produtos" (Management), "Histórico" (if needed)
- Active tab: Neon underline or background highlight

## Animations & Interactions
- **Transitions:** 150-300ms for most interactions
- **Cart Updates:** Smooth number count-up for totals
- **Product Add:** Brief flash/pulse effect on cart icon
- **Modal Appearance:** Fade + scale from center
- **Loading States:** Subtle pulse on skeleton screens (avoid spinners)
- Keep animations minimal - prioritize speed over decoration

## Icons
- Embedded SVG icons only (no external libraries)
- Line-style icons, 2px stroke weight
- Icons needed: plus, minus, trash, search, print, edit, check, x-close, shopping-cart, receipt
- Neon accent colors for interactive icons

## Accessibility & Touch
- Minimum 44x44px touch targets for all interactive elements
- High contrast text (white on dark meets WCAG AAA)
- Focus states: 2px neon outline with offset
- Keyboard navigation support for all actions

## Responsive Breakpoints
- Mobile: < 640px (single column, full-width cards)
- Tablet: 640-1024px (2-column grid)
- Desktop: > 1024px (3-column grid + sidebar cart)