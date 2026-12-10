# Project Research & Development (PRD)
## Fiber Duct Company Website

**Document type:** Project Research & Development Plan  
**Status:** Planned / In Progress  
**Primary objective:** Build a professional, secure, maintainable, multilingual company website with minimal operational cost.

---

## 1. Project Overview

The project is a company profile website for Fiber Duct, built using a static website architecture and managed through Decap CMS.

The long-term goal is to develop the website into a maintainable business platform that supports:

- Reliable CI and deployment workflows.
- Complete legal and informational pages.
- A polished, consistent, responsive design.
- Functional product search.
- A Get a Quote form and inquiry management system.
- Indonesian and Korean language support.
- Multi-user website content management with appropriate access controls.

The project should prioritize low cost, security, maintainability, and incremental development rather than introducing unnecessary infrastructure.

## 2. Existing Architecture and Context

### Website
- Framework: Astro / static website architecture.
- Repository: `web_compro`.
- GitHub repository: `fiberDuct/company-profile`.
- CMS: Decap CMS.
- Hosting/build deployment: Cloudflare platform, using GitHub integration.

### OAuth Proxy
- Repository: `decap-proxy`.
- Runtime: Cloudflare Workers.
- Purpose: OAuth proxy for Decap CMS access to a private GitHub repository.
- Production login has been verified successfully.
- Runtime OAuth credentials must be configured under Worker runtime **Settings → Variables and Secrets**, not only under **Build variables and secrets**.

### Current operational characteristics
- Content changes submitted through Decap CMS trigger a GitHub change and website build/deployment.
- The end-to-end save-to-publication process takes approximately one minute.
- This delay is currently considered an acceptable trade-off unless subsequent measurements show a meaningful problem.
- Existing working functionality should be preserved unless a concrete defect is identified.

## 3. Core Principles

1. **Security first:** Protect OAuth credentials, private repositories, customer information, uploaded files, and administrative interfaces.
2. **Minimal cost:** Prefer Cloudflare Free, open-source tools, and existing infrastructure where practical.
3. **Incremental implementation:** Complete and verify one phase before moving to the next.
4. **Evidence-based engineering:** Investigate actual source code, configuration, logs, and test results before proposing changes.
5. **Preserve working systems:** Avoid unnecessary rewrites of working website, CMS, OAuth, and deployment functionality.
6. **No unapproved production changes:** Production deployment, DNS/domain changes, OAuth application changes, and production configuration modifications require explicit separate authorization.
7. **No fabricated verification:** Never claim that tests, builds, security checks, or deployments succeeded unless their results were actually observed.
8. **Maintainability:** Keep business logic, content management, inquiry processing, and authentication responsibilities clearly separated.

## 4. Development Roadmap

### Phase 1 — Fix CI and Establish Reliability

**Priority: Highest**

Objectives:
- Investigate and fix failing GitHub Actions CI workflows.
- Verify the intended test and build commands.
- Ensure CI works reliably with the repository's current configuration.
- Review dependency management and configuration consistency.
- Review existing OAuth proxy security and error handling without unnecessarily rewriting the working implementation.
- Establish a reliable baseline for future changes.

Acceptance criteria:
- The relevant CI workflow completes successfully when actually run.
- Failures are reproducible and their root causes documented.
- No secrets are exposed in source code, logs, test output, or Git history.
- Existing working production authentication remains intact.

### Phase 2 — Complete Essential Pages and Search

Objectives:

**A. Legal and informational pages**
- Implement a Privacy Policy page.
- Implement a Terms and Conditions page.
- Add other legal pages only when appropriate to the company's actual practices and applicable requirements.
- Ensure footer and navigation links point to the correct pages.
- Avoid publishing unsupported or invented legal claims.

**B. Functional website search**
- Investigate the existing search button and its current destination.
- Remove the dummy-site destination.
- Implement a functional search experience for relevant website content, products, or categories.
- Ensure results link to real pages and existing content.
- Support responsive layouts, empty results, and no-match states.
- Keep search compatible with the static-site architecture and multilingual roadmap.
- Prefer a lightweight client-side or build-time search solution before introducing a paid search service.

