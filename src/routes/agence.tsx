import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Megaphone, PenTool, Rocket } from "lucide-react";

export const Route = createFileRoute("/agence")({
  head: () => ({
    meta: [
      { title: "L'agence — Creativpills" },
      { name: "description", content: "L'agence créative de Creativpills accompagne les marques audacieuses : stratégie, campagnes publicitaires, contenus et social media." },
      { property: "og:title", content: "L'agence — Creativpills" },
      { property: "og:description", content: "Stratégie, campagnes, contenus. Nous imaginons pour les marques audacieuses." },
    ],
  }),
  component: AgencePage,
});

const services = [
  { icon: Sparkles, title: "Stratégie créative", desc: "Positionnement, plateforme de marque et concepts qui sortent du lot." },
  { icon: Megaphone, title: "Campagnes 360°", desc: "Publicité online, DOOH, print, social — pensées pour marquer les esprits." },
  { icon: PenTool, title: "Direction artistique", desc: "Identité visuelle, design éditorial et création de contenus originaux." },
  { icon: Rocket, title: "Social & influence", desc: "Formats natifs, activations et collaborations créateurs qui performent." },
];

function AgencePage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-16">
        <span className="text-xs font-semibold uppercase tracking-widest opacity-80">Notre agence</span>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-[1.05] max-w-3xl">
          On imagine des idées qu'on aurait aimé voir passer sur Creativpills.
        </h1>
        <p className="mt-6 text-lg opacity-90 max-w-2xl">
          Née du média, notre agence conçoit des campagnes et des contenus créatifs pour les marques qui veulent être remarquées, partagées et racontées.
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
