# E-Ticketing Frontend — PantheonPoints

Lightweight React + Vite frontend for an e-ticketing application (PantheonPoints). This repo contains the UI for searching flights, viewing details, selecting flights, and simple booking flows. Built with modern React, Tailwind CSS and shadcn/ui components.

**Status:** Frontend scaffold with routes, components, and UI pages (Home, About, Pricing, Flight search/results, Selected flight details).

**Quick tech summary**

- **Framework:** React 19
- **Bundler:** Vite
- **Styling:** Tailwind CSS
- **Routing:** react-router-dom
- **UI primitives:** shadcn/ui, Lucide icons
- **Forms & validation:** react-hook-form, zod

**Key features**

- Search flights and view search results
- Flight details and detailed itinerary
- Select and compare flight options
- Responsive design and accessible components
- Carousel, smooth scrolling, and animated UI bits

**Getting started**

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run preview
```

4. Linting:

```bash
npm run lint
```

Note: this project uses path aliases (configured in `jsconfig.json`), import with `@/` from `src/`.

Package scripts (from package.json): `dev`, `build`, `preview`, `lint`.

Dependencies of interest:

- `react`, `react-dom` — UI
- `react-router-dom` — routing
- `tailwindcss`, `@tailwindcss/vite` — styling
- `react-hook-form`, `zod`, `@hookform/resolvers` — form handling & validation
- `embla-carousel-react`, `lenis`, `react-fast-marquee` — UI interactions

Dev dependencies include Vite, ESLint and related tooling.

Project structure (top-level important folders)

- `src/pages/` — route-level pages (Home, About, Pricing, etc.)
- `src/components/` — UI components grouped by feature
- `src/layouts/` — layout wrappers (RootLayout)
- `src/router/` — route configuration
- `src/lib/` — utilities (e.g. `cn()` helper)

Where to look first

- App entry: `src/main.jsx` and `src/App.jsx`
- Routes: `src/router/index.jsx`
- Search & results: `src/components/FlightSearchResultComponents/` and `src/pages/FlightSearchResultPage.jsx`

Development notes

- Path aliases: configured in `jsconfig.json` (`@/` -> `src/`)
- No backend/env examples included — add `.env` and update Vite config if connecting APIs
- Consider adding a `LICENSE` file and CI for lint/build checks

Contributing

- Fork, create a feature branch, open a PR. Keep changes small and focused. Run `npm run lint` before opening PRs.

License

- No license file included in the repo. Add `LICENSE` if you want to open-source this project.

Contact

- For questions about this codebase, open an issue or contact the maintainer.

---

If you'd like, I can also:

- Add a short screenshot or demo GIF to the README
- Add environment variable examples and a `.env.example`
- Add a basic CONTRIBUTING.md or LICENSE file

Updated README to reflect this repo as an e-ticketing frontend.
