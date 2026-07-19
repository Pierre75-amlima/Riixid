import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Instagram } from "lucide-react";

const socials = [
  { icon: Facebook, count: "4M", href: "#", label: "Facebook" },
  { icon: Linkedin, count: "903K", href: "#", label: "LinkedIn" },
  { icon: Instagram, count: "762K", href: "#", label: "Instagram" },
];

export function SiteHeader() {
  return (
    <header className="relative pt-6 pb-4 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto flex items-start justify-between gap-4">
        {/* Left: socials */}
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

        {/* Center: logo */}
        <Link to="/" className="flex-1 flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span className="flex gap-0.5">
              <span className="block w-1 h-7 bg-primary rounded-full" />
              <span className="block w-1 h-7 bg-primary rounded-full" />
              <span className="block w-1 h-7 bg-primary rounded-full" />
            </span>
            <span className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
              CREATIVPILLS
            </span>
          </div>
          <p className="mt-1 text-xs md:text-sm text-muted-foreground">
            Média créatif &amp; Agence de publicité
          </p>
        </Link>

        {/* Right: newsletter */}
        <div className="flex items-center">
          <Link
            to="/newsletter"
            className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            Newsletter
          </Link>
        </div>
      </div>
    </header>
  );
}
