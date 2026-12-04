-- Delivery status shared by all users. Additive only: no existing row or column changes.
-- Run once in the Supabase SQL editor BEFORE deploying the code that uses it. Safe to run again.
BEGIN;
SET LOCAL lock_timeout = '5s';

ALTER TABLE public.extras
  ADD COLUMN IF NOT EXISTS "deliveredAt" timestamptz,
  ADD COLUMN IF NOT EXISTS "deliveredBy" integer;

ALTER TABLE public.fisicos
  ADD COLUMN IF NOT EXISTS "deliveredAt" timestamptz,
  ADD COLUMN IF NOT EXISTS "deliveredBy" integer;

ALTER TABLE public.suspensos
  ADD COLUMN IF NOT EXISTS "deliveredAt" timestamptz,
  ADD COLUMN IF NOT EXISTS "deliveredBy" integer;

COMMIT;
