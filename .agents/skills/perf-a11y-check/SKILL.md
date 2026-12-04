---
name: perf-a11y-check
description: Use before marking any REQ done, to verify performance budgets, Core Web Vitals, WCAG 2.2 AA accessibility, and responsive behaviour.
---
# Performance & accessibility gate
Performance (mobile):
- Lighthouse on Home/PDP/Collection preview: Performance >= 85, LCP <= 2.5s, CLS <= 0.1, low TBT (field INP <= 200ms).
- Hero image fetchpriority="high", not lazy; all others lazy with width/height.
- New JS <= 150KB compressed per template; no render-blocking third-party scripts in <head>.
Accessibility:
- axe: 0 critical/serious. Contrast >= 4.5:1 text, 3:1 UI.
- Keyboard: header, variant picker, ATC, sticky ATC, cart drawer (focus trap, Esc closes, focus returns).
- Sticky elements must not obscure focus (2.4.11). Targets >= 24x24px (2.5.8).
- aria-live polite cart announcements; meaningful alt or alt=""; prefers-reduced-motion respected.
Responsive: 360, 390, 768, 1024, 1440px; no horizontal scroll; no console errors.
Record scores and screenshot paths in docs/PROGRESS.md.
