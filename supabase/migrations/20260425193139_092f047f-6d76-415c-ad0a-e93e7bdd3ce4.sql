
-- Product verification codes table
CREATE TABLE public.verification_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  product_slug TEXT,
  product_name TEXT,
  batch TEXT,
  manufactured_at DATE,
  expires_at DATE,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  verified_at TIMESTAMPTZ,
  verified_ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_verification_codes_code ON public.verification_codes (code);

ALTER TABLE public.verification_codes ENABLE ROW LEVEL SECURITY;

-- No direct client access; all verification flows through a security-definer RPC.
-- (Intentionally no public SELECT/INSERT/UPDATE policies.)

-- Atomic verify function: marks the code as verified the first time, returns status.
CREATE OR REPLACE FUNCTION public.verify_product_code(_code TEXT, _ip TEXT DEFAULT NULL)
RETURNS TABLE (
  status TEXT,
  product_slug TEXT,
  product_name TEXT,
  batch TEXT,
  manufactured_at DATE,
  expires_at DATE,
  verified_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.verification_codes%ROWTYPE;
  v_norm TEXT;
BEGIN
  v_norm := upper(regexp_replace(coalesce(_code, ''), '\s|-', '', 'g'));

  IF length(v_norm) = 0 THEN
    RETURN QUERY SELECT 'invalid'::TEXT, NULL::TEXT, NULL::TEXT, NULL::TEXT, NULL::DATE, NULL::DATE, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  SELECT * INTO v_row FROM public.verification_codes WHERE code = v_norm FOR UPDATE;

  IF NOT FOUND THEN
    RETURN QUERY SELECT 'invalid'::TEXT, NULL::TEXT, NULL::TEXT, NULL::TEXT, NULL::DATE, NULL::DATE, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  IF v_row.is_verified THEN
    RETURN QUERY SELECT 'already_used'::TEXT, v_row.product_slug, v_row.product_name, v_row.batch, v_row.manufactured_at, v_row.expires_at, v_row.verified_at;
    RETURN;
  END IF;

  UPDATE public.verification_codes
    SET is_verified = true, verified_at = now(), verified_ip = _ip
    WHERE id = v_row.id
    RETURNING verified_at INTO v_row.verified_at;

  RETURN QUERY SELECT 'verified'::TEXT, v_row.product_slug, v_row.product_name, v_row.batch, v_row.manufactured_at, v_row.expires_at, v_row.verified_at;
END;
$$;

-- Allow the anon/authenticated roles to call the RPC (the function itself enforces logic).
GRANT EXECUTE ON FUNCTION public.verify_product_code(TEXT, TEXT) TO anon, authenticated;

-- Seed a few demo codes so the user can test immediately.
INSERT INTO public.verification_codes (code, product_slug, product_name, batch, manufactured_at, expires_at) VALUES
  ('RHM-DEMO-0001', 'super-pump-450', 'Super Pump 450', 'B2025-A1', '2025-09-01', '2027-09-01'),
  ('RHM-DEMO-0002', 'cla-carnitine', 'CLA + Carnitine', 'B2025-A2', '2025-09-12', '2027-09-12'),
  ('RHM-DEMO-0003', 'l-carnitine', 'L-Carnitine', 'B2025-A3', '2025-10-01', '2027-10-01'),
  ('RHM-DEMO-0004', 'ice-explosion', 'Ice Explosion', 'B2025-A4', '2025-10-10', '2027-10-10');
