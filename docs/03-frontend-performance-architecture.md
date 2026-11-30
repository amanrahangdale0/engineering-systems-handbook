# 03. Frontend Performance & Rendering Architecture

## 1. Modern Web Rendering Strategies

| Strategy | Where HTML Renders | TTFB | SEO | Ideal Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **CSR** (Client-Side) | Browser via JS bundle | Fast shell, slow data | Weak | Authenticated dashboards, SaaS tools |
| **SSR** (Server-Side) | Server per request | Moderate | Strong | Dynamic personalized pages, feeds |
| **SSG** (Static Site) | Build time (CDN) | Fastest | Strong | Blogs, documentation, landing pages |
| **ISR** (Incremental Static) | Build + background regen | Fastest | Strong | E-commerce catalogs, news portals |

---

## 2. Core Web Vitals Benchmarks (Google Web.dev)

| Metric | Measures | Good | Needs Improvement | Poor |
| :--- | :--- | :--- | :--- | :--- |
| **LCP** (Largest Contentful Paint) | Loading speed | `<= 2.5s` | `2.5s - 4.0s` | `> 4.0s` |
| **INP** (Interaction to Next Paint) | Interactivity | `<= 200ms` | `200ms - 500ms` | `> 500ms` |
| **CLS** (Cumulative Layout Shift) | Visual stability | `<= 0.1` | `0.1 - 0.25` | `> 0.25` |

---

## 3. Critical Rendering Path Optimization

1. **Eliminate Render-Blocking Resources:** Load non-critical scripts with `defer` or `async`. Inline critical above-the-fold CSS.
2. **Optimize LCP Assets:** Preload hero images (`<link rel="preload" as="image" fetchpriority="high">`), serve AVIF/WebP formats, and never lazy-load the LCP image.
3. **Prevent CLS:** Always specify explicit `width` and `height` (or CSS `aspect-ratio`) on images, videos, and dynamic ad/embed containers.
4. **Code Splitting:** Split routes and heavy third-party libraries (charts, editors, 3D engines) using dynamic `import()`.

---

## 4. State Architecture Principles (React / Modern UI)

- **Server State != Client State:** Use dedicated server-state libraries (TanStack Query / SWR) for caching, deduplication, and background revalidation instead of stuffing API responses into global Redux/Zustand stores.
- **Derive Instead of Sync:** Avoid `useEffect` to sync derived values. Compute derived state during render or wrap expensive calculations in `useMemo`.
- **Colocate State:** Keep state as close to the leaf components that need it as possible to minimize unnecessary reconciliation subtrees.
