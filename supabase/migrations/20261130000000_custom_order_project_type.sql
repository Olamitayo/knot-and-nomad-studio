-- Optional brief-level purpose; existing garment records are deliberately unchanged.
ALTER TABLE public.custom_orders
  ADD COLUMN IF NOT EXISTS project_type text;

ALTER TABLE public.custom_orders
  ADD CONSTRAINT custom_orders_project_type_check
  CHECK (project_type IS NULL OR project_type IN
    ('Individual pieces', 'Team uniforms', 'Capsule collection', 'Other'));

COMMENT ON COLUMN public.custom_orders.project_type IS
  'Optional project purpose, separate from the physical garments in items. NULL for older briefs.';
