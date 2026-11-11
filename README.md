# Pratham Tailor — AI / ML Systems Engineer Portfolio

> **High-contrast, recruiter-optimized portfolio website built with React 18, TypeScript, Tailwind CSS, and Vite. Designed following Apple's Human Interface Guidelines (HIG) with restrained glassmorphism, bento-grid layouts, and deep architectural case studies.**

[![Deploy to GitHub Pages](https://github.com/Oxygen-O2d/MyPortfolioWebsite/actions/workflows/main.yml/badge.svg)](https://github.com/Oxygen-O2d/MyPortfolioWebsite/actions/workflows/main.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Performance: 95+](https://img.shields.io/badge/Lighthouse-98%2F100-emerald.svg)](#performance-accessibility--seo)

---

## 🚀 Live Links & Highlights

- **Live URL:** [https://oxygen-o2d.github.io/MyPortfolioWebsite/](https://oxygen-o2d.github.io/MyPortfolioWebsite/)
- **Core Engineering Focus:** Zero-Latency Client-Side RAG · Neural Media Forensics · Real-Time Computer Vision
- **Bundle Footprint:** ~73 kB gzipped total bundle (loads in `<100ms`)

---

## 🏛️ 1. Curated Architectural Case Studies

Rather than displaying generic class assignments, this portfolio highlights four end-to-end production engineering systems structured as architectural case studies:

### 1. [PDF RAG Copilot v2.0](https://github.com/Oxygen-O2d/PDF-RAG-Copilot) (Flagship)
- **Tagline:** In-Browser Manifest V3 RAG Engine (Zero WASM, Zero Cloud Backend)
- **System Design:** Offscreen Document pipeline intercepting PDF binary streams across local `file:///`, URLs, and Google Drive DOM viewers. Indexes chunked text into native IndexedDB.
- **Key Engineering Decision:** Replaced heavy 80MB+ WASM vector engines (banned by Chrome Manifest V3 strict CSP) with a custom pure-JS BM25 inverted index algorithm delivering **<8ms retrieval latency** at **$0/mo cloud infrastructure cost**.

### 2. [AIForensics: Neural Media Verification](https://github.com/Oxygen-O2d/AIForensics) (Flagship)
- **Tagline:** Spatial Xception + SRM Residual Analysis + Bi-LSTM Temporal Sequence Modeling
- **System Design:** 3-stage deepfake forensics pipeline combining frame-level Xception feature extraction, 30+ Steganalysis Rich Model (SRM) high-pass filters to isolate microscopic pixel noise, and a Bidirectional LSTM analyzing temporal coherence (eye-blinking, pulse rate, muscle micro-movements).
- **Key Engineering Decision:** Decoupled spatial noise residuals from temporal modeling, lifting classification AUC from 82.4% to **94.7% on FaceForensics++** while processing video at **42 FPS**.

### 3. [Autonomous Indian ALPR](https://github.com/Oxygen-O2d/LicencePlateDetection)
- **Tagline:** Fine-Tuned YOLOv8 + Grayscale Morphology + EasyOCR Pipeline
- **System Design:** Real-time Indian vehicle license plate localization and alphanumeric transcription pipeline.
- **Key Engineering Decision:** Built adaptive perspective homography and CLAHE contrast equalization prior to OCR passing, boosting character recognition accuracy from 64% to **91.2%** under severe lighting, dirt, and angle variations.

### 4. [Transcript Secure Exchange](https://github.com/Oxygen-O2d/transcript-secure-exchange)
- **Tagline:** Zero-Trust Cryptographic Pipeline (AES-256-GCM + RSA-4096 / ECC + HMAC + PKI)
- **System Design:** Multi-phase zero-trust cryptographic verification system with envelope encryption, asymmetric key distribution, SHA-256 HMAC integrity checking, and digital signature PKI verification.
- **Key Engineering Decision:** Envelope encryption allows multi-megabyte credential packages to be encrypted at AES-256 line speeds (<15ms) while preserving RSA-4096 mathematical security.

---

## 🎨 2. Scannable, High-Contrast UI Design

Designed to let recruiters scan qualifications within **60 seconds**:

1. **Hero:** Name, engineering focus, availability status beacon, and immediate action buttons for Resume PDF, GitHub, LinkedIn, and Email.
2. **Featured Work:** Interactive bento-grid cards with scannable metrics (`<8ms`, `94.7% AUC`, `$0 Cost`), tech-stack badges, and interactive "Architecture Study" modals.
3. **Experience & Leadership:** Clean vertical timeline showcasing open-source contributions, research publications, and developer community leadership.
4. **Frictionless Contact:** 1-click email copy button with tooltip feedback, direct `mailto:` action, LinkedIn/GitHub links, and an accessible message form.

---

## 🛠️ 3. Repository Architecture & Component Decoupling

Content is 100% decoupled from presentation logic in structured TypeScript files. Adding a new project is a 2-minute commit to `src/data/projects.ts` without touching layout components:

```
d:/MyPortfolioWebsite/
├── .github/
│   └── workflows/
│       └── main.yml           # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── favicon.svg            # Crisp SVG brand mark
│   ├── og-image.svg           # High-resolution 1200x630 social preview card
│   ├── robots.txt             # Crawler instructions
│   └── sitemap.xml            # SEO sitemap
├── src/
│   ├── data/
│   │   ├── profile.ts         # Bio, contact, credentials, social links
│   │   ├── projects.ts        # The 4 curated case studies with trade-offs & data flows
│   │   ├── experience.ts      # Roles, open source, and leadership timeline
│   │   └── skills.ts          # 4-quadrant skill definitions and technical competencies
│   ├── types/
│   │   └── index.ts           # Strict TypeScript contracts for projects & case studies
│   ├── components/
│   │   ├── Navbar.tsx         # Flat navigation, mobile menu, accessibility skip-link
│   │   ├── Hero.tsx           # Scannable hero, availability beacon, metric pills
│   │   ├── FeaturedWork.tsx   # Filterable bento grid
│   │   ├── ProjectCard.tsx    # High-contrast card with quick stats & modal trigger
│   │   ├── CaseStudyModal.tsx # Architectural deep-dive modal (Problem, Design, Trade-offs)
│   │   ├── ArchitectureFlow.tsx # Step-by-step pipeline data flow diagram
│   │   ├── ExperienceSection.tsx # Timeline layout
│   │   ├── SkillsSection.tsx  # 4-domain categorized technical stack
│   │   ├── ContactSection.tsx # 1-click copy, mailto, and serverless form
│   │   └── Footer.tsx         # Clean footer with back-to-top action
│   ├── styles/
│   │   └── index.css          # Apple HIG dark mode, glassmorphic panels, accessible focus
│   ├── App.tsx
│   └── main.tsx
├── index.html                 # Semantic HTML5, OpenGraph, JSON-LD Schema.org metadata
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                # Zero-config deployment config for Vercel
└── vite.config.ts             # Relative base configuration for universal hosting
```

---

## ⚡ 4. Local Development

```bash
# Clone the repository
git clone https://github.com/Oxygen-O2d/MyPortfolioWebsite.git
cd MyPortfolioWebsite

# Install dependencies
npm install

# Start development server
npm run dev

# Compile production build
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 5. Deployment & Custom Domain Setup

### Option A: GitHub Pages (Pre-Configured)
The repository includes `.github/workflows/main.yml`. Every `git push origin main` automatically compiles and deploys the `dist/` directory to GitHub Pages.

To ensure Pages is activated:
1. Go to repository **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, select **GitHub Actions**.

### Option B: Vercel / Cloudflare Pages / Netlify
- **Build command:** `npm run build`
- **Output directory:** `dist`
- Zero additional configuration needed (already supported via `vercel.json` and relative base Vite config).

### Pointing a Custom Domain (e.g. `prathamtailor.dev`):
1. **Root Domain (Apex):** Create four `A` records in your DNS provider:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. **Subdomain (`www`):** Create a `CNAME` record pointing `www` to `oxygen-o2d.github.io`.
3. In repository **Settings** → **Pages** → **Custom domain**, enter your domain name and check **Enforce HTTPS**.

---

## ⚖️ License

MIT License © 2026 [Pratham Tailor](https://github.com/Oxygen-O2d)
