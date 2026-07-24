import { Link } from "@tanstack/react-router";

const items = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "À propos" },
  { to: "/projects", label: "Projets" },
  { to: "/agence", label: "Services" },
  { to: "/contact", label: "Contacts" },
] as const;

export function FloatingNav() {
  return (
    <div className="sticky top-4 z-40 flex justify-center px-4 mb-6">
      <nav className="hidden md:inline-flex items-center gap-1 rounded-full border border-border bg-background shadow-sm p-1.5">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className="px-4 md:px-6 py-2 text-sm font-medium text-foreground/80 rounded-full hover:bg-accent transition-colors"
            activeProps={{ className: "px-4 md:px-6 py-2 text-sm font-medium rounded-full bg-accent text-accent-foreground" }}
            activeOptions={{ exact: true }}
          >
            {it.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
