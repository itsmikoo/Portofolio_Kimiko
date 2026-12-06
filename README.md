# Kimiko Aurelia — Portfolio

Refactored from a single-file HTML export into a modular **Vite + React + TypeScript + Tailwind CSS** project designed for fast static hosting and easy iteration.

## Project Structure

```text
├── index.html                  # SEO metadata, Google Fonts & Material Symbols
├── tailwind.config.ts          # Design system tokens (colors, typography, spacing, radius)
├── public/
│   └── images/
│       └── projects/           # Subfolder gambar untuk masing-masing project (01..06)
└── src/
    ├── App.tsx                 # Main page composition
    ├── main.tsx                # React entry point
    ├── styles/
    │   └── index.css           # Tailwind directives & custom stationery utilities
    ├── types/
    │   └── portfolio.ts        # Shared TypeScript interfaces
    ├── data/                   # Edit all portfolio content here (no JSX needed)
    │   ├── site.ts             # Brand name, navigation, hero & highlights
    │   ├── projects.ts         # Projects, categories, metrics, links & case studies
    │   ├── about.ts            # Bio, How I Work, experience & skills
    │   └── contact.ts          # Email, profile links, CV link & form endpoint
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── SelectedWork.tsx
        ├── ProjectCard.tsx
        ├── CaseStudyModal.tsx
        ├── AboutSection.tsx
        ├── ContactSection.tsx
        ├── Footer.tsx
        └── ui/
            ├── Icons.tsx
            ├── RichText.tsx
            ├── SectionHeading.tsx
            └── Tag.tsx
```

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## How to Customize Content

- **Update email, social links, CV, or Formspree endpoint**: Edit `src/data/contact.ts`
  - Drop your CV PDF into `public/cv/kimiko-aurelia-cv.pdf` and set `href: '/cv/kimiko-aurelia-cv.pdf'`
  - To receive real contact form messages without a backend, create a free [Formspree](https://formspree.io) form and paste its URL into `formEndpoint`
- **Add or edit projects & case studies**: Edit `src/data/projects.ts`
  - Drop screenshots into `public/images/projects/` and set `image: '/images/projects/filename.png'`
  - External links (`https://...`) automatically open in a new tab
- **Edit bio, experience, or skills**: Edit `src/data/about.ts`
- **Edit hero headline, highlights, or nav**: Edit `src/data/site.ts`
- **Adjust theme colors, fonts, or spacing**: Edit `tailwind.config.ts`

## Hosting & Deployment

Builds to a pure static `dist/` folder — ready for free static hosting on:

- **Vercel**: Import repo → Framework Preset `Vite` → Build `npm run build` → Output `dist`
- **Netlify / Cloudflare Pages**: Connect repo → Build `npm run build` → Publish directory `dist`
- **GitHub Pages**: If deployed under a subpath (`username.github.io/repo-name/`), set `base: '/repo-name/'` in `vite.config.ts`
