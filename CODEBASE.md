# Pantheon Points - Codebase Structure & Guidelines

> This document serves as the single source of truth for code structure, conventions, and guidelines. 
> **All changes must follow the patterns documented here.**

---

## 📁 Project Structure

```
tevinjones-react/
├── public/                    # Static assets (served as-is)
│   └── vite.svg
├── src/
│   ├── assets/               # Imported assets (processed by Vite)
│   │   ├── img/             # Image assets
│   │   │   ├── about_hero.png
│   │   │   ├── about_us.png
│   │   │   ├── compare.png
│   │   │   ├── group.png
│   │   │   ├── hero.png
│   │   │   ├── how_to_works.png
│   │   │   ├── image_1.png
│   │   │   ├── Pantheon_Official_Logo 1.png
│   │   │   ├── pricing_banner.png
│   │   │   ├── rear-view-man-kayak-sea.png
│   │   │   ├── Santorini_image.png
│   │   │   └── sky.png
│   │   ├── airplain.svg
│   │   ├── compas.svg
│   │   ├── location_map.svg
│   │   └── react.svg
│   ├── components/           # Reusable React components
│   │   ├── about/           # About page components
│   │   │   ├── AboutCTASection.jsx
│   │   │   ├── AboutHeroSection.jsx
│   │   │   ├── AboutHowItWorks.jsx
│   │   │   └── OurStory.jsx
│   │   ├── home/            # Home page components
│   │   │   ├── AboutSection.jsx
│   │   │   ├── CompareSection.jsx
│   │   │   ├── CTASection.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── HowItWorksSection.jsx
│   │   │   └── MemberOfferSection.jsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pricing/         # Pricing page components
│   │   │   ├── PricingCompareTable.jsx
│   │   │   ├── PricingHelpSection.jsx
│   │   │   ├── PricingHeroSection.jsx
│   │   │   ├── PricingPlans.jsx
│   │   │   └── TestimonialsSection.jsx
│   │   └── ui/              # shadcn/ui components
│   │       ├── avatar.tsx
│   │       ├── button.tsx
│   │       ├── carousel.tsx
│   │       ├── input.tsx
│   │       ├── select.tsx
│   │       ├── switch.tsx
│   │       └── shadcn-io/marquee/
│   ├── hooks/               # Custom React hooks
│   │   └── useLenis.js
│   ├── layouts/             # Layout wrapper components
│   │   └── RootLayout.jsx
│   ├── lib/                 # Utility functions
│   │   └── utils.ts         # cn() helper for Tailwind classes
│   ├── pages/               # Page components (route destinations)
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Pricing.jsx
│   ├── router/              # React Router configuration
│   │   └── index.jsx        # Route definitions
│   ├── App.jsx              # Root application component
│   ├── index.css            # Global styles & Tailwind config
│   └── main.jsx             # Application entry point
├── components.json          # shadcn/ui configuration
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── jsconfig.json            # JavaScript path aliases
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.js           # Vite build configuration
└── CODEBASE.md             # This file - code guidelines
```

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI Framework |
| React Router | 7.x | Client-side routing |
| Vite | 7.2.x | Build tool & dev server |
| Tailwind CSS | 4.1.x | Utility-first CSS |
| shadcn/ui | latest | UI component library |
| Lucide React | 0.556.x | Icon library |
| Embla Carousel | latest | Carousel/slider functionality |
| Lenis | latest | Smooth scroll library |
| ESLint | 9.39.x | Code linting |

---

## 📂 Directory Conventions

### `/src/components/`
- **Location for all React components**
- Use PascalCase for component files: `Button.jsx`, `SearchForm.jsx`
- Group related components in folders: `components/forms/`, `components/layout/`

### `/src/components/ui/`
- **Reserved for shadcn/ui components only**
- Added via: `npx shadcn@latest add <component>`
- Do NOT manually edit these files

### `/src/hooks/`
- **Custom React hooks**
- Use camelCase with `use` prefix: `useSearch.js`, `useFlightData.js`

### `/src/lib/`
- **Utility functions and helpers**
- Keep functions pure and reusable
- Already contains `utils.ts` with `cn()` helper

### `/src/assets/`
- **Imported static assets**
- Images, SVGs, fonts that need processing
- Import using: `import logo from '@/assets/logo.svg'`

### `/public/`
- **Static files served as-is**
- Access via absolute path: `/vite.svg`

### `/src/pages/`
- **Page components (route destinations)**
- One file per page: `Home.jsx`, `About.jsx`, `FlightSearch.jsx`
- Pages are full-page components rendered by routes

### `/src/router/`
- **React Router configuration**
- Contains route definitions in `index.jsx`
- Add new routes here, not scattered across components

### `/src/layouts/`
- **Layout wrapper components**
- Shared layouts like `RootLayout.jsx`, `DashboardLayout.jsx`
- Contain common elements (header, footer, sidebar)

---

## 🛣️ Routing

### Router Configuration
Routes are defined in `src/router/index.jsx`:

```jsx
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Pricing from '@/pages/Pricing'
import NotFound from '@/pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'pricing', element: <Pricing /> },
    ],
    errorElement: <NotFound />,
  },
])
```

### Current Pages & Components

| Page | Route | Components |
|------|-------|------------|
| Home | `/` | HeroSection, AboutSection, HowItWorksSection, CompareSection, MemberOfferSection, CTASection |
| About | `/about` | AboutHeroSection, OurStory, AboutHowItWorks, AboutCTASection |
| Pricing | `/pricing` | PricingHeroSection, PricingPlans, PricingHelpSection, PricingCompareTable, TestimonialsSection |
| NotFound | `*` | 404 error page |

