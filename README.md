# Fiber Duct Company Profile Website (`web_compro`)

A high-performance, multilingual static company profile website built with [Astro](https://astro.build) for Zhongliang Fiber Raceway / Fiber Duct systems.

---

## Tech Stack & Architecture

- **Framework:** Astro 5.x / Static Site Generation (SSG)
- **Languages / Locales:** English (`/`), Indonesian (`/id/`), Korean (`/ko/`)
- **Content Management:** Decap CMS (`/admin/`) with GitHub backend via `decap-proxy`
- **Inquiry & Form Backend:** Standalone Cloudflare Worker (`inquiry-worker`)
- **Security:** Cloudflare Turnstile bot verification & honeypot anti-spam trap

---

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js `>= 22.22.0`
- npm `>= 10.0.0`

### 2. Installation
```bash
npm install
```

### 3. Environment Configuration
Copy the example environment file:
```bash
cp .env.example .env
```
*(Default endpoint: `PUBLIC_INQUIRY_ENDPOINT=http://127.0.0.1:8787/api/inquiries`)*

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser.

### 5. Build for Production
```bash
npm run build
```

---

## Documentation

- **[Operations & Contact Form Guide](docs/OPERATIONS.md):** Complete operational documentation, inquiry form architecture, Cloudflare Pages environment configuration, Turnstile setup, deployment checklists, and troubleshooting procedures.
- **[PRD](docs/PRD.md):** Product Requirements Document.
- **[Roadmap](roadmap.md):** Architectural roadmap and implementation details.