Acceptance criteria:
- Legal links resolve to real, reviewed pages.
- Search does not redirect to a dummy site.
- Search results are relevant to actual published content.
- Search works on desktop and mobile.
- No unnecessary paid service is introduced.

### Phase 3 — Design and UX Refinement

**Priority: Visual quality before backend expansion**

Objectives:
- Audit the current website's visual consistency and usability.
- Improve typography, spacing, alignment, hierarchy, navigation, buttons, forms, and responsive behavior.
- Replace dummy images and placeholders with appropriate company/product imagery.
- Improve product presentation and calls to action.
- Review mobile, tablet, and desktop layouts.
- Ensure accessibility basics, including semantic markup, keyboard navigation, readable contrast, and meaningful image alternatives.
- Establish reusable design patterns rather than applying unrelated one-off fixes.

Acceptance criteria:
- Core pages have a consistent visual language.
- No unintended dummy images or placeholder destinations remain in completed areas.
- Important content and actions are usable on mobile.
- Existing website functionality is not broken by visual changes.
- Images and assets are appropriately optimized.

### Phase 4 — Get a Quote and Inquiry Management

**Priority: Business functionality**

Objectives:
- Build a public Get a Quote form.
- Collect relevant customer and project information.
- Validate and normalize input on the server.
- Implement spam and abuse protection.
- Provide reliable submission feedback.
- Send notifications to the appropriate company email address.
- Store inquiries in a database for future review and follow-up.
- Design the system so it can later support an internal inquiry dashboard.

Initial architecture under consideration:
- Astro website for the public form.
- Cloudflare Worker for API endpoints, validation, and server-side processing.
- Cloudflare D1 for structured inquiry data.
- Cloudflare R2 or another suitable private object-storage solution for uploaded files, if required.
- An email delivery provider selected after evaluating cost, reliability, and security.

Potential inquiry fields:
- Customer name.
- Company name.
- Email and other necessary contact information.
- Product/category.
- Quantity and technical requirements.
- Project notes.
- Submission timestamp.
- Inquiry status.
- Attachment references, when applicable.

Potential inquiry statuses:
- New.
- In Review.
- Quoted.
- Won.
- Lost.

Security requirements:
- Never store inquiry data in public website files or Git.
- Validate requests server-side.
- Protect administrative endpoints.
- Restrict access to customer information.
- Restrict file type and size and validate uploaded files.
- Apply appropriate retention and deletion policies.
- Avoid collecting unnecessary personal information.

Acceptance criteria:
- Valid inquiries can be submitted and stored.
- Invalid submissions are handled safely.
- Notifications work as intended.
- Inquiry data remains available independently of static website rebuilds.
- Administrative access is not exposed to unauthenticated visitors.

Note: This phase initially covers the public form and reliable inquiry collection. A full internal dashboard can be implemented incrementally.

### Phase 5 — Indonesian and Korean Localization

Objectives:
- Add Indonesian and Korean language support.
- Establish consistent URL conventions for each language.
- Implement language switching and localized navigation.
- Integrate translations with Decap CMS.
- Determine a manageable content model for translations.
- Localize page content, product information, search, forms, validation messages, and legal pages.
- Add appropriate SEO metadata and `hreflang` annotations.
- Define behavior for untranslated or unavailable content.
- Avoid automatically publishing unreviewed machine translations as final business or legal copy.

Acceptance criteria:
- Users can navigate between supported languages.
- Each language serves the intended content.
- CMS editors can maintain translations without corrupting other languages.
- Search returns content appropriate to the selected language.
- Localized metadata and canonical URLs are correct.

### Phase 6 — Multi-User CMS Authentication and Authorization

Objectives:
- Allow more than one authorized person to manage website content.
- Evaluate the limitations of the current GitHub OAuth/Decap CMS architecture.
- Determine whether editors should receive GitHub repository permissions directly or use a more restricted workflow.
- Define roles and permissions before implementation.
- Ensure staff who only manage inquiries do not automatically receive repository write access.

Potential roles:
- Administrator.
- Content Editor.
- Inquiry/Sales Operator.
- Read-only user, where appropriate.

