CREATE TABLE public.custom_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  event_date date,
  desired_product text NOT NULL,
  materials text,
  design_preferences text,
  budget text,
  reference_image_paths text[] NOT NULL DEFAULT '{}',
  locale text NOT NULL DEFAULT 'en',
  status text NOT NULL DEFAULT 'new'
);
CREATE INDEX custom_inquiries_created_at_idx ON public.custom_inquiries (created_at DESC);
GRANT ALL ON public.custom_inquiries TO service_role;
ALTER TABLE public.custom_inquiries ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  locale text NOT NULL DEFAULT 'en',
  status text NOT NULL DEFAULT 'new'
);
CREATE INDEX contact_messages_created_at_idx ON public.contact_messages (created_at DESC);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;