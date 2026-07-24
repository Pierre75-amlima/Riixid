import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div>
          <img
            src="/Logo.svg"
            alt="RIIXID"
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* Copyright */}
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Riixid — Agence digitale et partenaire de croissance.
        </p>

        {/* Links */}
        <div className="flex gap-5 text-sm text-muted-foreground">
          <Link to="/agence" className="hover:text-foreground">
            Services
          </Link>

          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>

          <Link to="/newsletter" className="hover:text-foreground">
            Newsletter
          </Link>
        </div>

      </div>
    </footer>
  );
}