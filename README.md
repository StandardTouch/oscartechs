# OscarTechs Ireland - Official Homepage

Modern, high-performance web experience for **OscarTechs Ireland** — Engineering & IT Solutions (Electrical, Mechanical, Instrumentation, Automation & Odoo ERP Integration).

## Tech Stack

- **Framework**: [Astro 5+](https://astro.build/) (Static Site Generation / High Performance)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **3D WebGL**: [Three.js](https://threejs.org/) (Interactive particle cyber-field & procedural engineering canvas)
- **Animation**: [GSAP 3](https://greensock.com/gsap/) & ScrollTrigger
- **Interactive Map**: [Leaflet](https://leafletjs.com/) (Waterford Headquarters & European Operations)
- **Icons**: [Lucide Icons](https://lucide.dev/)

## Features

- **Interactive 3D Engineering Hero**: Three.js particle cyber-field responding to pointer and scroll physics.
- **Dual Perspective Glassmorphism Cards**: Refraction, spectral dispersion, frost and edge specular glow.
- **Auto-Scrolling Architecture Tour**: Smooth continuous 3D card reel showcasing key technical capabilities.
- **Dual Opposite Auto-Scroll Lanes**: 10 Industry Sectors & 12 ERP Solution Modules scrolling horizontally in opposite directions with hover-pause.
- **Sticky Sticky-Card Engineering Pillars**: Sticky stacked cards with progress indicator.
- **Interactive Waterford Location Section**: Interactive dark-themed map, headquarters facility telemetry, and quick route finder.
- **Zero Horizontal Overflow & Fully Responsive**: Tested across desktop, tablet, and mobile viewports.

## Project Structure

```
oscartechs/
├── public/                 # Static assets, logos, and textures
├── src/
│   ├── components/         # Modular Astro & HTML/CSS/JS components
│   │   ├── ArchitectureTour.astro
│   │   ├── DualScrollShowcase.astro
│   │   ├── EngineeringPillars.astro
│   │   ├── Footer.astro
│   │   ├── HeroThree.astro
│   │   ├── LocationMap.astro
│   │   ├── Navbar.astro
│   │   ├── ...
│   ├── layouts/            # BaseLayout with SEO meta tags & fonts
│   └── pages/              # Astro pages (index.astro)
├── astro.config.mjs        # Astro configuration with Tailwind v4
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Numair25/oscartechs.git

# Navigate to project directory
cd oscartechs

# Install dependencies
npm install

# Start local dev server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## License

Proprietary — All rights reserved © OscarTechs Ireland.
