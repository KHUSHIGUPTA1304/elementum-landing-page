# Elementum — Responsive React Landing Page

A high-fidelity, pixel-perfect, and fully responsive React landing page built from a Figma design. It includes clean, modular components, soft theme-aligned animations, and full responsiveness across mobile, tablet, and desktop viewports.

**Live Deployment Link**: 🔗 **[https://figma-web-eight.vercel.app](https://figma-web-eight.vercel.app)**

---

## 🎨 Tech Stack & Tools

* **Core**: React 19 (Functional Components)
* **Build System**: Vite 8 (Ultra-fast Hot Module Replacement)
* **Styling**: Tailwind CSS v4 (Custom design tokens and variables)
* **Icons**: Lucide React
* **Hosting**: Vercel (Production CI/CD deployment)
* **Code Quality**: ESLint (Clean lint check, 0 warnings/errors)

---

## 🌟 Key Features

1. **Pixel-Perfect Fidelity**: Matches the design grids, spacings, typography, colors, and graphics from the Figma design.
2. **Modular Components**: Clean and structured React folder architecture (`Navbar`, `Hero`, `AboutProcess`, `Offers`, `Testimonials`, `FAQ`, `Newsletter`, `Footer`).
3. **Interactive FAQ Accordion**: Smooth expand/collapse state-driven accordion section.
4. **Theme-Aligned Animations**:
   * **Scroll-Triggered Entrances**: A lightweight, custom React Hook (`useIntersection.js`) detects when components enter the viewport and triggers smooth slide-in/fade-in animations.
   * **Self-Drawing Underlines**: Wavy hand-drawn orange underlines dynamically draw themselves on mount.
   * **Fluid Avatar Clouds**: Customer and team avatar nodes bob organically using randomized floating keyframes.
   * **Spinning Stamp Badge**: A rotating multi-colored stamp sticker that mirrors the Figma sticker graphic.
5. **Mobile Responsiveness**: Designed using flexible CSS grids and flexbox. Absolute floating elements fold into clean flex lines and menus transition into a mobile slide-down drawer.

---

## 📁 Project Directory Structure

```text
src/
├── hooks/
│   └── useIntersection.js # Custom Intersection Observer hook
├── components/
│   ├── Navbar.jsx         # Header & responsive mobile menu
│   ├── Hero.jsx           # Animated title & curved avatar wave
│   ├── AboutProcess.jsx   # Case studies & scroll slide-in grid blocks
│   ├── Offers.jsx         # Services index & rotating sticker stamp
│   ├── Testimonials.jsx   # Quote bubble & floating avatar cloud
│   ├── FAQ.jsx            # State-driven interactive FAQ accordion
│   ├── Newsletter.jsx     # Subscription signup form with feedback
│   └── Footer.jsx         # 4-column footer matching Figma duplicates
├── App.jsx                # Layout orchestrator
├── index.css              # Custom Tailwind theme definitions & animations
└── main.jsx               # React entry point
```

---

## ⚙️ Local Development Setup

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd figma-web
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser to view the local copy.

### 4. Build for production
```bash
npm run build
```
This compiles and bundles optimized static assets into the `/dist` directory.

### 5. Run ESLint checks
```bash
npm run lint
```

---

## 🚀 Deployment

The project is configured for Vercel. To deploy changes:
1. Log in to Vercel CLI: `npx vercel login`
2. Deploy to production: `npx vercel --prod --yes`
