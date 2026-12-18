# Projects — Visual & Functional Acceptance

Approved direction: dark plum expressive hero, right-side relevant illustration, project-specific artwork. Do not revert to pastel-heavy character cards or a flat hero.

## Observed problems
- Progress edit is too dense: bar + slider + number + percentage + Save/Cancel + helper text; more than one editor could appear.
- Mobile hero consumes much of the viewport before useful project controls; filter chips get cramped.
- Desktop cards have uneven bottom whitespace, very tiny action labels and inconsistent edit heights.
- Pale lavender still dominates nested edit blocks.

## Default project card
Purposeful visual → status/due date → title (2–3 lines) → ONE read-only progress bar + % → next action → accessible Detail / Ubah progres / Archive. Prefer archived actions in menu and confirmation.

## Editing
- Open only after explicit `Ubah progres`.
- At most ONE active editor across entire page.
- Show percentage and ONE main control (slider OR numeric entry). Numeric input may be optional, but not a duplicate default control.
- Save and Cancel. Changes do not persist before Save; Cancel restores old value, switching editor handles unsaved value.
- Consider popover on desktop, bottom sheet/modal on mobile to avoid disrupting card heights. Avoid duplicate progress bar while editing.
- Where progress is derived from milestones, edit milestones rather than independently overriding a computed value.
- Smooth 180–280ms transition; keyboard and touch accessible.

## Mobile
Compact hero. Show heading, key metrics and a restrained illustration, then search/filters/projects early. One-column cards; horizontally scrollable filter row with intentional affordance. No clipped primary controls. Use 44px minimum touch targets; Kanban must have accessible fallback to change status.

## Testing
Screens at desktop 1440x900, mobile 390x844, tablet 768x1024 in grid/edit/Kanban states. Record edit 75→80→Save→refresh→80 then edit→Cancel→80 and opening another editor. Verify stored data and build. Never merge to main without approval.
