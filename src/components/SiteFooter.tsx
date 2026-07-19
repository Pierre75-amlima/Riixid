import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="flex gap-0.5">
            <span className="block w-1 h-5 bg-primary rounded-full" />
            <span className="block w-1 h-5 bg-primary rounded-full" />
            <span className="block w-1 h-5 bg-primary rounded-full" />
          </span>
          <span className="text-lg font-black tracking-tight">CREATIVPILLS</span>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Creativpills — Toutes les inspirations créatives.
        </p>
        <div className="flex gap-5 text-sm text-muted-foreground">
          <Link to="/agence" className="hover:text-foreground">Agence</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
          <Link to="/newsletter" className="hover:text-foreground">Newsletter</Link>
        </div>
      </div>
    </footer>
  );
}
