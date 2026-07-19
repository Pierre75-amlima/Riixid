
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users can read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

-- Articles
CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  cover_url TEXT NOT NULL,
  category TEXT,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.articles TO anon, authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "articles public read" ON public.articles FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins manage articles" ON public.articles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Newsletter
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT SELECT ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can subscribe" ON public.newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admins read subscribers" ON public.newsletter_subscribers FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Contact
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can send message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admins read messages" ON public.contact_messages FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Seed articles
INSERT INTO public.articles (title, slug, excerpt, cover_url, category, published_at) VALUES
('Une marque de sneakers transforme ses boîtes en mobilier design', 'sneakers-boites-mobilier', 'Un concept ingénieux où les emballages deviennent des pièces de décoration collector pour les fans de la marque.', '/covers/art-1.jpg', 'Design', now() - interval '1 day'),
('IKEA imagine une collection inspirée par les jeux vidéo rétro', 'ikea-jeux-video-retro', 'Meubles pixelisés, coussins en forme de manettes : le géant suédois surfe sur la nostalgie 8-bit.', '/covers/art-2.jpg', 'Marketing', now() - interval '2 days'),
('Une agence crée des affiches qui changent avec la météo', 'affiches-meteo-reactives', 'Grâce à une encre thermochromique, le visuel évolue quand il pleut ou fait chaud. Bluffant.', '/covers/art-3.jpg', 'Publicité', now() - interval '3 days'),
('Cette boulangerie parisienne signe le pain le plus instagrammable de l''année', 'pain-instagrammable-paris', 'Formes géométriques, couleurs naturelles obtenues au charbon et à la betterave : le pain devient objet d''art.', '/covers/art-4.jpg', 'Food', now() - interval '4 days'),
('Un festival remplace ses gobelets en plastique par des sculptures comestibles', 'gobelets-comestibles-festival', 'Zéro déchet et beaucoup d''originalité pour cette édition qui repense l''expérience du concert.', '/covers/art-5.jpg', 'Innovation', now() - interval '5 days'),
('Nike lance une campagne où les athlètes sont filmés uniquement par des enfants', 'nike-campagne-enfants', 'Un regard neuf, sincère et souvent hilarant sur les stars du sport. Résultat : émouvant.', '/covers/art-6.jpg', 'Publicité', now() - interval '6 days'),
('Une ville française repeint ses passages piétons comme des œuvres d''art', 'passages-pietons-art', 'Fresques colorées, illusions d''optique : la mobilité urbaine devient un terrain de création.', '/covers/art-7.jpg', 'Urbanisme', now() - interval '7 days'),
('Cette start-up transforme les mégots de cigarettes en mobilier urbain', 'megots-mobilier-urbain', 'Un procédé de recyclage inédit qui donne une seconde vie aux déchets les plus polluants des villes.', '/covers/art-8.jpg', 'Écologie', now() - interval '8 days'),
('Un studio d''architecture imagine une maison qui pousse comme un arbre', 'maison-vivante-architecture', 'Structure biosourcée, murs qui verdissent : l''habitat de demain sera peut-être littéralement vivant.', '/covers/art-9.jpg', 'Architecture', now() - interval '9 days');
