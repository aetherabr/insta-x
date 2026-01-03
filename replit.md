# InstaTracker Pro

## Overview
InstaTracker Pro is a fully responsive React-based dashboard application for tracking and analyzing Instagram content extraction metrics. Built with React 19, TypeScript, Vite, and Tailwind CSS with comprehensive dark/light mode support and glass-morphism design effects.

## Project Structure
```
├── components/       # Reusable UI components
│   ├── Header.tsx    # App header with hamburger menu for mobile
│   ├── Sidebar.tsx   # Navigation sidebar with mobile slide-in
│   └── StatCard.tsx  # Metric display cards
├── contexts/         # React contexts
│   └── ThemeContext.tsx  # Dark/light theme provider
├── views/           # Page views
│   ├── Content.tsx       # Reports page
│   ├── Dashboard.tsx     # Main dashboard
│   ├── Profiles.tsx      # Profile management
│   ├── ProfileDetail.tsx # Profile detail view with extraction logs
│   └── Settings.tsx      # API & Storage settings
├── App.tsx          # Main application component
├── index.tsx        # Entry point
├── index.html       # HTML template
├── types.ts         # TypeScript type definitions
├── constants.ts     # Application constants
└── vite.config.ts   # Vite configuration
```

## Tech Stack
- React 19
- TypeScript
- Vite
- Tailwind CSS (via CDN)
- Recharts (for data visualization)
- Lucide React (for icons)

## Design System
- **Primary Accent**: Brand Yellow (#facc15)
- **Glass-morphism**: `backdrop-blur-md` with semi-transparent backgrounds
- **Dark Mode**: `bg-dark-800/50`, `border-dark-700`
- **Light Mode**: `bg-white/80`, `border-gray-200`

## Responsive Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md/lg)
- **Desktop**: > 1024px (lg+)

### Responsive Features
- Mobile hamburger menu with slide-in sidebar
- Responsive grids (grid-cols-2 sm:grid-cols-3 lg:grid-cols-5)
- Responsive padding (p-4 sm:p-6 lg:p-8)
- Horizontal scroll on tables for mobile
- Responsive typography and spacing

## Development
The application runs on port 5000 with Vite dev server.

## Deployment
Configured as a static site deployment. Build output goes to `dist/` directory.

## Recent Changes (02/01/2026)
### Profile Detail Page Redesign
- Updated layout with new stats cards: Stories Items, Posts Items, Success Rate, Mon. Days
- New Extraction Log table with columns: Date (with hoje/ontem labels), Time (24h format), Type (Story/Post tags), Items (2-digit), Storage link, Status (Success/Fallback/Failed)
- Profile card redesign with:
  - Cover header with "Desde: DD/MM/YYYY" date badge
  - Avatar with status badge (Ativo/Pausado/Erro)
  - Name with verified badge, @username link to Instagram
  - Bio and External Link sections
  - Accordion sections: "Mais detalhes do perfil" and "Extraction Config"
  - Instagram/Facebook IDs with copy buttons
- Top header with: Last synced info, Extract Now, Pausar, and Editar buttons