Architecture options to evaluate:
- GitHub organization/team-based permissions and the existing Decap CMS backend.
- A restricted content submission workflow, such as pull requests, if supported by the chosen CMS workflow.
- Alternative authentication or CMS architecture if the current GitHub backend cannot meet the least-privilege requirement.

Acceptance criteria:
- Each user has an identifiable account or approved identity.
- Access can be granted and revoked.
- Authorization is enforced by the relevant backend, not merely by hiding interface elements.
- Inquiry permissions and website content permissions remain separate.
- No staff member receives broader access than necessary.

## 5. Cost and Infrastructure Policy

Prefer existing infrastructure and free/open-source solutions where suitable.

Candidate services:
- Astro: static website framework.
- Decap CMS: Git-based content management.
- GitHub: source control and CI, subject to plan limits.
- Cloudflare Workers: server-side API and OAuth proxy.
- Cloudflare D1: inquiry database.
- Cloudflare R2: private file storage, if required.
- Cloudflare Access: possible administrative access layer, subject to identity and plan requirements.
- Email delivery: evaluate suitable free-tier or low-cost providers.

Before adopting any service:
1. Verify current pricing and free-tier limits.
2. Identify usage limits and overage behavior.
3. Determine whether the service is essential.
4. Evaluate data handling, security, vendor lock-in, and migration options.
5. Document the decision.

A free-tier label must not be treated as a guarantee that the entire solution will remain free under all usage conditions.

## 6. Security Requirements

Security must be considered throughout every phase.

- Never hardcode OAuth secrets, API tokens, passwords, or other credentials.
- Never commit secret values or private customer data.
- Keep runtime bindings separate from build-only variables.
- Validate all untrusted input on the server.
- Apply least-privilege access controls.
- Protect administrative routes and APIs.
- Consider CSRF, XSS, injection, abuse, and rate-limiting risks where applicable.
- Protect uploads and private inquiry data.
- Avoid exposing sensitive values in logs or error responses.
- Keep dependencies updated and investigate security advisories.
- Use HTTPS for production endpoints.
- Ensure authentication and authorization failures fail safely.
- Do not rely on frontend-only role checks.
- Establish backup and recovery procedures for important inquiry data.
- Review privacy and retention requirements before collecting customer information.

## 7. Mandatory Agent Working Rules

Before modifying any repository:

1. Identify the repository and its current branch.
2. Inspect `git status` and `git diff`.
3. Review relevant source code, configuration, tests, CI workflows, and recent changes.
4. Identify existing user changes and preserve them.
5. Do not assume previous work is incomplete without checking.
6. Make focused changes tied to a specific task.
7. Run relevant checks only when authorized and available.
8. Report actual results, limitations, and unverified assumptions.
9. Do not reset, force-push, or overwrite user work.
10. Do not deploy or modify production configuration without separate explicit approval.

Do not read secret-bearing files such as `.dev.vars` unless the user explicitly authorizes it. Never print or reveal secret values.

Do not perform unrelated refactors while fixing a specific issue.

## 8. Current Scope and Deferred Work

Current primary focus:
1. GitHub Actions CI reliability.
2. Legal pages and functional search.
3. Website design and UX refinement.

Subsequent work:
4. Get a Quote and inquiry storage.
5. Indonesian and Korean localization.
6. Multi-user CMS authentication and authorization.

Deferred:
- Full inquiry dashboard and sales workflow.
- Multi-device concurrent editing tests.
- Advanced CRM features.
- Automated quotation generation.
- Additional integrations not required for the current phase.

Deferred work must not be implemented prematurely unless explicitly requested.

## 9. Definition of Done

A phase is complete only when:
- Its objectives and acceptance criteria have been addressed.
- Relevant verification results are documented.
- Security implications have been reviewed.
- No known regression remains unaddressed.
- Documentation is updated where necessary.
- Production changes, if any, have been separately authorized and verified.

## 10. Immediate Next Step

Start with **Phase 1: audit and fix the existing GitHub Actions CI failure**.

Inspect the actual repository and workflow before proposing code changes. Identify the exact failing command or configuration and make the smallest safe correction.

Do not deploy to production as part of this initial audit.
