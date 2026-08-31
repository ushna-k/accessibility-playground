# Accessibility Component Comparison

## What I built
I manually built three React + TypeScript components from scratch in the project root under `playground/`: `Modal`, `Tabs`, and `Disclosure`. The goal was to implement the required WAI-ARIA patterns and keyboard behavior without using a component library. For the modal, I implemented focus trapping, initial focus placement, Escape handling, and focus restoration. For the tabs, I implemented roving tabindex and key handling for ArrowLeft, ArrowRight, Home, and End. For the disclosure, I used a native button with `aria-expanded` and `aria-controls` so that the browser’s default keyboard behavior handled Enter and Space activation.

## What shadcn handled that I missed

### 1. Focus management
My `Modal` component manually tracks the previously focused element and restores it when the dialog closes. It also sets focus to the first interactive element or the dialog itself when opened, and it traps Tab and Shift+Tab using custom logic in `playground/Modal.tsx`. This was a good learning exercise and it met the assignment requirements, but it is still a custom implementation of complex focus behavior.

The shadcn-generated `Dialog` wraps the Base UI dialog primitive. The generated wrapper in `@/components/ui/dialog.tsx` is intentionally thin; it exposes `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, and `DialogClose`, while the actual focus trap, Escape handling, focus restoration, and dismissal semantics are delegated to the underlying Base UI dialog primitive. Delegating this logic to a tested primitive is more robust because it centralizes the edge-case handling in a reusable implementation rather than requiring each project to re-create it manually.

This difference affects focus management, Escape behavior, and accessibility reliability.

### 2. Portal and overlay architecture
My `Modal` uses a fixed full-screen overlay and renders the dialog as a sibling element within the same component tree. It also locks page scrolling with `document.body.style.overflow` during open state. This was enough for the assignment, but it is still a simplified approach for a single component.

The shadcn-generated `Dialog` uses `DialogPortal` and `DialogOverlay` from the underlying Base UI dialog primitive. This means the modal content is rendered in a portal above the page content, and the overlay is treated as a distinct layer. That pattern is more reliable in complex layouts because it reduces interference with page layout, stacking context, and z-index issues.

This difference affects portal behavior, layering, and application-level integration.

### 3. Keyboard and accessibility behavior
My `Tabs` component manually implements roving tabindex in `playground/Tabs.tsx`. It sets the active tab to `tabIndex={0}` and inactive tabs to `tabIndex={-1}` while also handling `ArrowLeft`, `ArrowRight`, `Home`, and `End` via custom key handlers. Enter and Space also trigger an active-tab update in the current implementation.

The shadcn-generated `Tabs` wraps the Base UI tabs primitive. The generated wrapper in `@/components/ui/tabs.tsx` exposes `Tabs`, `TabsList`, `TabsTrigger`, and `TabsContent`, but the actual keyboard interaction and tab accessibility logic live in the underlying Base UI primitive. That means the keyboard behavior is standardized and reused instead of being reimplemented each time.

This difference affects keyboard navigation, tab semantics, and maintainability.

### 4. Component composition
My `Modal` and `Tabs` components are largely self-contained. They render the complete structure directly from their props and internal state, which made them easier to implement for the assignment but also made them less reusable as part of a broader component system.

The shadcn-generated components are split into reusable primitives such as `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogClose`, `Tabs`, `TabsList`, `TabsTrigger`, and `TabsContent`. That composition model makes it easier to adapt components to different layouts, styling systems, and application-specific behavior without rewriting the underlying interaction logic. The pattern also makes it straightforward to create a consistent design system around a shared primitive API.

This difference affects composability, styling flexibility, maintainability, and production reuse.

## What I learned
Implementing the components manually forced me to work through the actual accessibility requirements: roving tabindex, focus restoration, dialog labeling, Escape handling, and overlay behavior. That experience was valuable because it made the underlying ARIA patterns and browser behaviors concrete.

Reading the shadcn-generated implementation showed how production UI libraries usually rely on Base UI primitives to centralize complex interaction logic. Instead of rebuilding focus management and keyboard behavior in each component, the library authors package that logic into reusable primitives and expose a composable API around them. This keeps the component authoring pattern cleaner and reduces repeated implementation risk while still allowing the application to apply its own styling and structure.
