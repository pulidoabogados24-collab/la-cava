# La Cava Cervecera Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A fast, mobile-first static page where people in Villavicencio order beer delivery from La Cava by WhatsApp or phone, published from a GitHub repo on Vercel.

**Architecture:** Plain HTML/CSS/JS, no build step. Critical content (hero, phones, coverage, legal) is static HTML so it works without JS and is indexable. The catalog lives in `data/catalogo.json` and is rendered by a small ES module (`js/catalogo.js`) that the owner can extend by editing JSON only.

**Tech Stack:** HTML5, CSS, vanilla ES modules, Node `node:test` (no dependencies), GitHub CLI, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-16-la-cava-design.md`

## Global Constraints

- Phones (display): `312 416 8764` and `312 374 4034`. Links: `tel:+573124168764`, `tel:+573123744034`, `https://wa.me/573124168764?text=` + URL-encoded `Hola La Cava, quiero hacer un pedido.`
- Badge text: `DOMICILIO GRATIS`. Coverage: San Jorge, Catumare, La Rochela, Montecarlo.
- Palette: navy `#111D2C`, yellow `#F5B800`, light blue `#8DCBFF`, white `#FFFFFF`. Headings in a condensed uppercase font (Anton, self-hosted or `font-display: swap`), body in Inter/system sans.
- Never invent products, prices, hours, address, reviews or metrics; use the literal marker `PLACEHOLDER` (visible text: "Próximamente") where data is missing.
- Legal copy (exact): `Prohibida la venta de bebidas embriagantes a menores de edad.` and `El exceso de alcohol es perjudicial para la salud.`
- Language: Spanish (es-CO). No frameworks, no runtime dependencies, no animation beyond CSS transitions; respect `prefers-reduced-motion`.
- Mobile-first; must have no horizontal scroll at 320px width.

## Review Focus

- JavaScript disabled: hero, phones, coverage and legal text still visible and links work.
- `localStorage` throws (private mode): age notice still shows and dismissing doesn't crash.
- Empty or missing `catalogo.json`: section shows "Próximamente", never blank or an error.
- Catalog item with `<script>`/quotes in its name: rendered as text, not HTML.
- WhatsApp link with accents/spaces: message correctly URL-encoded.

---

### Task 1: Static page, brand styles and logo

**Files:**
- Create: `index.html`, `css/styles.css`, `assets/logo.svg`, `assets/favicon.svg`, `package.json`
- Test: `tests/page.test.mjs`

**Interfaces:**
- Produces: `index.html` containing elements with ids `inicio`, `cobertura`, `catalogo` (empty `<ul id="catalogo-lista">`), `contacto`; classes `.btn-wa`, `.btn-call`; `package.json` with script `"test": "node --test tests/"`.

- [ ] **Step 1: Write failing tests** in `tests/page.test.mjs` reading `index.html` as text: `test("lists both phones")` asserts both display numbers and both `tel:` hrefs; `test("whatsapp link encoded")` asserts href equals `https://wa.me/573124168764?text=Hola%20La%20Cava%2C%20quiero%20hacer%20un%20pedido.`; `test("coverage lists four barrios")`; `test("legal copy present")` asserts both exact legal sentences; `test("shows DOMICILIO GRATIS")`; `test("no lorem")`.
- [ ] **Step 2: Run** `npm test` — Expected: FAIL (index.html missing).
- [ ] **Step 3: Build `index.html`** with sections in order: hero (logo, "LA CAVA / CERVECERA", badge, two buttons), cobertura, catálogo + horarios (PLACEHOLDER "Próximamente"), contacto, footer with legal copy, plus a fixed floating WhatsApp button. Semantic landmarks, one `<h1>`, `lang="es-CO"`, viewport meta.
- [ ] **Step 4: Write `css/styles.css`** mobile-first with the palette above, 44px minimum touch targets, visible `:focus-visible`, contrast ≥ 4.5:1. **Create `assets/logo.svg`** as a navy circle with yellow ring, crate icon, and text, redrawn as vector from the supplied sticker; favicon is the crate icon.
- [ ] **Step 5: Run** `npm test` — Expected: PASS. Open `index.html` at 360px and 1280px widths; confirm no horizontal scroll.
- [ ] **Step 6: Commit** `git add -A && git commit -m "add static page, styles and logo"`

### Task 2: Catalog module and data

