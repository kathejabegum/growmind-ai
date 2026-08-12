# GrowMind AI — AI SaaS Landing Page

A fully responsive AI SaaS landing page for **GrowMind AI**, a fictional
AI-powered plant care and smart gardening platform. Built with Create React
App, plain CSS, and **no JSX** — every element is created with
`React.createElement()`.

## Tech constraints followed

- React only (Create React App, not Vite)
- No JSX anywhere — pure `React.createElement()`
- `ReactDOM.createRoot()` for rendering
- Plain CSS only — no Tailwind/Bootstrap/MUI/Chakra
- No TypeScript, no Next.js, no animation libraries, no jQuery
- Frontend only — no backend, no database
- Repeated content (features, pricing, testimonials, FAQ, stats, steps,
  companies) lives in `src/data/*.js` and is rendered with `Array.map()`

## Folder structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── TrustedCompanies.js
│   ├── Features.js
│   ├── HowItWorks.js
│   ├── Dashboard.js
│   ├── Statistics.js
│   ├── Pricing.js
│   ├── Testimonials.js
│   ├── FAQ.js
│   ├── CTA.js
│   ├── Contact.js
│   ├── Footer.js
│   └── Icon.js        (small reusable SVG icon component)
├── data/
│   ├── companies.js
│   ├── features.js
│   ├── steps.js
│   ├── stats.js
│   ├── pricing.js
│   ├── testimonials.js
│   └── faq.js
├── App.js
├── App.css
├── index.js
└── index.css
```

## Getting started

```bash
npm install
npm start
```

This runs the app in development mode at [http://localhost:3000](http://localhost:3000).

To create a production build:

```bash
npm run build
```

## Notes

- The hero section's signature visual is a hand-drawn SVG "growth vine"
  that animates in on load — built with plain SVG + CSS keyframes, no
  animation library.
- The dashboard preview's charts (health ring, bar chart) are built with
  plain CSS (`conic-gradient`, flexbox heights) — no charting library.
- The contact form is fully functional in the UI but has no backend; it
  simply shows a success message on submit.