### Adding a New Page
1. Create page component in `src/pages/PageName.jsx`
2. Add route in `src/router/index.jsx`
3. Use `<Link>` for navigation, not `<a>` tags

```jsx
import { Link } from 'react-router-dom'

// Navigation
<Link to="/about">About</Link>

// Programmatic navigation
import { useNavigate } from 'react-router-dom'
const navigate = useNavigate()
navigate('/dashboard')
```

### Route Parameters
```jsx
// Route definition
{ path: 'flights/:id', element: <FlightDetails /> }

// In component
import { useParams } from 'react-router-dom'
const { id } = useParams()
```

---

## 🎨 Styling Guidelines

### Tailwind CSS v4
- Use utility classes directly in JSX
- Use CSS variables for theming (defined in `index.css`)

### Color System
Brand colors are defined as CSS variables and available as Tailwind utilities:

```css
/* Brand Colors */
--teal          → bg-teal, text-teal
--teal-dark     → bg-teal-dark, text-teal-dark
--teal-light    → bg-teal-light, text-teal-light
--gold          → bg-gold, text-gold
--gold-light    → bg-gold-light, text-gold-light
--navy          → bg-navy, text-navy

/* Semantic Colors (use these primarily) */
--primary       → bg-primary, text-primary           (teal-dark)
--secondary     → bg-secondary, text-secondary       (light teal tint)
--accent        → bg-accent, text-accent             (gold)
--muted         → bg-muted, text-muted
--destructive   → bg-destructive, text-destructive

/* Surface Colors */
--background    → bg-background
--foreground    → text-foreground
--card          → bg-card
--border        → border-border
```

### Class Merging
Always use the `cn()` utility for conditional classes:

```jsx
import { cn } from '@/lib/utils'

<button className={cn(
  "px-4 py-2 rounded-lg",
  isActive && "bg-primary",
  disabled && "opacity-50"
)}>
```

---

## 📝 Component Conventions

### File Naming
| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `FlightCard.jsx` |
| Hooks | camelCase with `use` | `useFlightSearch.js` |
| Utilities | camelCase | `formatDate.js` |
| Constants | UPPER_SNAKE_CASE | `API_ENDPOINTS.js` |

### Component Structure
```jsx
// 1. Imports (React, hooks, components, utils, assets)
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

// 2. Component definition (function declaration)
function ComponentName({ prop1, prop2 }) {
  // 3. Hooks at the top
  const [state, setState] = useState(null)
  
  // 4. Event handlers
  const handleClick = () => {
    // ...
  }
  
  // 5. Render
  return (
    <div className="...">
      {/* JSX content */}
    </div>
  )
}

// 6. Default export at bottom
export default ComponentName
```

### Props Destructuring
- Destructure props in function parameters
- Use default values when appropriate

```jsx
function Card({ title, children, className = '' }) {
  return (
    <div className={cn("bg-card rounded-lg p-4", className)}>
      <h2>{title}</h2>
      {children}
    </div>
  )
}
```

---

## 🔗 Import Aliases

Path aliases are configured for cleaner imports:

```javascript
// Use alias imports
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useSearch } from '@/hooks/useSearch'

// Avoid relative paths for deep imports
// ❌ import { Button } from '../../../components/ui/button'
// ✅ import { Button } from '@/components/ui/button'
```

---

## 🧩 Adding shadcn/ui Components

```bash
# Add a single component
npx shadcn@latest add button

# Add multiple components
npx shadcn@latest add button card input

# View available components
npx shadcn@latest add
```

Components are installed to `src/components/ui/`

---

## 📜 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## ✅ Code Quality Rules

### ESLint Configuration
- No unused variables (except capitalized constants)
- React Hooks rules enforced
- React Refresh compatibility

### Best Practices
1. **Keep components small** - Extract when > 100 lines
2. **Use semantic HTML** - Proper heading hierarchy, landmarks
3. **Accessibility first** - ARIA labels, keyboard navigation
4. **Mobile-first styling** - Start with mobile, add responsive classes
5. **Consistent spacing** - Use Tailwind spacing scale (4, 8, 12, 16, etc.)

---

## 🎯 Design System Reference

Based on the Pantheon Points travel rewards design:

### Typography
- **Headings**: Bold, navy/primary color
- **Body**: Regular weight, muted-foreground
- **Emphasis**: Use gold accent color sparingly

### Buttons
```jsx
// Primary (teal-dark background)
<button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg">

// Secondary (light background)
<button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg">

// Accent (gold, for CTAs)
<button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg">
```

### Cards
```jsx
<div className="bg-card text-card-foreground rounded-xl p-6 shadow-lg border border-border">
  {/* Card content */}
</div>
```

### Layout Patterns
- **Container**: `max-w-7xl mx-auto px-4`
- **Section spacing**: `py-16` or `py-24`
- **Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`

---

## 🔄 Git Conventions

### Commit Messages
```
feat: Add flight search component
fix: Resolve date picker timezone issue
style: Update button hover states
refactor: Extract search form logic
docs: Update CODEBASE.md
```

### Branch Naming
```
feature/flight-search
fix/date-picker-bug
refactor/component-structure
```

---

## 📋 Checklist for New Features

Before adding a new feature:

- [ ] Component follows naming conventions
- [ ] Uses path aliases for imports (`@/`)
- [ ] Uses `cn()` for conditional classes
- [ ] Uses semantic color variables (not raw colors)
- [ ] Mobile-responsive design
- [ ] Accessible (keyboard nav, ARIA labels)
- [ ] No ESLint errors
- [ ] Matches existing code style

---

*Last updated: December 8, 2024*

