import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";

const items = [
  { to: "/", label: "Média" },
  { to: "/agence", label: "Agence" },
  { to: "/newsletter", label: "Newsletter" },
  { to: "/contact", label: "Contact" },
] as const;

export function FloatingNav() {
  return (
    <div className="sticky top-4 z-40 flex justify-center px-4 mb-6">
      <nav className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 backdrop-blur-md shadow-sm p-1.5">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className="px-4 md:px-6 py-2 text-sm font-medium text-foreground/80 rounded-full hover:bg-accent transition-colors"
            activeProps={{ className: "px-4 md:px-6 py-2 text-sm font-medium rounded-full bg-foreground text-background" }}
            activeOptions={{ exact: true }}
          >
            {it.label}
          </Link>
        ))}
        <button
          type="button"
          aria-label="Rechercher"
          className="ml-1 w-9 h-9 rounded-full flex items-center justify-center hover:bg-accent"
        >
          <Search className="w-4 h-4" />
        </button>
      </nav>
    </div>
  );
}
