import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function PromoCard() {
  return (
    <Link
      to="/agence"
      className="group flex flex-col justify-between rounded-3xl bg-primary text-primary-foreground p-8 md:p-10 min-h-[340px] hover:opacity-95 transition-opacity"
    >
      <div>
        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider opacity-80">
          Nos services
        </span>
        <h3 className="mt-4 text-3xl md:text-4xl font-bold leading-tight">
          Découvrez l'offre digitale et branding de Riixid.
        </h3>
      </div>
      <div className="mt-8 flex items-center justify-between">
        <span className="text-sm opacity-90">
          UX/UI, développement, branding et automatisation pour accélérer votre croissance.
        </span>
        <span className="w-12 h-12 rounded-full bg-primary-foreground text-primary flex items-center justify-center group-hover:rotate-45 transition-transform">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>
    </Link>
  );
}
