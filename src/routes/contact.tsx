import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Mail, MapPin, Send } from "lucide-react";
import { sendContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Riixid" },
      { name: "description", content: "Contactez Riixid pour votre projet web, branding, automatisation ou transformation digitale." },
      { property: "og:title", content: "Contact — Riixid" },
      { property: "og:description", content: "Parlez-nous de votre projet digital et obtenez une réponse rapide de notre équipe." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const send = useServerFn(sendContact);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await send({ data: form });
      toast.success("Merci ! Votre message a bien été envoyé.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-[1.1]">
            Parlez-nous de votre projet digital.
          </h1>
          <p className="mt-5 text-foreground/90">
            Site web, application, branding, automation ou stratégie digitale ? Notre équipe Riixid vous répond sous 24h ouvrées.
          </p>
          <div className="mt-10 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm">Email</div>
                <div className="text-sm text-foreground/90">contact@riixid.com</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm">Adresse</div>
                <div className="text-sm text-foreground/90">Abomey-Calavi</div>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="lg:col-span-3 rounded-3xl border border-border bg-card p-6 md:p-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Nom" required>
              <input required value={form.name} onChange={update("name")} maxLength={100}
                className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-shadow shadow-sm" />
            </Field>
            <Field label="Email" required>
              <input required type="email" value={form.email} onChange={update("email")} maxLength={255}
                className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-shadow shadow-sm" />
            </Field>
          </div>
          <Field label="Sujet" required>
            <input required value={form.subject} onChange={update("subject")} maxLength={200}
              className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-shadow shadow-sm" />
          </Field>
          <Field label="Message" required>
            <textarea required value={form.message} onChange={update("message")} maxLength={2000} rows={6}
              className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 resize-none transition-shadow shadow-sm" />
          </Field>
          <button disabled={loading} type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-60">
            {loading ? "Envoi…" : "Envoyer le message"}
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-foreground mb-1.5">
        {label}{required && <span className="text-primary"> *</span>}
      </span>
      {children}
    </label>
  );
}
