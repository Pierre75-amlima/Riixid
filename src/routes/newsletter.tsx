import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/lib/newsletter.functions";

export const Route = createFileRoute("/newsletter")({
  head: () => ({
    meta: [
      { title: "Newsletter — Creativpills" },
      { name: "description", content: "Recevez chaque semaine les meilleures idées créatives, campagnes de pub et innovations design directement dans votre boîte mail." },
      { property: "og:title", content: "Newsletter — Creativpills" },
      { property: "og:description", content: "L'inspiration créative, chaque semaine dans votre boîte mail." },
    ],
  }),
  component: NewsletterPage,
});

function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const subscribe = useServerFn(subscribeNewsletter);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await subscribe({ data: { email } });
      if (res.already) toast.info("Vous êtes déjà inscrit à notre newsletter.");
      else toast.success("Merci ! Vous êtes bien inscrit à la newsletter.");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl bg-card border border-border p-8 md:p-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Newsletter</span>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-[1.05]">
          L'inspiration créative, chaque semaine.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
          Une sélection curatée des campagnes de pub, idées design et innovations créatives les plus marquantes du moment. Zéro spam, 100% inspiration.
        </p>

        <form onSubmit={submit} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className="flex-1 rounded-full border border-input bg-background px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Envoi…" : "S'inscrire"}
          </button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">
          En vous inscrivant, vous acceptez de recevoir nos communications. Désinscription en un clic.
        </p>
      </section>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {[
          { k: "1x", v: "par semaine" },
          { k: "5min", v: "de lecture" },
          { k: "0€", v: "gratuit à vie" },
        ].map((s) => (
          <div key={s.v} className="rounded-2xl bg-secondary p-6">
            <div className="text-3xl font-bold text-primary">{s.k}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
