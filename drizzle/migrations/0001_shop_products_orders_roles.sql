CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- The first account ever created becomes the studio admin.
CREATE OR REPLACE FUNCTION public.assign_first_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.assign_first_admin() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created_assign_first_admin
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_first_admin();

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  slug text NOT NULL UNIQUE,
  category text NOT NULL,
  name_en text NOT NULL,
  name_he text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_he text NOT NULL DEFAULT '',
  materials_en text NOT NULL DEFAULT '',
  materials_he text NOT NULL DEFAULT '',
  care_en text NOT NULL DEFAULT '',
  care_he text NOT NULL DEFAULT '',
  price_ils integer NOT NULL CHECK (price_ils >= 0),
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  images text[] NOT NULL DEFAULT '{}',
  is_active boolean NOT NULL DEFAULT true,
  is_featured boolean NOT NULL DEFAULT false
);
CREATE INDEX products_category_idx ON public.products (category);
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can see active products" ON public.products
  FOR SELECT TO anon USING (is_active);
CREATE POLICY "Signed-in users see active products, admins see all" ON public.products
  FOR SELECT TO authenticated USING (is_active OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can add products" ON public.products
  FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit products" ON public.products
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete products" ON public.products
  FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  order_number text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  address_line text NOT NULL,
  city text NOT NULL,
  postal_code text,
  country text NOT NULL,
  notes text,
  total_ils integer NOT NULL,
  display_currency text NOT NULL DEFAULT 'ILS',
  locale text NOT NULL DEFAULT 'en',
  status text NOT NULL DEFAULT 'awaiting_payment'
);
CREATE INDEX orders_created_at_idx ON public.orders (created_at DESC);
GRANT SELECT, UPDATE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read orders" ON public.orders
  FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can update orders" ON public.orders
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  unit_price_ils integer NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0)
);
CREATE INDEX order_items_order_id_idx ON public.order_items (order_id);
CREATE INDEX order_items_product_id_idx ON public.order_items (product_id);
GRANT SELECT ON public.order_items TO authenticated;
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read order items" ON public.order_items
  FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

GRANT SELECT, UPDATE ON public.custom_inquiries, public.contact_messages TO authenticated;
CREATE POLICY "Admins can read inquiries" ON public.custom_inquiries
  FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can update inquiries" ON public.custom_inquiries
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can read contact messages" ON public.contact_messages
  FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can update contact messages" ON public.contact_messages
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

CREATE OR REPLACE FUNCTION public.place_order(p_customer jsonb, p_items jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_item jsonb;
  v_product public.products%ROWTYPE;
  v_qty integer;
  v_total integer := 0;
  v_order_id uuid;
  v_number text;
BEGIN
  IF p_items IS NULL OR jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'EMPTY_ORDER';
  END IF;
  v_number := 'SJ-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));
  INSERT INTO public.orders (order_number, customer_name, customer_email, customer_phone, address_line, city, postal_code, country, notes, total_ils, display_currency, locale)
  VALUES (v_number, p_customer->>'name', p_customer->>'email', p_customer->>'phone', p_customer->>'address_line', p_customer->>'city',
          NULLIF(p_customer->>'postal_code', ''), p_customer->>'country', NULLIF(p_customer->>'notes', ''), 0,
          COALESCE(p_customer->>'display_currency', 'ILS'), COALESCE(p_customer->>'locale', 'en'))
  RETURNING id INTO v_order_id;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items) LOOP
    v_qty := (v_item->>'quantity')::integer;
    SELECT * INTO v_product FROM public.products
      WHERE id = (v_item->>'product_id')::uuid AND is_active FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'PRODUCT_UNAVAILABLE';
    END IF;
    IF v_qty IS NULL OR v_qty < 1 OR v_product.stock < v_qty THEN
      RAISE EXCEPTION 'OUT_OF_STOCK:%', v_product.name_en;
    END IF;
    UPDATE public.products SET stock = stock - v_qty WHERE id = v_product.id;
    INSERT INTO public.order_items (order_id, product_id, product_name, unit_price_ils, quantity)
    VALUES (v_order_id, v_product.id, v_product.name_en, v_product.price_ils, v_qty);
    v_total := v_total + v_product.price_ils * v_qty;
  END LOOP;

  UPDATE public.orders SET total_ils = v_total WHERE id = v_order_id;
  RETURN jsonb_build_object('order_number', v_number, 'total_ils', v_total);
