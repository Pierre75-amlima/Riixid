import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Code, Palette, Megaphone, Zap, BookOpen } from "lucide-react";

export const Route = createFileRoute("/agence")({
  head: () => ({
    meta: [
      { title: "Riixid — Services digitaux et branding" },
      { name: "description", content: "Riixid conçoit des solutions digitales, des identités visuelles et des automations sur mesure pour accélérer la croissance de ses clients." },
      { property: "og:title", content: "Riixid — Services digitaux et branding" },
      { property: "og:description", content: "UX/UI, développement, branding, automatisation et conseil pour startups, entreprises et entrepreneurs." },
    ],
  }),
  component: AgencePage,
});

const services = [
  { icon: Sparkles, title: "UX/UI Design", desc: "Conception d'interfaces web et mobiles centrées sur l'utilisateur." },
  { icon: Code, title: "Développement digital", desc: "Sites web, applications, plateformes SaaS et outils métier sur mesure." },
  { icon: Palette, title: "Branding & identité visuelle", desc: "Création de logos, chartes graphiques et supports de communication impactants." },
  { icon: Megaphone, title: "Communication & contenu", desc: "Design graphique, réseaux sociaux, montage vidéo et campagnes digitales." },
  { icon: Zap, title: "Automatisation des processus", desc: "CRM, chatbots, tunnels de vente et automatisation pour gagner en efficacité." },
  { icon: BookOpen, title: "Conseil & formation", desc: "Accompagnement stratégique et montée en compétences des équipes." },
];

function AgencePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-16">
        <span className="text-xs font-semibold uppercase tracking-widest opacity-80">Riixid</span>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-[1.05] max-w-3xl">
          Nous concevons des solutions digitales qui accélèrent votre croissance.
        </h1>
        <p className="mt-6 text-lg opacity-90 max-w-2xl">
          Riixid accompagne les entreprises, startups et entrepreneurs avec un accompagnement complet : UX/UI, développement, branding, contenu, automatisation et conseil.
        </p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary-foreground text-primary px-6 py-3 text-sm font-semibold hover:opacity-90">
          Travailler avec nous
        </Link>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl md:text-4xl font-bold">Ce qu'on fait</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="rounded-3xl border border-border p-8 bg-card">
              <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { k: "+120", v: "Marques accompagnées" },
          { k: "6M", v: "Communauté cumulée" },
          { k: "24h", v: "Réactivité moyenne" },
          { k: "100%", v: "Idées originales" },
        ].map((s) => (
          <div key={s.v}>
            <div className="text-4xl md:text-5xl font-bold text-primary">{s.k}</div>
            <div className="mt-2 text-xs md:text-sm text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
