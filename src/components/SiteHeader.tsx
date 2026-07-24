import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Instagram, Menu, X } from "lucide-react";

const socials = [
  { icon: Facebook, count: "4M", href: "#", label: "Facebook" },
  { icon: Linkedin, count: "903K", href: "#", label: "LinkedIn" },
  { icon: Instagram, count: "762K", href: "#", label: "Instagram" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="relative py-4 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">

        <div className="hidden md:flex flex-wrap gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="flex items-center gap-2 rounded-full bg-secondary hover:bg-accent transition-colors px-3 py-1.5 text-xs font-medium text-foreground/80"
            >
              <s.icon className="w-3.5 h-3.5" />
              <span>{s.count}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setMenuOpen(true)}
          className="inline-flex md:hidden items-center justify-center rounded-full border border-border bg-background p-2"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link
          to="/"
          className="flex-1 flex flex-col items-center text-center md:flex-none md:items-center md:text-left pt-2"
        >
          <img
            src="/Logo.svg"
            alt="RIIXID"
            className="h-5 md:h-10 max-w-[140px] w-auto object-contain"
          />

          <p className="mt-1 text-xs md:text-sm text-muted-foreground">
            Transformation digitale, branding et automatisation
          </p>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/newsletter"
            className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            Newsletter
          </Link>

          <Link
            to="/blog"
            className="hidden md:inline-flex rounded-full border border-primary/20 bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/10 transition-opacity shadow-sm"
          >
            Blog
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
          <div className="absolute right-0 top-0 h-full w-3/4 max-w-xs bg-background p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="text-base font-semibold">Menu</div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu" className="inline-flex items-center justify-center rounded-full p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-4">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                Accueil
              </Link>
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                À propos
              </Link>
              <Link
                to="/projects"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                Projets
              </Link>
              <Link
                to="/agence"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                Services
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                Contacts
              </Link>
              <Link
                to="/blog"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg border border-border bg-card px-4 py-3 text-base font-semibold text-foreground hover:bg-accent/10"
              >
                Blog
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}