END $$;
REVOKE EXECUTE ON FUNCTION public.place_order(jsonb, jsonb) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.place_order(jsonb, jsonb) TO service_role;

CREATE POLICY "Admins can upload product images" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can replace product images" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can remove product images" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can view inquiry reference images" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id = 'inquiry-references' AND (select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.products (slug, category, name_en, name_he, description_en, description_he, materials_en, materials_he, care_en, care_he, price_ils, stock, images, is_featured) VALUES
('sea-foam-round-earrings', 'jewelry', 'Sea Foam Round Earrings', 'עגילי קצף ים עגולים',
 'A pair of round drop earrings in deep sea blue, with pale fragments drifting through the resin like foam on a wave. Each pair is poured by hand, so no two are quite alike.',
 'זוג עגילים עגולים תלויים בכחול ים עמוק, עם שברים בהירים הנסחפים בתוך השרף כמו קצף על גל. כל זוג נוצק ביד, ולכן אין שניים זהים.',
 'Hand-poured resin, natural inclusions, pearl-tone bead, silver-tone ear hooks.', 'שרף יצוק ביד, שילובים טבעיים, חרוז בגוון פנינה, ווי אוזן בגוון כסף.',
 'Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.', 'יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.',
 140, 1, ARRAY['/__l5e/assets-v1/c19b48db-3644-475f-a032-cc43c91d1814/sea-foam-earrings.jpg'], true),
('golden-sand-round-pendant', 'jewelry', 'Golden Sand Round Pendant', 'תליון חול זהוב עגול',
 'Grains of sand and tiny stones gathered and held in clear resin — a small circle of the land to wear close to the heart.',
 'גרגירי חול ואבנים זעירות שנאספו ונשמרו בשרף שקוף — עיגול קטן של הארץ לענוד קרוב ללב.',
 'Hand-poured clear resin, natural sand and stone, fine chain.', 'שרף שקוף יצוק ביד, חול ואבן טבעיים, שרשרת עדינה.',
 'Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.', 'יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.',
 150, 1, ARRAY['/__l5e/assets-v1/9b1f07b1-4394-4ac3-9041-b1acd300e6a7/golden-sand-pendant.jpg'], true),
('sea-and-shore-oval-pendant', 'jewelry', 'Sea & Shore Oval Pendant', 'תליון ים וחוף אובלי',
 'Where the water meets the sand: an oval pendant of deep teal resin flowing into a shoreline of natural grains.',
 'במקום שבו המים פוגשים את החול: תליון אובלי בשרף טורקיז עמוק הנשפך אל קו חוף של גרגירים טבעיים.',
 'Hand-poured resin, natural sand and stone, fine chain.', 'שרף יצוק ביד, חול ואבן טבעיים, שרשרת עדינה.',
 'Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.', 'יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.',
 160, 1, ARRAY['/__l5e/assets-v1/8c203d50-9c8f-4dd8-8a28-0a2f2b1e27c8/sea-shore-pendant.jpg'], true),
('pressed-bloom-teardrop-pendant', 'jewelry', 'Pressed Bloom Teardrop Pendant', 'תליון טיפה עם פרחים מיובשים',
 'A clear teardrop holding a tiny dried bouquet above a bed of warm stones, presented in a gift box.',
 'טיפה שקופה האוצרת זר מיובש זעיר מעל מצע של אבנים חמות, מוגשת בקופסת מתנה.',
 'Hand-poured clear resin, dried flowers, natural stones, gold-tone chain.', 'שרף שקוף יצוק ביד, פרחים מיובשים, אבנים טבעיות, שרשרת בגוון זהב.',
 'Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.', 'יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.',
 180, 1, ARRAY['/__l5e/assets-v1/2c6b66a0-5442-4c2e-8673-fec1817a06b1/pressed-bloom-pendant.jpg'], true);