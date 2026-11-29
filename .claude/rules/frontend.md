---
paths:
  - "frontend/**"
---

# Frontend rules (React 19, TypeScript, Vite, Tailwind v4)

The full UI/UX, architecture, naming and accessibility guide is `frontend/AGENTS.md`. Follow it. Key points:

- Feature code goes in `src/features/<feature>/` (`api/`, `components/`, `hooks/`, `models/`, `pages/`, `utils/`). Reuse primitives from `src/shared/ui/`. To create a new feature, follow the `new-feature` skill.
- API calls live in the feature's `api/` module as a class with `return (await axios.<method>(...)).data` methods, exported as `const xService = new XService(); export default xService;`. Server state goes through TanStack Query; forms use React Hook Form. For new endpoint work, follow the `api-integration` skill.
- Use the brand tokens in `src/index.css` (no hard-coded hex colors). Support light and dark themes.
- React practices (component size, custom hooks, memoization): `.claude/rules/react.md`.
- Before delivering a UI change, run the `ui-validator` skill on the changed files.
- Don't present dummy data or unimplemented actions as working.
- Don't add or change dependencies in `package.json` unless asked.
- Don't run `npm run lint`, `npm run build` or the dev server unless asked.

## Visual style: vivid and professional

Aim for a design with personality, not a grey wireframe, and not the generic "AI template" look either.

- **Use color with meaning.** Give each metric, status or section its own accent (indigo, sky, emerald, amber, rose) and use it consistently: a tinted icon tile (`bg-<color>-500/10` + `text-<color>-600`, lighter shades in dark mode), a colored pill, a thin progress bar. Status colors keep their meaning (emerald success, amber warning, rose danger).
- **One hero moment per page.** A page may have one bold element, such as a brand-gradient banner (`from-brand-primary-strong` to `indigo-700`) with white text. Everything else stays calm, so the hero stands out.
- **Decoration must carry information.** Prefer a mini chart, a progress bar, a count or a status over pure ornament.
- **Avoid the generic AI look:** blurred glow blobs, giant faded watermark icons, glassmorphism everywhere, rainbow gradients, gradient text on everything, and cards that scale up on hover. Hover shows itself with border, background or shadow changes instead.
- **Keep it readable.** Color never replaces text, text keeps WCAG AA contrast on tinted and gradient backgrounds (check light and dark), and cards keep a clear hierarchy: one title, one main value, muted supporting text.
