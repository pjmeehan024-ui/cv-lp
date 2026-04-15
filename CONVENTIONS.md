# Design Conventions

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#09090b` | Page background |
| `--bg-secondary` | `#141416` | Alternate section background, stat blocks |
| `--bg-surface` | `rgba(255,255,255,0.03)` | Glassmorphism card fill |
| `--text-primary` | `#fafafa` | Headings, high-emphasis body text |
| `--text-secondary` | `#71717a` | Body copy, labels, muted text |
| `--accent` | `#3b82f6` | CTA buttons, links, highlights, icons |
| `--accent-hover` | `#60a5fa` | Hover state for accent elements |
| `--accent-glow` | `rgba(59,130,246,0.15)` | Card hover glow, button shadow |
| `--border` | `rgba(255,255,255,0.06)` | Card borders, dividers, nav borders |

---

## Typography Scale

| Role | Family | Size | Weight | Line Height |
|------|--------|------|--------|-------------|
| Display / Hero | Clash Display | clamp(3.2rem, 7.5vw, 6.5rem) | 800 | 1.0 |
| Section Title | Clash Display | clamp(2rem, 4vw, 3rem) | 700 | 1.1 |
| Heading h3 | Clash Display | 1.1rem | 600 | 1.1 |
| Body | IBM Plex Sans | 17px (1rem = 17px) | 400 | 1.65 |
| Body large | IBM Plex Sans | clamp(1rem, 1.8vw, 1.2rem) | 400 | 1.6 |
| Label / Eyebrow | JetBrains Mono | 0.75rem | 500 | — |
| Stat number | JetBrains Mono | clamp(2rem, 4vw, 3.2rem) | 800 | 1 |
| Mono small | JetBrains Mono | 0.7–0.8rem | 500–700 | — |

---

## Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--section-py` | `clamp(80px, 10vw, 140px)` | Vertical padding for all sections |
| `--section-py` (mobile) | `72px` | Vertical padding on screens ≤ 768px |
| `--wrap` | `min(1200px, 100% - 48px)` | Max-width content container |
| `--wrap` (mobile) | `min(100%, 100% - 32px)` | Content container on mobile |
| Nav height | `64px` | Fixed nav bar height |
| Card border-radius | `12px` | Glass cards |
| Pill border-radius | `100px` | Buttons, tech pills, CTA |
| Gap — stats grid | `1px` | Between stat blocks (border illusion) |
| Gap — receipts grid | `20px` | Between receipt cards |
| Gap — logo grid | `48px` (28px mobile) | Between client logos |

---

## Component Patterns

### Buttons

**Primary (`.btn-primary` / `.nav-cta`):** Solid `--accent` fill, `100px` border-radius, white text. On hover: `--accent-hover` background, `translateY(-2px)`, blue box-shadow glow.

**Ghost (`.btn-ghost`):** No background, `--text-secondary` color, flex row with icon gap. On hover: `--text-primary`.

### Cards

**Glass card (`.glass-card`):** `rgba(255,255,255,0.03)` background, `1px solid --border`, `12px` border-radius, `backdrop-filter: blur(12px)`. On hover: border shifts to `--accent-glow`, `box-shadow: 0 0 24px --accent-glow`, `translateY(-4px)`.

**Receipt card (`.receipt-card`):** Extends `.glass-card`. Top image with `4/3` aspect ratio, bottom meta row with mono percentage stat in `--accent`.

**Stat block (`.stat-block`):** `--bg-secondary` fill, inside a grid separated by `1px` gaps (border illusion). Mono large number + uppercase muted label.

### Section Layout

All sections use `.wrap` for a centered `min(1200px, 100% - 48px)` container. Sections alternate between `--bg-primary` (default) and `.section-alt` (`--bg-secondary`). Section headers follow a two-line pattern: `.section-label` (mono uppercase accent) then `.section-title` (Clash Display, large).

### Scroll Reveal

Elements with class `.r` start `opacity: 0; transform: translateY(24px)` and transition to `.v` (visible) when entering the viewport. Stagger delay via CSS custom property `--d` (e.g., `style="--d:100ms"`).

### Navigation

Fixed `#nav` at `z-index: 100`, transparent by default. Adds class `.scrolled` on scroll: `rgba(9,9,11,0.85)` background with `backdrop-filter: blur(16px)` and visible bottom border. Nav links show an underline slide-in on hover. Mobile: links hidden, `#hamburger` shown, `#mobile-menu` slides in below nav.
