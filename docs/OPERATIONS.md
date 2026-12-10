# Operational Documentation: Fiber Duct Website (`web_compro`)

This document provides operational guidelines, architecture details, configuration instructions, and troubleshooting procedures for the Fiber Duct company profile website repository (`web_compro`).

---

## 1. System Architecture & Form Overview

### Architectural Separation
* **`web_compro` (This Repository):** Static website built with [Astro](https://astro.build). Contains the public pages, multi-language routing (`/`, `/id/`, `/ko/`), Decap CMS admin, and the interactive Inquiry / Quote Form component ([src/components/QuoteForm.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro)).
* **`inquiry-worker` (Standalone Microservice):** Cloudflare Worker handling API requests at `POST /api/inquiries`. Manages server-side Turnstile verification, rate limiting, D1 database persistence, and email dispatch via Resend.
* **`decap-proxy` (Standalone Microservice):** Cloudflare Worker handling GitHub OAuth for the Decap CMS administrative interface at `/admin/`.

```
┌─────────────────────────────────────────────────────────────────┐
│ Browser Client (web_compro)                                     │
│                                                                 │
│ 1. User fills quote form on /contact/, /id/contact/, etc.       │
│ 2. Cloudflare Turnstile generates token (cf-turnstile-response) │
│ 3. Client captures inputs, executes honeypot check, and sends   │
│    POST (Content-Type: application/json)                        │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                                 │ HTTPS POST /api/inquiries
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│ Cloudflare Worker (inquiry-worker)                              │
│                                                                 │
│ • Validates CORS origin against allowlist                       │
│ • Checks Honeypot trap (_gotcha_honey)                          │
│ • Validates Turnstile token with Cloudflare siteverify API      │
│ • Enforces D1-backed rate limiting                              │
│ • Persists inquiry to Cloudflare D1 database                    │
│ • Sends notification email via Resend API                       │
│ • Returns 201 Created JSON response                             │
└─────────────────────────────────────────────────────────────────┘
```

> [!NOTE]
> **Verification Status:** Production D1 database insertion and email notifications via Resend have been verified in the production environment based on the project owner's report.

---

## 2. Contact Form Implementation (`QuoteForm.astro`)

The primary component is located at [src/components/QuoteForm.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro). It is embedded directly in [ContactPage.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/pages/ContactPage.astro) across all three supported locales (`en`, `id`, `ko`).

### Required Form Fields
The form collects and submits the following required customer fields:
* `name`: Customer full name (`<input type="text" name="name" required />`)
* `email`: Business email address (`<input type="email" name="email" required />`)
* `company`: Company name (`<input type="text" name="company" required />`)
* `country`: Country or region (`<input type="text" name="country" required />`)
* `message`: Project details, requirements, or inquiry message (`<textarea name="message" required></textarea>`)

### Metadata & Security Fields Automatically Included
* `cf-turnstile-response`: Turnstile verification token string.
* `_gotcha_honey`: Anti-spam honeypot field. Invisible to human users (`position: absolute; left: -9999px;`). If a bot populates this field, the script silently displays a success confirmation and resets the form without making any network call.
* `language`: Active page language code (`en`, `id`, or `ko`).
* `source_page`: Client URL pathname at submission time (e.g., `/contact/` or `/id/contact/`).
* `source_url`: Full browser URL (`window.location.href`).
* `timestamp`: Client-side ISO 8601 timestamp string (`new Date().toISOString()`).

### JSON Submission Payload Example
```json
{
  "name": "Alex Mercer",
  "email": "alex@enterprise-datacenter.com",
  "company": "Enterprise Data Center LLC",
  "country": "Singapore",
  "message": "Requesting quotation for 240m of 120mm PPO fiber raceway channels with mounting brackets.",
  "_gotcha_honey": "",
  "cf-turnstile-response": "0.4c8K...token...",
  "language": "en",
  "source_page": "/contact/",
  "source_url": "https://example.com/contact/",
  "timestamp": "2026-10-27T08:09:29.000Z"
}
```

### Client-Side Validation & Interaction States
1. **HTML5 Native Validation:** The browser validates required fields and email formatting prior to the submit handler execution.
2. **Duplicate Submission Prevention:** An internal `__isSubmitting` flag and disabled state on `<button type="submit">` prevent double submissions or rapid multi-clicks while the request is in flight.
3. **Loading Feedback:** While the request is processing, the submit button text switches to a localized loading label (e.g., `"Sending Request..."` / `"Mengirim Permintaan..."` / `"전송 중..."`).
4. **Success Feedback:** Displays a green status banner (`.form-status-msg.status-success`) with localized confirmation text from `contact.json`. The form fields are reset, and the Turnstile widget is refreshed via `window.turnstile.reset()`.
5. **Error Handling:** If the network request fails, returns a non-2xx status code, or returns a JSON body with `success: false`, a red alert banner (`.form-status-msg.status-error`) is displayed, and the submit button is re-enabled for another attempt.

### Cloudflare Turnstile Integration
* **Widget Markup:** Renders automatically when `turnstileSiteKey` is resolved:
  ```html
  <div class="turnstile-wrapper">
    <div class="cf-turnstile" data-sitekey="0x4AAAAAAFnxGmo7Dl9rYYRw" data-theme="light"></div>
  </div>
  ```
* **Script Loader:** Conditionally injects `https://challenges.cloudflare.com/turnstile/v0/api.js` with `async defer`.
* **Site Key Storage:** Configured in `src/content/settings/{en,id,ko}/contact.json` under `form.turnstile_site_key`.
* **Token Extraction:** Evaluates `FormData`, falls back to checking `input[name="cf-turnstile-response"]`, or queries `window.turnstile.getResponse()` to guarantee token capture.

---

## 3. Environment Variables & Endpoint Configuration

### The `PUBLIC_INQUIRY_ENDPOINT` Variable
Astro uses the `PUBLIC_` prefix to expose environment variables to client-side scripts.
* **Variable Name:** `PUBLIC_INQUIRY_ENDPOINT`
* **Default Local Value:** `http://127.0.0.1:8787/api/inquiries`
* **Production Value:** `https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries`

### Development vs. Production Safety Guards
In [QuoteForm.astro](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/src/components/QuoteForm.astro#L124-L146), build-time verification strictly prevents localhost or empty endpoints from leaking into production builds:

```typescript
const isProduction = import.meta.env.PROD;
const configuredEndpoint =
  propEndpointUrl ||
  import.meta.env.PUBLIC_INQUIRY_ENDPOINT ||
  formSettings.endpoint_url;

let endpointUrl = configuredEndpoint;

if (isProduction) {
  if (!endpointUrl || endpointUrl.trim() === '') {
    throw new Error(
      '[QuoteForm] Production build failed: PUBLIC_INQUIRY_ENDPOINT is missing or empty. ' +
      'Production builds cannot fall back to localhost. ' +
      'Please configure PUBLIC_INQUIRY_ENDPOINT=https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries'
    );
  }
  if (endpointUrl.includes('localhost') || endpointUrl.includes('127.0.0.1')) {
    throw new Error(
      `[QuoteForm] Production build failed: PUBLIC_INQUIRY_ENDPOINT is set to a local development address ("${endpointUrl}"). ` +
      'Production builds must use the production Worker endpoint.'
    );
  }
} else {
  // Local development fallback
  endpointUrl = endpointUrl || 'http://127.0.0.1:8787/api/inquiries';
}
```

### Configuring for Cloudflare Pages (Production)
Astro compiles static HTML files during the build phase. Therefore, `PUBLIC_INQUIRY_ENDPOINT` must be defined in the build environment before the build starts:

1. Log into the **Cloudflare Dashboard**.
2. Navigate to **Workers & Pages** > Select the **`web-compro`** Pages project.
3. Go to **Settings** > **Environment variables**.
4. In the **Production** section, add or update:
   * **Variable name:** `PUBLIC_INQUIRY_ENDPOINT`
   * **Value:** `https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries`
5. Save changes.
6. Trigger a new build deployment (or push a commit) so the static pages are regenerated with the production endpoint.

> [!WARNING]
> Updating environment variables in the Cloudflare Pages dashboard **does not retroactively alter existing deployed static assets**. You must trigger a deployment or rebuild for the new endpoint to be embedded into HTML files.

---

## 4. Local Development & Verification

### Local Environment Setup
1. Keep local environment files out of Git. Both `.env` and `.env.production` are included in [.gitignore](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/.gitignore).
2. Inspect [.env.example](file:///c:/Users/ZakiZ/Documents/01_projects/static_project/web_compro/.env.example) for reference settings.
3. For local development, create a `.env` file:
   ```env
   PUBLIC_INQUIRY_ENDPOINT=http://127.0.0.1:8787/api/inquiries
   ```

### Starting the Local Development Server
```bash
npm run dev
```
The site runs at `http://localhost:4321`.

### Running Local Static Build Verification
To verify that Astro successfully builds all pages and validates endpoint safety:

```powershell
cmd /c npm run build
```

Expected output:
```text
▶ astro build
✓ Synced content
✓ Generating static routes
✓ 30 page(s) built in <time>
Complete!
```

### Verifying Built Assets Locally
After running the build, inspect the compiled HTML in `dist/contact/index.html` to confirm the endpoint attribute:

```powershell
Get-Content dist\contact\index.html | Select-String 'data-endpoint='
```

* In local development builds with default `.env`: `data-endpoint="http://127.0.0.1:8787/api/inquiries"`
* In production builds: `data-endpoint="https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries"`

### End-to-End Local Testing With `inquiry-worker`
1. In a separate terminal, navigate to the `inquiry-worker` directory and start Wrangler:
   ```bash
   cd ../inquiry-worker
   npm run dev
   ```
   *(Listening on `http://127.0.0.1:8787`)*
2. In the `web_compro` directory, run:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:4321/contact/` in your browser.
4. Fill in the required fields and submit the form.
5. In the `inquiry-worker` console, verify that the `POST /api/inquiries` request was received and processed with `201 Created`.

---

## 5. Post-Deployment Verification of Live Endpoint

After deploying the website to Cloudflare Pages, verify the live integration:

1. **Check Live HTML Source:**
   Open `https://<your-production-domain>/contact/` in your browser. View the page source (or inspect DOM) and locate the form element:
   ```html
   <form class="elementor-form js-quote-form" data-endpoint="https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries" ...>
   ```
   Confirm `data-endpoint` points to the production Worker URL, **not** `localhost` or an empty string.

2. **Submit a Production Test Inquiry:**
   * Open Browser DevTools (`F12`) > **Network** tab > filter by `Fetch/XHR`.
   * Fill out the form with valid test data.
   * Complete the Turnstile challenge and click **Submit Quote Request**.
   * Verify the outgoing request:
     * **URL:** `https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries`
     * **Method:** `POST`
     * **Request Headers:** `Content-Type: application/json`
     * **Status:** `201 Created`
     * **Response Body:** `{"success":true,"message":"Inquiry submitted successfully",...}`
   * Confirm the green on-page success message appears and the form fields reset.

---

## 6. Troubleshooting Guide

### 1. Form Submission Fails with Generic Error Message
* **Symptom:** Red error banner appears on submission; console shows `TypeError: Failed to fetch` or `Server returned status 500`.
* **Root Causes:**
  1. The Worker endpoint is offline or unreachable.
  2. The Worker threw an unhandled exception (e.g., missing D1 binding or missing Resend API key).
* **Action:** Check Cloudflare Worker real-time logs via `npx wrangler tail` or the Cloudflare dashboard to inspect Worker error traces.

### 2. CORS Error (`Access-Control-Allow-Origin` Missing)
* **Symptom:** Browser console outputs:
  ```text
  Access to fetch at 'https://inquiry-worker...' from origin 'https://fiber-duct.com' 
  has been blocked by CORS policy: Response to preflight request doesn't pass access control check.
  ```
* **Root Cause:** The production website origin is not included in the Worker's `ALLOWED_ORIGINS` configuration.
* **Action:**
  * Open `inquiry-worker/wrangler.toml` or Cloudflare Worker dashboard environment variables.
  * Ensure `ALLOWED_ORIGINS` includes the exact production domain (with `https://`), including both apex and `www` if applicable (e.g., `https://fiber-duct.com,https://www.fiber-duct.com`).
  * Note: Do not add trailing slashes to origins.

### 3. Turnstile Verification Failure
* **Symptom:** Submission returns HTTP `403 Forbidden` with `{ "success": false, "error": "Cloudflare Turnstile verification failed" }`.
* **Root Causes:**
  1. The client-side Turnstile Site Key does not match the server-side Secret Key in the Worker.
  2. The production domain is not registered in the Cloudflare Turnstile dashboard under authorized hostnames.
* **Action:**
  * Go to **Cloudflare Dashboard** > **Turnstile** > Select widget.
  * Check **Allowed Domains** and confirm your domain (and `localhost` for local dev) is present.
  * Confirm that `form.turnstile_site_key` in `src/content/settings/{en,id,ko}/contact.json` matches the Site Key shown in the dashboard.

### 4. Stale Production Deployment / Form Submits to Old URL
* **Symptom:** Deployed site still posts to an outdated endpoint or shows empty `data-endpoint`.
* **Root Cause:** Environment variables in Cloudflare Pages were added after the build ran, or Cloudflare Pages cache served a previous build.
* **Action:**
  * In the Cloudflare Pages dashboard, go to **Deployments** > Click the three dots on the latest deployment > Click **Retry deployment**.
  * Purge Cloudflare cache if necessary (**Cloudflare Dashboard** > **Caching** > **Purge Everything**).

### 5. Production Build Error in CI/CD
* **Symptom:** Cloudflare Pages build logs show:
  ```text
  [QuoteForm] Production build failed: PUBLIC_INQUIRY_ENDPOINT is missing or empty.
  ```
* **Root Cause:** The Pages environment does not have `PUBLIC_INQUIRY_ENDPOINT` set for the Production environment.
* **Action:** Add `PUBLIC_INQUIRY_ENDPOINT=https://inquiry-worker.fiber-duct-acc.workers.dev/api/inquiries` in Cloudflare Pages Settings > Environment variables.

---

## 7. Production Deployment Checklist

Before and during production deployment, verify each step:

- [ ] **Git Working Tree Clean:** No stray testing files, local `.env` files, or uncommitted changes.
- [ ] **Local Build Passes:** Executed `npm run build` cleanly with zero errors.
- [ ] **Pages Environment Variables Configured:** `PUBLIC_INQUIRY_ENDPOINT` is set in Cloudflare Pages under Production.
- [ ] **Worker Running & Verified:** `inquiry-worker` is deployed to Cloudflare, with D1 migrations applied and verified.
- [ ] **CORS Allowlist Updated:** The production website origin is present in `inquiry-worker`'s `ALLOWED_ORIGINS`.
- [ ] **Turnstile Domains Whitelisted:** Cloudflare Turnstile widget has the production hostname added under Allowed Domains.
- [ ] **Post-Deploy Form Submission Test:** Completed a live test submission on `/contact/` and confirmed HTTP 201 Created in DevTools.
- [ ] **Delivery Confirmed:** Verified that the test inquiry record is stored in D1 and the notification email was delivered via Resend.

---

## 8. Related Repositories & References
* **Worker Documentation:** Refer to `../inquiry-worker/README.md` for details on database migrations, Resend email configuration, and rate limiting rules.
* **Decap Proxy Documentation:** Refer to `../decap-proxy/` for GitHub OAuth settings and `/admin/` CMS management.
