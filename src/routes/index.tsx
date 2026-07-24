import { createFileRoute, Link } from "@tanstack/react-router";
import ResponsiveImage from "@/components/ResponsiveImage";
import { ArrowUpRight, CheckCircle2, LayoutGrid, Code2, Palette, Sparkles } from "lucide-react";

const highlights = [
  { icon: LayoutGrid, title: "UX/UI design", description: "Interfaces web et mobiles centrées sur l'utilisateur." },
  { icon: Code2, title: "Développement digital", description: "Sites web, applications et plateformes SaaS sur mesure." },
  { icon: Palette, title: "Branding & identité", description: "Logos, chartes graphiques et communication visuelle fortes." },
  { icon: CheckCircle2, title: "Automatisation", description: "CRM, chatbots, tunnels de vente et workflows intelligents." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Riixid — Transformation digitale & branding" },
      { name: "description", content: "Riixid accompagne les entreprises à créer des produits numériques performants, des marques fortes et des process automatisés." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
      <section className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-16 shadow-[0_30px_80px_rgba(1,61,48,0.18)]">
        <div className="max-w-4xl">
          <span className="inline-flex rounded-full bg-primary-foreground/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary-foreground">
            Agence digitale
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-black leading-[1.02]">
            Riixid conçoit des expériences digitales, des marques fortes et des automations intelligentes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/90">
            Nous aidons les entreprises, startups et entrepreneurs à transformer leurs idées en produits numériques performants, à améliorer leur visibilité et à automatiser leurs processus pour accélérer leur croissance.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary shadow-md shadow-primary/20 hover:opacity-90">
              Demander un devis
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link to="/agence" className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/20">
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <item.icon className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="mt-20 rounded-[2rem] bg-background shadow-[0_30px_90px_rgba(0,0,0,0.04)] py-12 px-8 md:px-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">Pourquoi Riixid</span>
            <h2 className="mt-5 text-3xl md:text-4xl font-bold text-foreground">Un partenaire qui transforme votre présence digitale en levier de croissance.</h2>
            <p className="mt-6 text-base text-muted-foreground">
              À chaque étape, nous associons design, technologie et stratégie pour concevoir des expériences utiles, des marques mémorables et des process plus fluides.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Accompagnement complet", value: "UX/UI, dev, branding, automation" },
              { title: "Simplicité opérationnelle", value: "Process automatisés et gain de temps" },
              { title: "Performance business", value: "Productivité et conversion améliorées" },
              { title: "Support dédié", value: "Équipe réactive et conseils stratégiques" },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-border bg-card p-5">
                <div className="text-sm font-semibold text-foreground">{item.title}</div>
                <div className="mt-3 text-lg font-bold text-primary">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-3 items-stretch">
        <div className="col-span-2 rounded-3xl border border-border bg-card p-6">
          <h3 className="text-sm font-semibold text-muted-foreground">Nos réalisations</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl">Sélection de visuels représentatifs des projets et concepts design réalisés par Riixid.</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <ResponsiveImage src="/covers/images 1.jfif" alt="Projet 1" className="w-full h-44 md:h-56 object-cover rounded-lg" />
            <ResponsiveImage src="/covers/images 2.jfif" alt="Projet 2" className="w-full h-44 md:h-56 object-cover rounded-lg" />
            <ResponsiveImage src="/covers/images 3.jfif" alt="Projet 3" className="w-full h-44 md:h-56 object-cover rounded-lg" />
            <ResponsiveImage src="/covers/images 4.jfif" alt="Projet 4" className="w-full h-44 md:h-56 object-cover rounded-lg" />
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h4 className="text-sm font-semibold text-muted-foreground">Galerie</h4>
          <div className="mt-4 grid gap-3">
            <ResponsiveImage src="/covers/images 8.jfif" alt="Projet 5" className="w-full h-32 md:h-44 object-cover rounded-lg" />
            <ResponsiveImage src="/covers/images 6.jfif" alt="Projet 6" className="w-full h-32 md:h-44 object-cover rounded-lg" />
            <div className="mt-2 grid grid-cols-2 gap-3">
                  <ResponsiveImage src="/covers/images 7.jfif" alt="Projet 7" className="w-full h-24 md:h-32 object-cover rounded-lg" />
                  <ResponsiveImage src="/covers/images 5.jfif" alt="Projet 8" className="w-full h-24 md:h-32 object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 text-center">
        <div className="inline-flex rounded-full bg-secondary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
          Riixid est votre partenaire digital
        </div>
        <h2 className="mt-6 text-3xl md:text-4xl font-bold text-foreground">Des projets digitaux qui parlent à vos clients.</h2>
        <p className="mt-4 mx-auto max-w-2xl text-sm text-muted-foreground">
          Chaque projet est conçu pour aligner vos objectifs commerciaux, l'expérience utilisateur et la performance technique.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Parler à un expert
          </Link>
          <Link to="/agence" className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground">
            Voir nos services
          </Link>
        </div>
      </section>
    </main>
  );
}
