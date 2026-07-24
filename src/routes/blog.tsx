import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Riixid" },
      { name: "description", content: "Le blog Riixid : conseils design, stratégie digitale et automatisation pour booster votre business." },
      { property: "og:title", content: "Blog — Riixid" },
      { property: "og:description", content: "Articles et retours d'expérience sur la création de produits numériques et la transformation digitale." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    title: "Comment réussir sa transformation digitale",
    excerpt: "Les étapes clés pour structurer un projet digital et créer une expérience utilisateur performante.",
  },
  {
    title: "Branding efficace pour startups",
    excerpt: "Construire une identité visuelle qui renforce la crédibilité et la mémorisation de votre marque.",
  },
  {
    title: "Automatiser sa relation client avec succès",
    excerpt: "CRM, chatbots et workflows : quand l'automatisation transforme l'efficacité opérationnelle.",
  },
];

function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl border border-border bg-card p-8 md:p-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Blog</span>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-foreground">Le blog Riixid pour accélérer vos projets digitaux.</h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
          Articles, bonnes pratiques et retours d'expérience pour vous aider à concevoir des produits numériques performants.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="rounded-3xl border border-border bg-background p-6">
              <h2 className="text-lg font-semibold text-foreground">{post.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
