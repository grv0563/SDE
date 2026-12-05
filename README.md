# Self Driving Economy

**Self Driving Economy** (`SelfDrivingEconomy.com`) is an independent editorial publication, interactive conceptual lexicon, and interdisciplinary research atlas documenting the transition toward autonomous and human–agent hybrid economies, organizations, and societies.

---

## Core Features & Interactive Visualizations

### 1. 100-Concept 3D Concentric Concept Atlas (`/`)
- **Three Concentric Orbital Shells:** Projects 100 mainstream AI, Agentic AI, AGI, ASI, and socio-economic shift concepts across three 3D radial layers with distinct typography and depth attenuation:
  - **Layer 1 — Inner Core (`r = 0.35`, 28 concepts):** Physical, hardware, compute, and algorithmic primitives (e.g., *Energy & Grid Bottlenecks*, *Inference Economics*, *Landauer & Thermodynamic Limits*, *Post-Transformer Architectures*).
  - **Layer 2 — Middle Shell (`r = 0.65`, 35 concepts):** Agentic mechanics, enterprise economics, and legal scaffolding (e.g., *A2A Coordination*, *Agentic Marketplaces*, *SaaS Compression*, *Outcome-Based Pricing*).
  - **Layer 3 — Outer Horizon (`r = 1.00`, 37 concepts):** Macro-economy, society, governance, and philosophical shifts (e.g., *Self Driving Economy*, *Hybrid Society*, *AGI*, *Axiology*, *Post-Labor Meaning*).
- **Interactive Controls:** Drag-to-rotate 60fps 3D projection, 5 category filters (*Autonomous Systems*, *Agentic Economy*, *Human–Agent Hybrid*, *Mind & Philosophy*, *Governance & Frontier*), concentric layer toggles, `Pause` / `Reset` controls, and a searchable `Index (100)` drawer filterable by category, layer, and shift tier (*Technological*, *Business*, *Societal*).
- **Contextual Brief Panel:** Clicking any concept opens a structured editorial brief with taxonomy sub-items, connected sphere neighbors, internal monograph links, and direct Google research links.

### 2. D3.js Longitudinal Discourse Timeline (`/`)
- Interactive **D3.js** multi-series timeline tracking the historical emergence and mainstream search/discourse trajectory of core terms (*AGI*, *Agentic Web*, *AI Agents*, *Self Driving Economy*, etc.), synchronized with the 3D Concept Atlas so clicking any term focuses it on the sphere.

### 3. Theory: Scholarship Traditions & Thought of Intelligence (`/theory`)
- **22-Node Bidirectional Relational Graph (`src/data/theoryGraph.ts`):** Connects **10 disciplinary traditions** (6 root traditions + 4 nested frameworks under *Neuroscience*: *Free Energy Principle*, *Predictive Processing*, *Active Inference*, and *Social Active Inference*) with **12 psychological phenomena** (*Agency*, *Perception*, *Cognition*, *Intelligence*, *Learning*, *Memory*, *Affect*, *Phenomenology*, *Sentience*, *Axiology*, *Governance*, *Compliance*) across 60 symmetric relational edges and 4 parent–child hierarchy links.
- **Dual-Shell 3D Theory Sphere:** Renders traditions on the outer shell (`r = 1.00`) and phenomena on the inner core (`r = 0.62`) with curved 3D-projected Bezier relational links and dashed Neuroscience parent–child tethers.
- **10×12 Relational Matrix & Inspector Drawer:** Clicking any node or historical sub-theory isolates its exact linked phenomena and Bezier arcs across both the sphere and matrix.
- **Chronological Lineage Explorer (`1781–2024`):** Interactive vertical timeline of **31 historical sub-theories** and primary theoreticians (from Immanuel Kant to modern Active Inference and Elinor Ostrom), with era filters (*Classical & Cybernetic*, *Cognitive & Institutional*, *Active Inference & Frontier*) and live search.

### 4. Editorial Pillar Essays & Reading Navigation
- **Floating Table of Contents (`TableOfContents.tsx`):** Automatically parses `h2` and `h3` headings inside long-form essays, generates anchor IDs, tracks scroll-spy position and reading progress, and provides smooth-scroll navigation in a sticky desktop sidebar and collapsible mobile bar.
- **Breadcrumbs & Sequential Sibling Stepper:** Nested essays under `/disruption-convergence/*` and `/future-progress/*` display canonical breadcrumb trails and sequential section steppers with cross-links into `/theory` and the 100-Concept Atlas.

---

## Information Architecture (7-Pillar Sitemap)

