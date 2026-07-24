import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Riixid" },
      { name: "description", content: "Découvrez Riixid, agence digitale spécialisée en transformation digitale, branding et automatisation." },
      { property: "og:title", content: "À propos — Riixid" },
      { property: "og:description", content: "Riixid accompagne entreprises et entrepreneurs dans la création de produits numériques et d'identités fortes." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl border border-border bg-card p-8 md:p-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">À propos</span>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-foreground">Nous accompagnons votre transformation digitale.</h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
          Riixid conçoit des solutions digitales stratégiques qui allient design, technologie et performance. Nous aidons les marques à structurer leur présence en ligne, à créer des expériences engageantes et à automatiser leurs opérations.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold text-foreground">Notre mission</h2>
            <p className="mt-3 text-sm text-muted-foreground">Aider nos clients à se développer grâce à des produits numériques efficaces et une marque forte.</p>
          </div>
          <div className="rounded-3xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold text-foreground">Notre méthode</h2>
            <p className="mt-3 text-sm text-muted-foreground">Analyse, conception, construction et optimisation pour des livrables clairs et opérationnels.</p>
          </div>
          <div className="rounded-3xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold text-foreground">Nos valeurs</h2>
            <p className="mt-3 text-sm text-muted-foreground">Proximité, efficacité, créativité et orientation résultat.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
