# Customer confidence refinements — 30 November 2026

## Scope

Preserved the existing homepage/3D work present at the start of this task. Targeted copy and form changes only; no deployment, remote migration, uploads, real orders or messages.

Changed files:
- `src/features/three/homepage/StudioHomepage.tsx`: direct service description, inspiration CTA, response expectation and quotation/deposit guidance.
- `src/features/three/homepage/CinematicRail.tsx`: distinguish visual inspiration from purchasable stock.
- `src/components/Header.tsx`, `src/components/Footer.tsx`: ready-to-wear coming-soon labels.
- `src/routes/about.tsx`, `src/routes/faqs.tsx`, `src/routes/lookbook.index.tsx`: clarify studio/delivery geography, production versus delivery, inspiration and photograph counts.
- `src/components/CustomOrderForm.tsx`: optional project-purpose field, garment guidance, review and production reassurance.
- `src/lib/custom-order.ts`: project-purpose validation, database mapping, notification and WhatsApp summary fields; legacy item categories still accepted by the API.
- `src/integrations/supabase/types.ts` and `supabase/migrations/20261130000000_custom_order_project_type.sql`: nullable constrained `custom_orders.project_type` column.
- `tests/custom-order.test.mjs`, `tests/custom-order.spec.ts`, `tests/homepage.spec.ts`, `tests/refinement.spec.ts`: purpose compatibility, state retention, output and responsive coverage.

## Release dependency and compatibility

Apply `20261130000000_custom_order_project_type.sql` before deploying the updated submission handler. It is NOT applied remotely. Existing records retain NULL; existing items are not rewritten. Older multi-item requests without projectType default to an empty value. Old Brand uniform / Capsule drop garment values remain accepted by the API but cannot be newly selected in the form. Legacy snake_case submissions are unchanged.

The current admin UI reads commerce `orders`, not `custom_orders`; there is no existing custom-brief admin viewer to update. The new field is available in the database types and studio email. No new admin route was added.

The existing Resend notification pipeline now receives Project purpose through the shared formatter. This also covers recipients using Zoho-hosted mailboxes; there is no separate Zoho integration in the repository. Existing Supabase and Resend configuration remains required as documented in `custom-order.md`. No new environment variables or private configuration are required.

## Content evidence and missing material

The 24-hour normal response expectation comes from the existing FAQ. The usual 5–14 working-day production range and additional delivery time come from the FAQ and delivery page. These are existing published policies, not independently verified operational guarantees. Lagos studio context comes from the existing homepage; nationwide delivery comes from the delivery page.

Asset filenames and the lookbook do not establish completed-customer-project provenance. Existing homepage documentation also notes that image provenance has not been independently verified. No commission or testimonial was fabricated, and no “From brief to finished piece” section was published.

To publish that section, provide at least one confirmed completed project with permission to show it, a short factual brief, actual finished-garment photographs, verified fabric/decoration details and (optionally) an approved customer quote and attribution. Confirm before publishing any customer identity.

## Verification

- Model suite: 10 passed, including optional project purpose, invalid purpose rejection, legacy compatibility and database/email/WhatsApp outputs.
- Existing focused browser run: 18 passed across desktop/mobile (custom order, homepage and navigation), with mocked submissions and uploads.
- Lint and production build passed. Build retains existing deprecation and large-chunk warnings.
- Type checking reports only the three previously documented errors in auth email preview, auth email webhook and Paystack webhook.
- Additional responsive and project-purpose checks: see the completion note below.

Completion: the additional 10 browser checks passed, including project-purpose retention and mocked submission, plus phone/tablet/desktop copy and overflow checks at 375, 768 and 1280px. Across the focused runs, 22 distinct browser cases passed (some cases were rerun). Viewport screenshots were inspected for the homepage and mobile showroom, and the mobile garment form was inspected. A full-page desktop capture showed repeated compositing imagery and was rejected; the replacement viewport capture was clean. These are isolated fixture checks, not a claim of complete production-site validation. Final lint and whitespace checks passed.
