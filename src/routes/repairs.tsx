import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Smartphone, Tv, Wind, Battery, Droplets, Volume2, Mic, Zap,
  Wrench, Cpu, Power, ArrowRight, Snowflake, Sparkles, Settings,
  MessageCircle,
} from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/repairs")({
  head: () => ({
    meta: [
      { title: "Repair Services – ICS Institute of Cellphone Service" },
      { name: "description", content: "Professional repair services for mobile phones, TVs and ACs. Screen, battery, water damage, motherboard, gas filling & more." },
      { property: "og:title", content: "Repair Services – ICS" },
      { property: "og:description", content: "Mobile, TV and AC repair by certified technicians." },
      { property: "og:url", content: "/repairs" },
    ],
    links: [{ rel: "canonical", href: "/repairs" }],
  }),
  component: RepairsPage,
});

const mobile = [
  { icon: Smartphone, name: "Broken Display" },
  { icon: Battery, name: "Battery Replacement" },
  { icon: Zap, name: "Charging Issues" },
  { icon: Droplets, name: "Water Damage" },
  { icon: Cpu, name: "Software Fixes" },
  { icon: Power, name: "Dead Phone Recovery" },
  { icon: Volume2, name: "Speaker Problems" },
  { icon: Mic, name: "Mic Issues" },
];
const tv = [
  { icon: Sparkles, name: "Backlight Repair" },
  { icon: Cpu, name: "Motherboard Repair" },
  { icon: Tv, name: "Screen Problems" },
  { icon: Settings, name: "Software Update" },
];
const ac = [
  { icon: Wrench, name: "Installation" },
  { icon: Wind, name: "Gas Filling" },
  { icon: Sparkles, name: "Cleaning" },
  { icon: Snowflake, name: "Maintenance" },
];

function Group({ title, icon: Icon, items, accent }: { title: string; icon: React.ElementType; items: typeof mobile; accent: string }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className={`size-12 rounded-2xl grid place-items-center shadow-soft ${accent}`}>
          <Icon className="size-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((s, i) => (
          <div
            key={s.name}
            className="group p-5 rounded-2xl bg-card border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="size-11 rounded-xl bg-primary/10 grid place-items-center text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
              <s.icon className="size-5" />
            </div>
            <div className="mt-4 font-semibold text-foreground">{s.name}</div>
            <div className="mt-1 text-xs text-muted-foreground">Quick turnaround · Genuine parts</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RepairsPage() {
  return (
    <>
      <section className="relative bg-gradient-hero py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,var(--primary-glow),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold uppercase tracking-wider">
            Repair Services
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-foreground">
            Trusted repairs by <span className="text-gradient">certified technicians</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            From a cracked screen to a dead motherboard — our team handles it all with care.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Group title="Mobile Services" icon={Smartphone} items={mobile} accent="bg-gradient-primary" />
          <Group title="TV Services" icon={Tv} items={tv} accent="bg-gradient-dark" />
          <Group title="AC Services" icon={Wind} items={ac} accent="bg-gradient-primary" />
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-dark text-primary-foreground p-10 md:p-12 text-center shadow-elegant">
            <h2 className="text-3xl md:text-4xl font-bold">Need a repair right now?</h2>
            <p className="mt-3 opacity-80">Send us a message — we'll get back instantly.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="https://wa.me/919542108832" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-whatsapp-foreground font-semibold">
                <MessageCircle className="size-4" /> WhatsApp Now
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background text-foreground font-semibold">
                Book a Repair <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