| Pillar | Route / Destination | Description |
| :--- | :--- | :--- |
| **1. Home** | `/` | 100-Concept 3D Atlas, D3.js Discourse Timeline, and Core Thesis |
| **2. The Thesis (SDE)** | `/thesis` | Foundational manifesto, 5-Tier Agent Taxonomy explorer, and Autonomous vs. Hybrid comparison |
| **3. Disruption & Convergence** | `/disruption-convergence` | 6 AI Disruption Patterns, 3 Grand Convergence Axes, and physical ceilings overview |
| ↳ *Limits of Information Processing* | `/disruption-convergence/limits-of-information-processing` | Shannon channel capacity, Landauer thermodynamic bounds, reversible computing |
| ↳ *Limits of Computation* | `/disruption-convergence/limits-of-computation` | Computability, complexity classes, Bekenstein/Margolus–Levitin bounds, post-Transformer scaling |
| **4. Theory** | `/theory` | 22-node 3D Theory Sphere, 10×12 Relational Matrix, and 31-entry Chronological Lineage Explorer |
| **5. Future & Progress** | `/future-progress` | Civilizational velocity, stagnation risk, and growth vs. progress framing |
| ↳ *Progress Ultimatum* | `/future-progress/progress-ultimatum` | Civilizational stagnation vs. exponential technological acceleration |
| ↳ *Growth vs Progress* | `/future-progress/growth-vs-progress` | Separating quantitative economic expansion from qualitative advancement |
| &nbsp;&nbsp;↳ *Necessary or Optional* | `/future-progress/growth-vs-progress/necessary-or-optional` | Thermodynamic, demographic, and institutional necessity of expansion |
| &nbsp;&nbsp;↳ *Alternatives to Progress* | `/future-progress/growth-vs-progress/alternatives` | Steady-state economics, post-growth paradigms, and dynamic equilibrium models |
| &nbsp;&nbsp;↳ *End or Means* | `/future-progress/growth-vs-progress/end-or-means` | Teleological vs. instrumental axiology (*Intrinsic or Extrinsic?*) |
| **6. Agent Reliability Index** | `https://agentreliabilityindex.com` | External empirical agent benchmark link (plus internal `/reliability-index` brief) |
| **7. About** | `/about` | Publication mission, research methodology, colophon, and correspondence (`/contact`) |

> Legacy paths (`/sde-what`, `/disruption-patterns`, `/grand-convergence`) automatically redirect to their canonical 7-pillar routes.

---

## Design System

The interface follows a minimalist, museum-grade editorial palette:

- **Canvas & Surfaces:** Warm parchment canvas (`#fcfcfa`), crisp paper cards (`#ffffff`), subtle surface tint (`#f4f4ef`), floating panels (`#faf9f6`).
- **Hairlines:** `#e4e4df` / `#e5e5e0` structural dividers with `#cfcfc8` emphasis borders.
- **Typography:** `Playfair Display` (editorial serif display & headings), `Plus Jakarta Sans` (UI & reading copy), and `JetBrains Mono` (`tabular-nums` for dates, indices, radii, and metrics).
- **Accent:** Lapis Blue (`#1e3a8a`) for active states, relational Bezier highlights, and primary links.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Routing:** React Router v7 (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Data Visualization:** D3.js (`d3`) + custom 3D spherical projection engine
- **Icons:** Lucide React (`lucide-react`)
- **Linting:** Oxlint (`oxlint`)

---

## Project Structure

```text
src/
├── App.tsx                                # Top-level React Router setup & title sync
├── main.tsx                               # BrowserRouter entry point
├── index.css                              # Tailwind v4 theme tokens & base editorial styles
├── routes/
│   └── manifest.ts                        # Canonical 7-pillar sitemap, breadcrumbs & steppers
├── types/
│   └── discourse.ts                       # TypeScript interfaces for concepts, layers & monographs
├── data/
│   ├── keywords.ts                        # 100-concept dataset with layers (1–3), clusters & shifts
│   ├── discourseTimeline.ts               # Longitudinal discourse series for D3.js chart
│   ├── theoryGraph.ts                     # 22-node bidirectional graph, hierarchy & 31 sub-theories
│   ├── editorialContent.ts                # Core thesis, 5-tier taxonomy, patterns & axes
│   └── pillarContent.ts                   # Abstracts, thesis questions & cross-links for essays
└── components/
    ├── Header.tsx                         # 7-pillar top bar, multi-level flyouts & mobile accordion
    ├── Footer.tsx                         # 4-column footer synced with the 7-pillar sitemap
    ├── Breadcrumbs.tsx                    # Manifest-driven breadcrumb trail
    ├── SiblingStepper.tsx                 # Section index & sequential Prev/Next navigation
    ├── TableOfContents.tsx                # Floating h2/h3 TOC with scroll-spy & progress bar
    ├── KeywordSphere.tsx                  # 100-concept 3-shell 3D circular keyword cloud
    ├── ConceptBriefPanel.tsx              # Side brief panel for selected Atlas concepts
    ├── DiscourseTimeline.tsx              # Interactive D3.js longitudinal term evolution chart
    ├── TheorySphere.tsx                   # 22-node dual-shell 3D sphere with Bezier edges
    ├── ChronologicalLineageExplorer.tsx   # 1781–2024 searchable sub-theory timeline
    └── pages/
        ├── HomePage.tsx
        ├── SdeWhatPage.tsx                # /thesis — The Thesis (SDE)
        ├── DisruptionConvergencePage.tsx  # /disruption-convergence overview
        ├── PillarEssayPage.tsx            # Reusable essay template for nested pillar routes
        ├── TheoryPage.tsx                 # /theory — Sphere, 10×12 Matrix & Lineage Explorer
        ├── ReliabilityIndexPage.tsx       # /reliability-index overview
        ├── AboutPage.tsx                  # /about — Mission & methodology
        └── ContactPage.tsx                # /contact — Institutional correspondence
```

---

## Getting Started

### Prerequisites
- Node.js 20+ and npm (or Bun)

### Installation & Development
```bash
npm install
npm run dev
```

### Build & Lint
```bash
npm run build   # Production build via Vite
npm run lint    # Static analysis via Oxlint
npm run preview # Preview the production bundle locally
```

---

## Companion Links & Registration

- **Empirical Agent Benchmarks:** [agentreliabilityindex.com](https://agentreliabilityindex.com)
- **Author & Correspondence:** [gauravshakya.com](https://gauravshakya.com)
- **Copyright:** &copy; 2026 Self Driving Economy. All rights reserved. Registered 2026.