**Files:**
- Create: `js/catalogo.js`, `data/catalogo.json`, `js/main.js`
- Modify: `index.html` (add `<script type="module" src="js/main.js">`)
- Test: `tests/catalogo.test.mjs`

**Interfaces:**
- Produces: `export function renderCatalog(items: Array<{nombre: string, precio?: string, descripcion?: string}>): string` returning an HTML string of `<li>` elements; empty/non-array input returns `<li class="vacio">Próximamente</li>`. All text HTML-escaped.
- `data/catalogo.json` initial content: `[]`.

- [ ] **Step 1: Write failing tests**: `renderCatalog([])` and `renderCatalog(undefined)` contain `Próximamente`; an item named `<script>alert(1)</script>` output contains `&lt;script&gt;` and no `<script`; an item with `precio` shows it, without `precio` shows no "undefined".
- [ ] **Step 2: Run** `npm test` — Expected: FAIL.
- [ ] **Step 3: Implement** `renderCatalog` and an `escapeHtml` helper in `js/catalogo.js`; `js/main.js` fetches `data/catalogo.json`, on any failure uses `[]`, writes the result into `#catalogo-lista`.
- [ ] **Step 4: Run** `npm test` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -am "add catalog renderer and data file"`

### Task 3: Age notice, SEO and legal plumbing

**Files:**
- Create: `js/edad.js`, `robots.txt`, `sitemap.xml`
- Modify: `index.html` (meta, Open Graph, canonical, JSON-LD, notice markup), `js/main.js`, `css/styles.css`
- Test: `tests/seo.test.mjs`, `tests/edad.test.mjs`

**Interfaces:**
- Produces: `export function shouldShowNotice(storage: Storage | undefined): boolean` and `export function dismissNotice(storage: Storage | undefined): void`; both swallow storage exceptions (`shouldShowNotice` returns `true` when storage throws).

- [ ] **Step 1: Write failing tests**: `shouldShowNotice` returns `true` for empty storage, `false` after `dismissNotice`, `true` when a storage stub throws on `getItem`, and `dismissNotice` doesn't throw when `setItem` throws. SEO test: `index.html` has `<title>` containing "Villavicencio", a meta description, `og:title`, canonical link, and a `application/ld+json` block that `JSON.parse`s with `@type` `LiquorStore`, `telephone`, `areaServed` listing the 4 barrios, and no `address`, `openingHours`, `aggregateRating` keys.
- [ ] **Step 2: Run** `npm test` — Expected: FAIL.
- [ ] **Step 3: Implement** `js/edad.js` and wire a dismissible banner ("Esta página promueve bebidas alcohólicas. Solo para mayores de 18 años. [Entendido]") that never blocks content; add meta/OG/JSON-LD; `robots.txt` allows all and references the sitemap; `sitemap.xml` lists the canonical URL (set in Task 4 once the Vercel URL is known).
- [ ] **Step 4: Run** `npm test` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -am "add age notice, SEO and structured data"`

### Task 4: Publish to GitHub and Vercel

**Files:**
- Modify: `sitemap.xml`, `index.html` (canonical URL), create `README.md` (how to add catalog items and hours)

- [ ] **Step 1: Check auth** with `gh auth status`. Expected: logged in. If not, stop and ask the owner to authorize GitHub; do not ask for tokens in chat.
- [ ] **Step 2: Init and push**: `git init -b main` if needed, then `gh repo create la-cava-cervecera --public --source=. --push`. The repo is public by my call (nothing secret in it; Vercel's free plan imports it without friction); the owner can change it later.
- [ ] **Step 3: Create the Vercel project** from that repo using the Vercel tools (framework preset "Other", no build command, output directory `.`), then trigger the first deployment.
- [ ] **Step 4: Verify**: fetch the production URL; Expected: HTTP 200, page contains both phones. Put the real URL in the canonical link and `sitemap.xml`, commit and push, confirm the auto-redeploy.
- [ ] **Step 5: Final manual check** on the live URL at 360px width: both buttons open WhatsApp/dialer, notice dismisses, no console errors.

---

## Self-Review notes

- Spec coverage: identity/palette (T1), pedido en 1 toque (T1), data-driven extension (T2), local SEO + structured data without inventing fields (T3), legal copy + age notice (T1, T3), GitHub + Vercel (T4). Spec said `data/negocio.json`; narrowed to `data/catalogo.json` because contact data stays static for no-JS/SEO reliability (recorded as my call).
- Owner-pending items (prices, hours, address, socials, domain) remain PLACEHOLDER by design.
