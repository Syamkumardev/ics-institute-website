import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/training", label: "Training" },
  { to: "/repairs", label: "Repairs" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "glass shadow-soft" : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center shadow-soft group-hover:shadow-glow transition-shadow">
            <Cpu className="size-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-lg text-foreground">ICS</div>
            <div className="text-[10px] text-muted-foreground -mt-0.5 hidden sm:block">
              Institute of Cellphone Service
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-accent"
              activeProps={{ className: "text-primary bg-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="tel:9542108832"
            className="px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-soft hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            Call Now
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden size-10 grid place-items-center rounded-lg hover:bg-accent"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-border animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="block px-4 py-3 rounded-lg text-foreground/90 font-medium hover:bg-accent"
                activeProps={{ className: "bg-accent text-primary" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:9542108832"
              className="block text-center mt-3 px-5 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold"
            >
              Call 9542108832
            </a>
          </div>
        </div>
      )}
    </header>
  );
}