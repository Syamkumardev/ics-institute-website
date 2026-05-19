import { Phone, MessageCircle } from "lucide-react";

export function MobileActions() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-border px-3 py-2 grid grid-cols-2 gap-2 shadow-elegant">
      <a
        href="tel:9542108832"
        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-soft"
      >
        <Phone className="size-4" /> Call Now
      </a>
      <a
        href="https://wa.me/919542108832"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-whatsapp text-whatsapp-foreground font-semibold text-sm shadow-soft"
      >
        <MessageCircle className="size-4" /> WhatsApp
      </a>
    </div>
  );
}