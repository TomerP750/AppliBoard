---
paths:
  - "frontend/**"
---

# Frontend rules (React 19, TypeScript, Vite, Tailwind v4)

- Feature code goes in `src/features/<feature>/` (`api/`, `components/`, `hooks/`, `models/`, `pages/`, `utils/`). Reuse primitives from `src/shared/ui/`. To create a new feature, follow the `new-feature` skill.
- API calls live in the feature's `api/` module as a class with `return (await axios.<method>(...)).data` methods, exported as `const xService = new XService(); export default xService;`. Server state goes through TanStack Query; forms use React Hook Form. For new endpoint work, follow the `api-integration` skill.
- Use the brand tokens in `src/index.css` (no hard-coded hex colors). Support light and dark themes.
- React practices (component size, custom hooks, memoization): `.claude/rules/react.md`.
- Before delivering a UI change, run the `ui-validator` skill on the changed files.
- Don't present dummy data or unimplemented actions as working.
- Don't add or change dependencies in `package.json` unless asked.
- Don't run `npm run lint`, `npm run build` or the dev server unless asked.

## Naming

- `PascalCase` for components and types, `camelCase` for functions and variables, `use` prefix for hooks.
- Components are named after their purpose: `ApplicationStatusFilter`, `CvUploadCard`, `DeleteApplicationDialog`.
- Handlers defined in a component are `handleXxx` (`handleCvUpload`, `handleSaveApplication`); callback props are `onXxx` (`onApplicationSelect`).
- Follow the neighboring folder and export conventions. Don't rename existing files just to match these.

## UX

- Start from the user's task: each screen has a clear title, a logical reading order and one visually dominant primary action. Secondary actions are quieter.
- Let the content pick the layout: tables to compare records, lists to scan activity, grouped forms for input. Use a card only when it groups related content.
- Copy is short and specific to AppliBoard. Buttons name the action ("Save application", "Upload CV", not "Submit"). No generic slogans or filler text.
- Important actions don't depend on hover. When an action can't proceed, say why and what to do next.

## States and feedback

- Handle loading, empty, error, success and disabled states where they apply. Loading, "no data" and "request failed" look different; a failed request never leaves a spinner running.
- Empty states say what's missing and offer the next action. "No applications yet" is different from "no matching results".
- Prevent double submits and keep a meaningful button label while submitting.
- Show form errors inline next to the field and keep what the user typed after a failed request. A toast can add to an error message but never replaces it.
- Destructive actions ask for confirmation and say what will happen.

## Responsive layout and accessibility (WCAG AA)

- Design for narrow screens first, and check around 320px, 768px and 1280px with long titles, long values and browser zoom. Nothing is clipped and there's no unintended horizontal scrolling.
- Primary touch controls, icon buttons included, are about 44×44px.
- Use semantic landmarks and native controls, one `h1` per page and a logical heading order. Buttons are for actions, links for navigation.
- Every input has a visible label; every icon-only control has an accessible name. Field errors and hints are connected to their input (`aria-describedby`).
- Focus is always visible. Menus and dialogs work with the keyboard: Escape closes them, and focus moves in and is restored on close.
- Contrast: at least 4.5:1 for normal text, 3:1 for large text and for essential control borders and indicators. Color never carries meaning alone.
- Charts have readable labels and a text summary or the data in another form when needed.
- Respect `prefers-reduced-motion`. Animation is short and never delays interaction.

## Gradient titles

Gradient text is only for a prominent page or hero title, never for body text, labels, errors or status. Keep it static, check every part of it against the real background in both themes, and always add a forced-colors fallback:

```tsx
<span className="bg-linear-to-r from-indigo-700 to-sky-700 bg-clip-text text-transparent dark:from-indigo-300 dark:to-sky-300 forced-colors:bg-none forced-colors:text-[CanvasText]">
  Prepare for your next opportunity
</span>
```

## Visual style: vivid and professional

Aim for a design with personality, not a grey wireframe, and not the generic "AI template" look either.

- **Use color with meaning.** Pick metric and section accents from the brand hues (indigo, sky, emerald) and use them consistently: a tinted icon tile (`bg-brand-primary/10` + `text-brand-primary-strong`, or `bg-brand-secondary/10` / `bg-brand-accent/10` with `text-sky-700` / `text-emerald-700`, lighter shades in dark mode), a colored pill, a thin progress bar. With more than three metrics, reuse a hue or use a neutral zinc tile.
- **Status colors keep their meaning:** emerald success, amber warning, rose danger. Never use amber or rose as a metric or section accent, because users read them as a warning or an error. Emerald is both a brand accent and the success color, so don't use it as the accent of a metric with a negative meaning (such as rejections).
- **One hero moment per page.** A page may have one bold element, such as a brand-gradient banner (`from-brand-primary-strong` to `indigo-700`) with white text. Everything else stays calm, so the hero stands out.
- **Decoration must carry information.** Prefer a mini chart, a progress bar, a count or a status over pure ornament.
- **Avoid the generic AI look:** blurred glow blobs, giant faded watermark icons, glassmorphism everywhere, rainbow gradients, gradient text on everything, and cards that scale up on hover. Hover shows itself with border, background or shadow changes instead.
- **Keep it readable.** Color never replaces text, text keeps WCAG AA contrast on tinted and gradient backgrounds (check light and dark), and cards keep a clear hierarchy: one title, one main value, muted supporting text.
