# Website Owner Training & Developer Handover Report: `web_compro`

**Target Repository:** `c:\Users\ZakiZ\Documents\01_projects\static_project\web_compro`  
**Authoritative Git Remote:** `origin: git@github-fiber:fiberDuct/company-profile.git` (branch: `main`)  
**Report Generated:** October 27, 2026  
**Status:** Read-only inspection and local verification completed. No application code modified, committed, pushed, or deployed.

---

## 1. Executive Summary

This documentation package serves as an authoritative handover guide for business owners, presentation slides (PowerPoint), and incoming developers managing the **Fiber Duct Company Profile Website** (`web_compro`).

### Core Technology Stack & Operating Model
* **Static Site Generator (SSG):** Built on **Astro 5.x / 7.x** (`astro@^7.4.1`, [package.json](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/package.json#L15)), outputting 100% pre-rendered static HTML, CSS, client-side TypeScript, and media assets into the `dist/` directory.
* **Multilingual Routing:** Native localized static routing supporting three locales:
  * **English (`en`):** Default root path (`/`)
  * **Indonesian (`id`):** Subdirectory path (`/id/`)
  * **Korean (`ko`):** Subdirectory path (`/ko/`)
  * Exactly 30 static pages are built (10 unique page types × 3 locales), plus 1 static administrative dashboard at `/admin/` [Verified through a live test: `cmd /c npm run build`].
* **Content Management System (CMS):** Decap CMS (v3) running client-side at `/admin/` via [public/admin/index.html](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/public/admin/index.html). It edits JSON setting files under `src/content/settings/{en,id,ko}/` and Markdown blog posts under `src/content/blog/`. Changes are saved as direct Git commits into GitHub repository `fiberDuct/company-profile` on the `main` branch.
* **Inquiry & Form Architecture:** The contact and quote request system is physically decoupled from static hosting. Client-side forms submit JSON payloads via `fetch` to a standalone Cloudflare Worker microservice (`inquiry-worker`), protected by Cloudflare Turnstile bot challenges and an anti-spam honeypot. Form entries are stored in a Cloudflare D1 database and trigger instant email alerts via the Resend API [Verified from source code: [src/components/QuoteForm.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro) & [docs/OPERATIONS.md](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/docs/OPERATIONS.md#L9-L41)].

---

## 2. Complete Route and Button Inventory

### 2.1 Public Route Matrix (30 Static Routes + 1 Admin Route)
Every route generates a standalone `index.html` directory file inside `dist/`.

| Canonical Route (`en`) | Indonesian Route (`id`) | Korean Route (`ko`) | Page Type / Component Source | Primary Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `/id/` | `/ko/` | [HomePage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/HomePage.astro) | Company overview, hero proposition, PPO & PC+ABS product previews, factory stats, CAD specs, testimonials, FAQ, and quote inquiry form. |
| `/about/` | `/id/about/` | `/ko/about/` | [AboutPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/AboutPage.astro) | Company history, milestones timeline, Suzhou manufacturing facility tour, materials philosophy, engineering support, and official certifications. |
| `/ppo/` | `/id/ppo/` | `/ko/ppo/` | [PpoPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PpoPage.astro) | Dedicated product page for PPO (Polyphenylene Oxide) snap-fit optical raceway system: specs, capacity table, accessories, test reports, and video guides. |
| `/pc-abs/` | `/id/pc-abs/` | `/ko/pc-abs/` | [PcAbsPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PcAbsPage.astro) | Dedicated product page for PC+ABS screw-fixed optical ducting: dimension matrix, material comparison, fill-rate tables, accessories, and YouTube load tests. |
| `/blog/` | `/id/blog/` | `/ko/blog/` | [BlogPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/BlogPage.astro) | Knowledge hubs, featured guide cards, filterable/sortable/paginated article list, problem-solution cards, industry applications, and decision steps. |
| `/blog/[slug]/` | `/id/blog/[slug]/` | `/ko/blog/[slug]/` | [BlogDetailPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/BlogDetailPage.astro) | Full article reader for Markdown posts. Currently active: `/blog/ppo-vs-pc-abs-comparison/`. |
| `/contact/` | `/id/contact/` | `/ko/contact/` | [ContactPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/ContactPage.astro) | Primary quote requisition gateway with embedded interactive QuoteForm, factory address, contact cards, 5-step order workflow, FAQ, and Google Maps embed. |
| `/search/` | `/id/search/` | `/ko/search/` | [SearchPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/SearchPage.astro) | Client-side search interface pre-indexed at build time across PPO, PC-ABS, and blog articles. |
| `/privacy/` | `/id/privacy/` | `/ko/privacy/` | [PrivacyPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PrivacyPage.astro) | Legal compliance, data handling, and privacy policies. |
| `/terms/` | `/id/terms/` | `/ko/terms/` | [TermsPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/TermsPage.astro) | Terms of service, supply agreements, and project quotation disclaimers. |
| `/admin/` | N/A | N/A | [public/admin/index.html](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/public/admin/index.html) | Administrative CMS dashboard for managing website JSON configurations, media uploads, and blog articles. |

---

### 2.2 Navigation, Header, Topbar, and Footer Link Inventory
All header and footer components are declared in [MainLayout.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/layouts/MainLayout.astro#L18-L387) and fed by `src/content/settings/{lang}/site.json`.

```mermaid
flowchart TD
    subgraph Global Header & Topbar
        TB_P["Phone Icon: tel:+86..."]
        TB_M["Email Icon: mailto:sales@..."]
        TB_L["Location: Google Maps Link"]
        TB_S["Search Icon -> /search/"]
        TB_SOC["Socials: LinkedIn, YouTube, Instagram"]
        NAV_HOME["Nav: HOME -> /"]
        NAV_PPO["Nav: PPO FIBER RACEWAY -> /ppo/"]
        NAV_PCABS["Nav: PC+ABS FIBER RUNNER -> /pc-abs/"]
        NAV_ABOUT["Nav: ABOUT US -> /about/"]
        NAV_BLOG["Nav: BLOG -> /blog/"]
        NAV_CONTACT["Nav: CONTACT US -> /contact/"]
        LANG_SW["Language Switcher: EN | ID | KO"]
        CTA_QUOTE["Button: QUOTE -> /contact/"]
    end
    subgraph Global Modals & Floatings
        FLOAT_WA["Floating WhatsApp -> https://wa.me/..."]
        FLOAT_TOP["Back to Top -> #site-header-wrapper"]
        MODAL_IMG["Lightbox Image Viewer Modal"]
        MODAL_VID["Video Player Modal (PPO Clips)"]
    end
    subgraph Global Footer
        FT_LOGO["Footer Logo -> /"]
        FT_QL["Quick Links -> All Nav Pages"]
        FT_HOURS["Opening Hours (Text)"]
        FT_VISIT["Visit Us Address & Direct Links"]
        FT_LEGAL["Legal: /privacy/ & /terms/"]
    end
```

#### Verification Findings for Header & Navigation:
1. **Dynamic Language Preservation:** Nav links pass through `getLocalizedPath(item.url, lang)` in [MainLayout.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/layouts/MainLayout.astro#L152). Clicking "ABOUT US" while on `/id/` routes properly to `/id/about/` [Verified from source code].
2. **Language Switcher Behavior:** Located at `#lang-menu-button`. Re-routes the user to the current page's counterpart in English, Indonesian, or Korean (`getLocalizedPath(currentPath, "en" | "id" | "ko")`) [Verified from source code: [MainLayout.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/layouts/MainLayout.astro#L199-L225)].
3. **Floating Controls:**
   * **WhatsApp:** Floating bubble at bottom-right pointing to `https://wa.me/{cleanDigits}` [MainLayout.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/layouts/MainLayout.astro#L374-L385).
   * **Back to Top:** Smoothly scrolls to `#site-header-wrapper` when page scroll exceeds 60% or 250px [Verified from source code: [navigation.ts](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/scripts/navigation.ts#L131-L164)].

---

### 2.3 Product Listings, Detail Content, Media, and Inquiry Triggers

#### 1. PPO Snap-Fit Optical Raceway System (`/ppo/`, `/id/ppo/`, `/ko/ppo/`)
* **Hero Actions:**
  * Primary Button: `"Get a Quote"` (`hero.button_quote_text`) $\rightarrow$ localized `/contact/`.
  * Secondary Button: `"Download Catalog"` (`hero.button_catalog_text`) $\rightarrow$ opens `/documents/PPO-Fiber-Raceway-Catalog.pdf` in a new tab [Verified from source code: [PpoPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PpoPage.astro#L65-L76)].
* **Media & Sliders:**
  * Overview Carousel: Multi-image interactive slider with dots and arrows (`overview.images`).
  * Video Demonstration: Local HTML5 video player embedded directly in page (`/videos/Fiber_Raceway_System_Installation.mp4`) [PpoPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PpoPage.astro#L303).
  * Video Lightbox: Accessory cards with `.js-accessory-video-trigger` launch dynamic clip modals for fittings (e.g., `PPO_220_Cross_Assembly.mp4`, `PPO_220_Down_Bend_Assembly.mp4`, `PPO_Removable_Outlet_Assembly_v3.mp4` under `public/videos/`).
  * Structural Strength: YouTube embed `https://www.youtube.com/embed/zuNSaPQZPI0`.
* **Technical Tables:**
  * Material Advantages Comparison table (`material_table`).
  * Main Duct Cable Capacity Matrix table (`capacity_table`).
* **Inquiry Gateways:**
  * Mid-page FAQ CTA: anchor `#quote` $\rightarrow$ smooth scrolls to the embedded `QuoteSection` / `QuoteForm`.

#### 2. PC+ABS Screw-Fixed Optical Duct System (`/pc-abs/`, `/id/pc-abs/`, `/ko/pc-abs/`)
* **Hero Actions:**
  * Primary Button: `"Get a Quote"` $\rightarrow$ localized `/contact/`.
  * Secondary Button: `"Download Catalog"` $\rightarrow$ opens `/documents/PVC-PCABS-Fiber-Raceway-Catalog.pdf` in a new tab [Verified from source code: [PcAbsPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PcAbsPage.astro#L68-L79)].
* **Media & Tables:**
  * Main Duct Dimensions Matrix table (`main_duct_table`).
  * Material Comparison table (PVC vs. PVC+ABS vs. PC+ABS) (`material_table`).
  * Cable Capacity Matrix table at 50%, 75%, and 100% fill rates (`capacity_table.tables`).
  * Load-Bearing Performance table by span (`load_table.groups`).
  * YouTube Embeds: Installation video `https://www.youtube.com/embed/POlMVbMCLZo` and Structural strength video `https://www.youtube.com/embed/zuNSaPQZPI0`.
* **Inquiry Gateways:** Bottom `QuoteSection` component with interactive quote request submission.

---

### 2.4 Flagged Link Destinations, Inconsistencies & Anomalies

> [!WARNING]
> The following anomalies were discovered during source-code auditing and require developer attention:

1. **Unlocalized Hardcoded FAQ Button on Homepage [Verified from source code: [HomePage.astro#L463](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/HomePage.astro#L463)]:**
   * **Code:** `<a href="/contact" class="btn btn-outline-sm">{home.faq.contactLabel || 'Contact our team'}</a>`
   * **Defect:** Hardcoded string `href="/contact"`. When a user visits `/id/` or `/ko/` and clicks this button in the FAQ section, they are kicked out of their selected language back to the English `/contact` page instead of `/id/contact/` or `/ko/contact/`.
2. **Duplicated Article Links in Featured Blog Guides [Verified from source code: [blog.json#L78, L85, L92](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/content/settings/en/blog.json#L78)]:**
   * In `blog.json`, all three featured guide cards ("Fiber Raceway vs Cable Tray", "PVC vs PC+ABS vs PPO", and "Fiber Raceway Installation Guide") link to the exact same URL: `/blog/ppo-vs-pc-abs-comparison/`. Two of these are placeholder destinations because only one article markdown file currently exists.
3. **Hardcoded UI Headings in `.astro` Components [Verified from source code]:**
   * In [PpoPage.astro#L439-L440](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PpoPage.astro#L439) and [PcAbsPage.astro#L558-L560](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/PcAbsPage.astro#L558): Section headings for Recent Cases and FAQs are hardcoded via inline ternary operators (e.g. `lang === 'id' ? 'Pertanyaan yang Sering Diajukan' : ...`) instead of being editable from Decap CMS.
   * In [SearchPage.astro#L49-L72](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/SearchPage.astro#L49): All search placeholders, button texts, and empty states are hardcoded in the component template; there is no CMS collection or JSON file for the Search page.
4. **Missing PDF Document for ISO 9001 Certificate [Verified from source code: [about.json#L175](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/content/settings/en/about.json#L175)]:**
   * The ISO 9001:2015 certificate card is configured with `"pdf": ""`. As a result, the "Download PDF Report" button is conditionally hidden on the live website.

---

## 3. Content Editing and CMS Reference

### 3.1 CMS Architecture, URLs, and Authentication
* **Administrative Entrypoint:** `https://<production-domain>/admin/` (or `http://localhost:4321/admin/` locally) [Verified from source code: [public/admin/index.html](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/public/admin/index.html)].
* **Decap CMS Library:** Decap CMS v3 injected via CDN (`https://cdn.jsdelivr.net/npm/decap-cms@^3/dist/decap-cms.js`).
* **Authoritative Repository Target:** `fiberDuct/company-profile` on GitHub.
* **Production Git Branch:** `main`.
* **Media Storage Directory:**
  * **Repository Folder:** `public/uploads` (tracked in Git)
  * **Public URL Path:** `/uploads/`
* **OAuth Backend Setup [Critical Distinction]:**
  * In [public/admin/index.html#L26-L30](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/public/admin/index.html#L26), Decap CMS initializes with:
    * `base_url: 'https://decap-oauth-proxy.fiber-duct-acc.workers.dev'` (when loaded on production hostname).
    * `base_url: 'http://127.0.0.1:8787'` (when loaded on localhost).
    * `auth_endpoint: '/auth'`.
  * In the codebase, there are also Cloudflare Pages Functions at [functions/api/auth.js](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/functions/api/auth.js) and [functions/api/callback.js](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/functions/api/callback.js).
  * **Operational Meaning:** Decap CMS uses the standalone Cloudflare Worker microservice (`decap-oauth-proxy`) by default. The local functions serve as an alternative OAuth gateway if `base_url` is ever pointed to `/api` [Inferred from configuration].
* **Access Control & Recovery:** Authentication requires a GitHub account that holds **Collaborator / Write** permissions on the `fiberDuct/company-profile` repository. If a website owner loses access, permissions must be restored by an Organization Owner inside GitHub repository settings (**Settings** > **Collaborators**).

---

### 3.2 Decap CMS Collections Matrix
Configured in [public/admin/config.yml](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/public/admin/config.yml):

```mermaid
graph TD
    CMS["Decap CMS (/admin/)"]
    CMS --> C1["settings_en (Settings English)"]
    CMS --> C2["settings_id (Settings Bahasa Indonesia)"]
    CMS --> C3["settings_ko (Settings 한국어)"]
    CMS --> C4["blog_posts (Blog Articles)"]

    C1 --> F1["9 File Tabs: home, site, about, ppo, pc-abs, blog, contact, privacy, terms"]
    C2 --> F2["9 File Tabs: home_id, site_id, about_id, ppo_id, pc_abs_id, blog_page_id, contact_page_id, privacy_id, terms_id"]
    C3 --> F3["9 File Tabs: home_ko, site_ko, about_ko, ppo_ko, pc_abs_ko, blog_page_ko, contact_page_ko, privacy_ko, terms_ko"]
    C4 --> F4["Markdown files in src/content/blog/*.md"]
```

#### Detailed Collection & Field Specification:

```
├── Collection: settings_en ("Settings (English)") -> src/content/settings/en/*.json
├── Collection: settings_id ("Settings (Bahasa Indonesia)") -> src/content/settings/id/*.json
├── Collection: settings_ko ("Settings (한국어)") -> src/content/settings/ko/*.json
│   │
│   ├── File: home / home_id / home_ko (home.json)
│   │   ├── meta (object): title (string, req), description (text, req)
│   │   ├── banner (object, opt): image (image, opt), imageIpad (image, opt), imageMobile (image, opt), alt (string, opt)
│   │   ├── hero (object): eyebrow (string), title (string), description (text), image (image, opt),
│   │   │   primaryButtonText (string), primaryButtonLink (string), secondaryButtonText (string), secondaryButtonLink (string),
│   │   │   features (list, opt): title (string), desc (string)
│   │   ├── ppoProducts (object, opt): eyebrow (string), title (string), viewAllText (string), viewAllLink (string),
│   │   │   items (list): title (string), description (text), image (image, opt), tag (string, opt), link (string, opt)
│   │   ├── pcAbsProducts (object, opt): eyebrow (string), title (string), viewAllText (string), viewAllLink (string),
│   │   │   items (list): title (string), description (text), image (image, opt), tag (string, opt), link (string, opt)
│   │   ├── cad (object, opt): eyebrow (string), title (string), description (text, opt), buttonText (string, opt),
│   │   │   items (list): title (string), image (image, req), spec (string, req)
│   │   ├── solutions (object): eyebrow (string), title (string), description (text), image (image, opt), buttonText (string), buttonLink (string)
│   │   ├── factory (object, opt): eyebrow (string), title (string), description (text), image (image, req), stagesTitle (string, opt),
│   │   │   stats (list): value (string), label (string)
│   │   │   stages (list): title (string), desc (text), image (image, req)
│   │   ├── capabilities (object): eyebrow (string), title (string, opt), items (list): title (string), description (text)
│   │   ├── cases (object, opt): eyebrow (string), title (string), description (text, opt),
│   │   │   items (list): title (string), location (string), category (string), image (image, req), description (text)
│   │   ├── testimonials (object, opt): eyebrow (string), title (string),
│   │   │   items (list): quote (text), name (string), role (string)
│   │   ├── resources (object, opt): eyebrow (string), title (string), subtitle (string, opt), description (text, opt),
│   │   │   items (list): title (string), description (text), image (image, opt), pdf (string, opt)
│   │   └── faq (object, opt): eyebrow (string), title (string), subtitle (string, opt), contactNote (string, opt), contactLabel (string, opt),
│   │       items (list): question (string), answer (text)
│   │
│   ├── File: site / site_id / site_ko (site.json)
│   │   ├── topbar (object): phone (string), email (string), address (string), map_link (string), search_label (string)
│   │   ├── socials (object): linkedin (string), linkedin_enabled (boolean), youtube (string), youtube_enabled (boolean), instagram (string), instagram_enabled (boolean)
│   │   ├── header (object): logo_image (image, opt), logo_text (string), contact_text (string), contact_text_mobile (string, opt), contact_link (string),
│   │   │   navigation (list): label (string), url (string)
│   │   └── footer (object): description (text), quick_links_title (string), opening_hours_title (string), opening_hours_text (text),
│   │       visit_title (string), address (text), contact_title (string), privacy_label (string), privacy_url (string),
│   │       terms_label (string), terms_url (string), copyright_text (string)
│   │
│   ├── File: about / about_id / about_ko (about.json)
│   │   ├── meta (object): title (string), description (text)
│   │   ├── hero (object): eyebrow (string), title (string), description (text), button_text (string), button_link (string), secondary_button_text (string, opt), badge_text (string, opt), image (image, opt), image_alt (string, opt)
│   │   ├── stats (list): value (string), label (string)
│   │   ├── history (object): eyebrow (string), title (string), items (list): year (string), title (string), key_stat (string), description (text)
│   │   ├── manufacturing_support (object): eyebrow (string), title (string), description (text), button_text (string, opt), image (image), image_alt (string, opt)
│   │   ├── materials (object): eyebrow (string), title (string), intro (text), image (image), image_alt (string, opt), items (list): title (string), description (text), link (string)
│   │   ├── team (object): eyebrow (string), title (string), items (list): role (string), title (string), description (text), icon (string: 'chip'|'support'|'leadership')
│   │   ├── cases (object): eyebrow (string), title (string), description (text, opt)
│   │   ├── facilities (object): eyebrow (string), title (string), description (text, opt)
│   │   ├── engineering_support (object): eyebrow (string), title (string), description (text), button_text (string, opt), image (image), image_alt (string, opt), closing (text, opt), docs (list): title (string), desc (text)
│   │   └── certifications (object): eyebrow (string), title (string), subtitle (string, opt), description (text, opt), items (list): title (string), description (text), image (image), pdf (string, opt)
│   │
│   ├── File: ppo / ppo_id / ppo_ko (ppo.json)
│   │   ├── meta (object): title (string), description (text)
│   │   ├── hero (object): eyebrow, title, description, button_quote_text (opt), button_catalog_text (opt), catalog_pdf (opt), image (opt), image_alt (opt), highlights (list of strings)
│   │   ├── overview (object): eyebrow, title, badge_text (opt), paragraphs (list of text), images (list): src (image), alt (string)
│   │   ├── material_table (object, opt): eyebrow, title, description (opt), headers (list of strings), rows (list of 4-column string lists)
│   │   ├── capacity_table (object, opt): eyebrow, title, description (opt), headers (list of strings), rows (list of 7-column string lists)
│   │   ├── accessories (object, opt): eyebrow, title, description (opt), items (list): title, category, spec, image (image), video (string, opt)
│   │   ├── installation_system (object, opt): eyebrow, title, description (opt), items (list): title, description
│   │   ├── structural_strength (object, opt): eyebrow, title, description (opt), items (list): title, description
│   │   ├── customization (object, opt): eyebrow, title, description (opt), items (list): title, description, image (image, opt)
│   │   ├── certificates_section (object, opt): eyebrow, title, description (opt), items (list): title, description
│   │   └── faqs (list): question (string), answer (text)
│   │
│   ├── File: pc_abs / pc_abs_id / pc_abs_ko (pc-abs.json)
│   │   ├── meta, hero, overview (same structure as PPO)
│   │   ├── material_table (object, opt): eyebrow, title, description (opt), note_html (string, opt), headers (list), rows (list of 4-column string lists)
│   │   ├── main_duct_table (object, opt): title, description (opt), headers (list), rows (list of 4-column string lists: series, name, inner size, outer size)
│   │   ├── accessories (object, opt): items: title, category, spec, image (image), video (string, opt)
│   │   ├── installation_system (object, opt): eyebrow, title, description (opt), video (string, opt), cards (list): title, description
│   │   ├── structural_strength (object, opt): eyebrow, title, description (opt), youtube_embed (string, opt), cards (list): title, description
│   │   ├── customization (object, opt): items: title, description, image (image, opt)
│   │   ├── certificates_section (object, opt): features (list): title, text
│   │   └── faqs (list): question (string), answer (text)
│   │
│   ├── File: blog_page / blog_page_id / blog_page_ko (blog.json)
│   │   ├── meta (object): title, description
│   │   ├── hero (object): eyebrow, title, description, tagline (opt), image (opt), button_quote (opt)
│   │   ├── hubs (object): eyebrow, title, description, items (list): icon (string/emoji), title, desc, topics, count, category
│   │   ├── featured_guides (object): eyebrow, title, items (list): title, desc, note_label (opt), note (opt), link
│   │   ├── latest_articles (object): eyebrow, title, all_label, read_more, empty_message
│   │   ├── common_problems (object): eyebrow, title, items (list): title, desc
│   │   ├── applications (object): eyebrow, title, items (list): title, desc, image (image), location, category
│   │   ├── decision_steps (object): eyebrow, title, note (opt), action_text (opt), steps (list): step, title, desc
│   │   └── cta (object): eyebrow, title, description, button_text
│   │
│   ├── File: contact_page / contact_page_id / contact_page_ko (contact.json)
│   │   ├── meta (object): title, description
│   │   ├── hero (object): eyebrow, title, description, bullet_points (list of strings)
│   │   ├── complete_route (object, opt): eyebrow, title, description, visual_cards (list): title, desc, image, spec; scenarios (list): title, desc
│   │   ├── workflow (object, opt): eyebrow, title, description, steps (list): number, title, description
│   │   ├── faq (object, opt): eyebrow, title, description, items (list): question, answer, cta_text (opt), cta_link (opt)
│   │   ├── location (object, opt): eyebrow, title, address, map_embed_url (opt), note (opt)
│   │   ├── intro (object, opt): eyebrow, title, description, benefits (list): number, title, description; help_title, help_text
│   │   └── form (object, opt): eyebrow (opt), title, intro (opt), name_placeholder (opt), email_placeholder (opt), company_placeholder (opt), country_placeholder (opt), message_placeholder (opt), submit_button, next_steps_title (opt), next_steps_desc (opt), success_message (opt), endpoint_url (opt), turnstile_site_key (opt)
│   │
│   ├── File: privacy / privacy_id / privacy_ko (privacy.json)
│   │   ├── meta: title, description
│   │   ├── eyebrow, title, intro
│   │   ├── sections (list): title, body, paragraphs (list of text)
│   │   └── last_updated (string)
│   │
│   └── File: terms / terms_id / terms_ko (terms.json)
│       ├── meta: title, description
│       ├── eyebrow, title, intro
│       ├── sections (list): title, body, paragraphs (list of text)
│       └── last_updated (string)
│
└── Collection: blog_posts ("Blog Articles") -> src/content/blog/*.md
    ├── title (string, req)
    ├── description (text, req)
    ├── date (datetime: YYYY-MM-DD, req)
    ├── category (select: "Company News" | "Materials" | "Industry Insights", req)
    ├── cover (image, opt)
    ├── draft (boolean, default: true)
    ├── featured (boolean, default: false)
    └── body (markdown, req)
```

---

### 3.3 Safe Operation: Adding, Updating, and Removing Products
1. **PPO or PC+ABS Products on Homepage:**
   * Open CMS $\rightarrow$ select language collection (`Settings (English)` / `Settings (Bahasa Indonesia)` / `Settings (한국어)`) $\rightarrow$ Click **Home Page**.
   * Locate **PPO Products Section** or **PC+ABS Products Section**.
   * **To Update:** Edit title, description, tag pill, or upload a new image.
   * **To Add:** Click **Add items +**, upload image, provide title and localized link.
   * **To Remove:** Click the trash icon on the specific item card.
2. **Accessory Catalog on Product Pages:**
   * Open CMS $\rightarrow$ select language collection $\rightarrow$ Click **PPO Page** or **PC-ABS Page**.
   * Scroll to **System Accessories Grid**.
   * Fill required fields: **Accessory Name**, **Category**, **Specification**, and **Accessory Image**. Optional: enter the filename/path of an installation video clip in `/videos/`.
3. **Removing Stale Media:** Decap CMS does not delete uploaded images from Git when an item is removed from a list. Unused media can be pruned periodically by a developer from `public/uploads/`.

---

### 3.4 Unlocalized Blog Limitation
> [!IMPORTANT]
> **Key Architectural Finding [Verified from source code: [src/pages/[lang]/blog/[slug].astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/pages/[lang]/blog/[slug].astro#L9-L14)]:**  
> The blog collection (`blog_posts`) stores Markdown files globally in `src/content/blog/` without locale separation. The routing engine mirrors every non-draft post into all three locales (`/blog/[slug]/`, `/id/blog/[slug]/`, `/ko/blog/[slug]/`).
> While page chrome (navigation, dates, back button) is localized, the article body itself is identical (English) across all URLs. If multilingual blog articles are required in the future, the content collection schema must be upgraded to support language-keyed folders or frontmatter locale tags.

---

## 4. Owner Operating Instructions

```mermaid
sequenceDiagram
    autonumber
    actor Owner as Website Owner
    participant CMS as Decap CMS (/admin/)
    participant Auth as decap-oauth-proxy
    participant GH as GitHub (fiberDuct/company-profile)
    participant CF as Cloudflare Pages (web-compro)
    participant Live as Live Production Website

    Owner->>CMS: Opens /admin/ & clicks "Login with GitHub"
    CMS->>Auth: Request OAuth authorization token
    Auth-->>CMS: Returns GitHub bearer token
    CMS-->>Owner: Displays collections & editable files
    Owner->>CMS: Edits content, uploads images, clicks "Publish"
    CMS->>GH: Creates Git commit on 'main' branch
    GH->>CF: Webhook triggers production build
    CF->>CF: Runs 'astro build' (validates endpoints & compiles HTML)
    CF->>Live: Replaces static assets atomically (< 2 mins)
    Owner->>Live: Visits website & verifies changes live
```

### Step-by-Step Execution Guide

#### Step 1: Accessing the CMS and Signing In
1. In your browser, navigate to: `https://<your-production-domain>/admin/` [Requires live demonstration].
2. Click the black button labeled **"Login with GitHub"**.
3. A GitHub OAuth authorization pop-up window will appear. Enter your authorized GitHub credentials and complete Two-Factor Authentication (2FA) if prompted.
4. Upon successful authorization, the popup closes automatically, and the **Decap CMS Dashboard** loads.

#### Step 2: Locating and Editing Content
1. Look at the left sidebar menu:
   * **Settings (English):** All English pages, global header, and footer.
   * **Settings (Bahasa Indonesia):** Indonesian page translations.
   * **Settings (한국어):** Korean page translations.
   * **Blog Articles:** Technical articles and announcements.
2. Click the file matching the page you wish to modify (e.g., **Home Page**, **PPO Page**, or **Header & Footer**).
3. Expand the section you want to edit (e.g., **Hero**, **Product Overview & Carousel**, **Material Comparison Table**).
4. Update the text fields directly.

#### Step 3: Uploading or Replacing Images
1. Under any image field, click **Choose an image**.
2. To select an existing asset: Browse the media dialog and choose a file.
3. To upload a new asset: Click **Upload new**, drag-and-drop your `.webp` or `.png` image, and click **Insert**.
4. Always provide descriptive **Alt Text** for accessibility and search ranking.

#### Step 4: Saving and Publishing
1. Scroll to the top toolbar of the CMS editor.
2. Click the blue **Publish** button (or **Save**).
3. Confirm the prompt. Decap CMS will commit the JSON or Markdown file directly to the GitHub repository on the `main` branch.

#### Step 5: Checking Deployment Success
1. Cloudflare Pages automatically detects the Git commit within seconds.
2. The compilation process takes approximately 1 to 2 minutes [Inferred from build benchmarks: 30 pages compile in ~1.8 seconds locally].
3. Log into the **Cloudflare Dashboard** $\rightarrow$ **Workers & Pages** $\rightarrow$ **web-compro**.
4. Under the **Deployments** tab, confirm that the latest deployment shows a green checkmark (**Active**).

#### Step 6: Verifying Live Changes
1. Open the modified page on the public website (e.g., `https://<your-domain>/ppo/`).
2. Perform a hard refresh (**Ctrl + F5** on Windows or **Cmd + Shift + R** on Mac) to bypass local browser cache.
3. If changes involve the Contact Form, submit a test inquiry to confirm the green success notification appears.

#### Step 7: Recovering from Accidental Changes
* **Owner-level rollback:** Re-open the file in `/admin/`, paste the previous text or re-upload the previous image, and click **Publish**.
* **Instant platform rollback (Developer-assisted):** In the Cloudflare Pages dashboard under **Deployments**, locate the last known good deployment, click the three dots (`...`), and select **Rollback to this deployment**. This restores the previous live site in under 5 seconds without changing Git history.

---

## 5. Architecture and Developer Setup

### 5.1 System Architecture Map

```
┌────────────────────────────────────────────────────────────────────────┐
│ PUBLIC NETWORK / USERS & CMS EDITORS                                  │
│                                                                        │
│ • Public Visitors  ────────► Cloudflare CDN Edge (web-compro Pages)   │
│ • Content Editors  ────────► /admin/ Decap CMS (GitHub OAuth)          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    │ HTTPS Webhook / OAuth
                                    ▼
┌──────────────────────────────┐        ┌────────────────────────────────┐
│ Standalone Cloudflare Workers│        │ GitHub Authoritative Repo      │
│                              │        │                                │
│ • decap-oauth-proxy          │◄───────┤ fiberDuct/company-profile      │
│   (GitHub OAuth handler)     │        │ Branch: main                   │
│                              │        │                                │
│ • inquiry-worker             │        │ Cloudflare Pages Integration   │
│   (POST /api/inquiries API)  │        │ Automatic CI/CD Pipeline       │
│   - Turnstile verification   │        └────────────────┬───────────────┘
│   - Rate limiting            │                         │
│   - Cloudflare D1 Database   │                         │ git push triggers build
│   - Resend Email Service     │                         ▼
└──────────────┬───────────────┘        ┌────────────────────────────────┐
               │                        │ Cloudflare Pages Build Runner  │
               │                        │                                │
               │ REST API               │ 1. Node.js >= 22.22.0          │
               └───────────────────────►│ 2. npm run build               │
                                        │ 3. Generates 30 static pages   │
                                        │ 4. Deploys dist/ directory     │
                                        └────────────────────────────────┘
```

---

### 5.2 Repository Structure & Important Source Files
```
web_compro/
├── .env.example                     # Reference environment variables template
├── .env.production                  # Production Worker endpoint (gitignored)
├── .gitignore                       # Node, Astro, dist, and environment file exclusions
├── astro.config.mjs                 # Minimal Astro configuration (defineConfig)
├── package.json                     # Project manifest (astro@^7.4.1, Node >= 22.22.0)
├── tsconfig.json                    # TypeScript compiler options extending astro/tsconfigs
├── functions/api/                   # Cloudflare Pages Functions (GitHub OAuth handlers)
│   ├── auth.js                      # GET /api/auth -> Redirects to GitHub OAuth
│   └── callback.js                  # GET /api/callback -> Exchanges code for token & posts message
├── public/                          # Static assets copied directly to build root (dist/)
│   ├── admin/
│   │   ├── config.yml               # Comprehensive Decap CMS collections & field rules
│   │   ├── index.html               # Decap CMS loader & GitHub backend initialization
│   │   └── config.local.yml         # Local backend proxy configuration
│   ├── certification/               # Official PDF laboratory testing reports
│   ├── documents/                   # Official product catalog PDFs (PPO & PC-ABS)
│   ├── images/                      # Optimized WebP product, factory & CAD assets
│   ├── uploads/                     # CMS user-uploaded images directory
│   └── videos/                      # Installation MP4 video clips
└── src/
    ├── content.config.ts            # Astro 5 Content Layer configuration (blog schema)
    ├── content/
    │   ├── blog/                    # Markdown articles with frontmatter (*.md)
    │   └── settings/                # JSON settings for all pages & layouts
    │       ├── en/                  # English settings (home, site, about, ppo, etc.)
    │       ├── id/                  # Indonesian settings
    │       └── ko/                  # Korean settings
    ├── layouts/
    │   └── MainLayout.astro         # Master HTML shell, Topbar, Nav, Footer, Lightboxes
    ├── components/
    │   ├── QuoteForm.astro          # Interactive quote form with Turnstile & honeypot
    │   ├── QuoteSection.astro       # Shared two-column quote layout component
    │   ├── CertificatesGrid.astro   # Standardized certificate cards & PDF downloader
    │   └── pages/                   # Localized page view templates (HomePage, PpoPage, etc.)
    ├── pages/
    │   ├── [lang]/                  # Dynamic static paths for 'id' and 'ko' locales
    │   └── *.astro                  # Root default static routes for 'en' locale
    ├── scripts/
    │   ├── navigation.ts            # Sticky nav, mobile drawer, language switcher, lightboxes
    │   ├── home-banner.ts           # Banner scroll animations
    │   └── blog.ts                  # Blog search, category filtering, sort & pagination
    ├── styles/                      # Scoped and global CSS stylesheets
    └── utils/
        └── i18n.ts                  # Language normalization, JSON loaders & path localizer
```

---

### 5.3 Local Development Setup (For New Developers)

#### 1. System Requirements
* **Operating System:** Windows, macOS, or Linux.
* **Node.js:** Version `>= 22.22.0` [Verified from [package.json#L6](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/package.json#L6)].
* **Package Manager:** `npm` Version `>= 10.0.0`.

#### 2. Obtaining the Code & Clean Installation
```bash
# Clone the authoritative repository
git clone git@github-fiber:fiberDuct/company-profile.git web_compro
cd web_compro

# Install pinned dependencies
npm install
```

#### 3. Configuring Local Environment Variables
Create a local `.env` file from the provided example:
```bash
cp .env.example .env
```
Ensure `.env` contains:
```env
PUBLIC_INQUIRY_ENDPOINT=http://127.0.0.1:8787/api/inquiries
```

#### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser.

#### 5. Executing Production Build Verification
On Windows PowerShell, run:
```powershell
cmd /c npm run build
```
Expected output:
```text
▶ astro build
✓ Synced content
✓ Generating static routes
✓ 30 page(s) built in ~1.8s
Complete!
```

---

### 5.4 Environment Variables Specification
No secrets or API keys are stored in client-side code.

| Variable Name | Scope | Default Value | Purpose |
| :--- | :--- | :--- | :--- |
| `PUBLIC_INQUIRY_ENDPOINT` | Build-time & Client | `https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries` | Target URL where the quote form sends JSON submissions. Injected into `data-endpoint` attributes at build time. |
| `GITHUB_CLIENT_ID` | Cloudflare Pages Dashboard | Configured in Cloudflare (Secret) | Used exclusively by `functions/api/auth.js` for GitHub OAuth flow. |
| `GITHUB_CLIENT_SECRET` | Cloudflare Pages Dashboard | Configured in Cloudflare (Secret) | Used exclusively by `functions/api/callback.js` to exchange OAuth tokens. |

> [!CAUTION]
> **Production Build Safeguard [Verified from source code: [QuoteForm.astro#L124-L146](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro#L124)]:**  
> The build script enforces that `PUBLIC_INQUIRY_ENDPOINT` must not be empty and must not contain `localhost` or `127.0.0.1` during production builds. If it is omitted in Cloudflare Pages, the build fails immediately to prevent broken forms in production.

---

### 5.5 Authoritative Git vs. Source Archives
* **Authoritative Git Repository:** `git@github-fiber:fiberDuct/company-profile.git` (or `https://github.com/fiberDuct/company-profile.git`). This is the sole source of truth that triggers automated Cloudflare Pages builds.
* **Source Archive (Zip/Tarball):** Any zip file or local clone without remote tracking is a disconnected snapshot. Changes committed to local snapshots will never reach the live website or Decap CMS unless pushed to `origin/main`.

---

## 6. Build, Deployment, and Rollback Procedures

### 6.1 Publishing Flow & Cloudflare Pages CI/CD
1. Content changes saved in Decap CMS create an automated commit with the author's GitHub identity directly on `main`.
2. Cloudflare Pages listens for commit webhooks on `main`.
3. The build environment executes:
   ```bash
   npm run build
   ```
4. Output directory `dist/` is uploaded across Cloudflare's global edge network.

### 6.2 Common Build Failures & Remedies

| Error / Failure Symptom | Underlying Root Cause | Verification & Remedy |
| :--- | :--- | :--- |
| `[QuoteForm] Production build failed: PUBLIC_INQUIRY_ENDPOINT is missing or empty` | Variable not defined in Cloudflare Pages production environment. | Go to **Cloudflare Dashboard** > **Workers & Pages** > **web-compro** > **Settings** > **Environment variables**. Add `PUBLIC_INQUIRY_ENDPOINT` with production worker URL [Verified from source code: [QuoteForm.astro#L134](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro#L134)]. |
| `[QuoteForm] Production build failed: PUBLIC_INQUIRY_ENDPOINT is set to a local development address` | Variable contains `127.0.0.1` or `localhost`. | Replace value in Cloudflare Pages with `https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries`. |
| `JSON Parse Error in src/content/settings/...` | A manual git commit or improper editor syntax corrupted a JSON setting file. | Validate JSON syntax using `jq` or an online validator before committing. Decap CMS prevents this automatically. |
| `Script execution disabled on system` (Windows) | PowerShell execution policy blocks `npm.ps1`. | Execute command via `cmd /c npm run build` [Verified through a live test]. |

### 6.3 Safe Rollback Procedure
* **Platform Instant Rollback (Zero Downtime):**
  1. Open **Cloudflare Dashboard** $\rightarrow$ **Workers & Pages** $\rightarrow$ **web-compro**.
  2. Click **Deployments**.
  3. Locate the previous operational build.
  4. Click the three dots menu (`...`) on the right $\rightarrow$ Select **Rollback to this deployment**.
  5. The previous build becomes active instantly worldwide without needing a rebuild.

---

## 7. Owner Troubleshooting Matrix

| Issue | Owner Action (No Coding Required) | Developer Action (Technical / Code) |
| :--- | :--- | :--- |
| **CMS Login Fails ("API Error" or Blank Popup)** | Confirm you are signed into GitHub. Verify that your GitHub username has Collaborator access to the `fiberDuct/company-profile` repository. | 1. Check if `decap-oauth-proxy` worker is running.<br>2. Confirm GitHub OAuth App Client ID and Secret in Cloudflare dashboard.<br>3. Verify callback URL in GitHub OAuth App settings matches `https://decap-oauth-proxy.fiber-duct-acc.workers.dev/callback`. |
| **Changes Saved in CMS Not Appearing on Live Site** | 1. Hard refresh browser (**Ctrl + F5**).<br>2. Check Cloudflare Pages build status to ensure deployment finished.<br>3. Verify you edited the correct language collection (e.g. `Settings (English)` vs `Settings (Bahasa Indonesia)`). | 1. Check Cloudflare Pages build logs for compile failures.<br>2. In Cloudflare, run **Purge Everything** under Caching if edge cache is stale.<br>3. Verify Git commit exists on `main`. |
| **Inquiry Form Shows Red Error Banner on Submit** | Check your internet connection and try submitting once more. Note any specific error message. | 1. Verify `inquiry-worker` is running (`wrangler tail`).<br>2. Check CORS allowlist in `inquiry-worker` (`ALLOWED_ORIGINS` must include live domain).<br>3. Confirm Cloudflare Turnstile keys match and the live domain is in Turnstile's Allowed Domains.<br>4. Inspect Resend API status and D1 database binding. |
| **Image Appears Broken on Live Site** | Re-open the page in CMS, re-upload the image through the CMS media picker, and click **Publish**. | 1. Confirm the image file exists in `public/uploads/` on the `main` branch.<br>2. Ensure image filename has no forbidden characters or broken relative paths (must start with `/uploads/`). |
| **Clicking FAQ Button on Indonesian Page Swaps to English** | None (Template bug). Report to developer. | Update line 463 in [src/components/pages/HomePage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/HomePage.astro#L463) to use `contactUrl` instead of hardcoded `"/contact"`. |

---

## 8. Security and Access Ownership

### Access Control Matrix
* **Domain & DNS Management:** Managed in the domain registrar and Cloudflare DNS dashboard. Apex and `www` DNS records point to Cloudflare Pages.
* **Static Hosting & Edge Network:** Cloudflare Pages project `web-compro`.
* **Inquiry Backend & Database:** Cloudflare Worker `inquiry-worker` bound to Cloudflare D1 database.
* **Email Transmission:** Resend API account sending customer quote inquiries to business sales representatives (`sales@fiber-raceway.com`).
* **Source Repository:** GitHub repository `fiberDuct/company-profile`.

### Access Recovery & Key Handover Protocol
1. **GitHub Repository Access:** The authoritative Git owner must retain administrative ownership. All developers and content managers should be assigned distinct named accounts with Least Privilege (Write access for CMS editors, Admin for lead engineers).
2. **Cloudflare Account:** Billing, DNS, Worker services, and Turnstile widgets should reside under an official company account (e.g., `fiber.duct.acc@gmail.com`), not personal developer accounts.
3. **Turnstile Bot Security:** Do not expose the Turnstile Secret Key in frontend repositories; the secret key belongs exclusively in the `inquiry-worker` environment. The frontend only consumes the public `turnstileSiteKey`.

---

## 9. Known Limitations, Unverified Behaviors, and Actionable Recommendations

### 9.1 Summary of Verification Status

| Item / Claim | Classification | Evidence Reference |
| :--- | :--- | :--- |
| Astro SSG 30 static pages compilation | **Verified through a live test** | `cmd /c npm run build` executed cleanly in 1.87s producing 30 pages in `dist/`. |
| Multilingual routing (`/`, `/id/`, `/ko/`) | **Verified from source code** | `src/pages/index.astro` and `src/pages/[lang]/*.astro`. |
| Decap CMS collection and field schemas | **Verified from source code** | `public/admin/config.yml` (1,237 lines audited). |
| Contact form Turnstile & anti-spam honeypot | **Verified from source code** | `src/components/QuoteForm.astro` lines 167–248. |
| Production D1 database insertion & email alert | **Inferred but not confirmed** | Documented as operational in `docs/OPERATIONS.md#L40`; requires live backend credentials to test end-to-end. |
| Production Decap OAuth login at live domain | **Requires access or live demonstration** | OAuth proxy is hosted externally at `https://decap-oauth-proxy.fiber-duct-acc.workers.dev`. |
| Legacy root JSON files are dead code | **Verified from source code** | `src/content/settings/*.json` files have zero import references in `src/`. |

---

### 9.2 Actionable Recommendations for Technical Team
1. **Fix Unlocalized FAQ Link:** In [src/components/pages/HomePage.astro#L463](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/HomePage.astro#L463), replace `href="/contact"` with `href={contactUrl}` so that language state is preserved across all locales.
2. **Prune Legacy Root Settings Files:** Delete the 8 orphan JSON files directly under `src/content/settings/*.json` to eliminate developer confusion, as all active code strictly imports from `src/content/settings/{en,id,ko}/*.json`.
3. **Upgrade Blog to Multilingual:** If Korean and Indonesian blog articles are required, create localized subdirectories under `src/content/blog/{en,id,ko}/` and update [src/content.config.ts](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/content.config.ts) and the dynamic routes.
4. **Attach ISO 9001 Certificate PDF:** Upload the official ISO 9001:2015 PDF into `public/certification/` and update `"pdf": "/certification/ISO-9001-Testing-Report.pdf"` in `about.json` across all three languages to enable the download button.
5. **Decouple Hardcoded Headings:** Move inline ternary strings in `PpoPage.astro`, `PcAbsPage.astro`, and `SearchPage.astro` into their respective JSON files so they can be modified by the website owner via Decap CMS without requiring code edits.