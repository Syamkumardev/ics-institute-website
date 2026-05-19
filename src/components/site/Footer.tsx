import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, MapPin, Clock, Cpu } from "lucide-react";

const PHONES = ["9542108832", "9989069007", "9948441958"];
const MAP_URL =
  "https://www.google.com/maps/dir/?api=1&destination=16.51166%2C80.62458";

export function Footer() {
  return (
    <footer className="bg-gradient-dark text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
              <Cpu className="size-6" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display font-bold text-xl">ICS</div>
              <div className="text-xs opacity-80">Institute of Cellphone Service</div>
            </div>
          </div>
          <p className="mt-5 text-sm opacity-80 max-w-md leading-relaxed">
            India's trusted institute for hands-on mobile repair training and
            professional repair services. Learn Today • Repair Today • Earn Tomorrow.
          </p>
          <div className="mt-6 flex items-start gap-3 text-sm opacity-90">
            <Clock className="size-4 mt-0.5 shrink-0" />
            <span>Working Hours: 9:00 AM – 6:30 PM</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80 mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/training", label: "Training Programs" },
              { to: "/repairs", label: "Repair Services" },
              { to: "/gallery", label: "Gallery" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="opacity-80 hover:opacity-100 hover:text-primary-glow transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80 mb-4">
            Get In Touch
          </h4>
          <ul className="space-y-3 text-sm">
            {PHONES.map((p) => (
              <li key={p}>
                <a href={`tel:${p}`} className="flex items-center gap-2 opacity-90 hover:text-primary-glow">
                  <Phone className="size-4" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`https://wa.me/91${PHONES[0]}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 opacity-90 hover:text-primary-glow"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 opacity-90 hover:text-primary-glow"
              >
                <MapPin className="size-4" /> Get Directions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 text-xs opacity-70 text-center">
          © {new Date().getFullYear()} ICS – Institute of Cellphone Service. All rights reserved.
        </div>
      </div>
    </footer>
  );
}