import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, IndianRupee, ArrowRight, Smartphone, Tv, Wind, Lock } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import chipImg from "@/assets/chip-repair.jpg";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training Programs – ICS Institute of Cellphone Service" },
      { name: "description", content: "45-60 day hands-on training in cellphone repair: hardware, software, chip-level, flashing, IMEI solutions and more. TV & AC repair coming soon." },
      { property: "og:title", content: "Training Programs – ICS" },
      { property: "og:description", content: "Hands-on mobile, TV and AC repair training programs." },
      { property: "og:url", content: "/training" },
    ],
    links: [{ rel: "canonical", href: "/training" }],
  }),
  component: TrainingPage,
});

const topics = [
  "Hardware Repair", "Software Troubleshooting", "Chip Level Repair", "Flashing",
  "IMEI Solutions", "Display Replacement", "Battery Diagnosis", "Water Damage Repair",
  "Charging Section Repair", "Motherboard Work",
];

function TrainingPage() {
  return (
    <>
      <section className="relative bg-gradient-hero py-16 md:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold uppercase tracking-wider">
            Our Training Programs
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-foreground">
            Build a skill that <span className="text-gradient">pays for life</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Career-focused programs designed and taught by working repair professionals.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Featured course */}
          <div className="relative overflow-hidden rounded-3xl bg-card border border-border shadow-elegant grid lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <img src={chipImg} alt="Chip-level mobile motherboard repair" loading="lazy" width={1024} height={768} className="absolute inset-0 size-full object-cover" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-soft">
                Flagship
              </div>
            </div>
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 text-primary">
                <Smartphone className="size-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Course 1</span>
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">Cellphone Repair Training</h2>
              <p className="mt-3 text-muted-foreground">
                The complete career program — from opening your first phone to fixing
                a dead motherboard. Hands-on practice on real devices throughout.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-2.5">
                {topics.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/90">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-4 items-center text-sm">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent">
                  <Clock className="size-4 text-primary" />
                  <span className="font-semibold text-foreground">45–60 Days</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent">
                  <IndianRupee className="size-4 text-primary" />
                  <span className="font-semibold text-foreground">Contact Directly</span>
                </div>
              </div>
              <Link to="/contact" className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft hover:shadow-glow transition-all">
                Get Course Details <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Coming soon courses */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Tv, title: "TV Repair Training", desc: "LED, LCD and Smart TV diagnostics, backlight, and motherboard repair." },
              { icon: Wind, title: "AC Service Training", desc: "Installation, gas filling, cleaning, and maintenance for split & window AC." },
            ].map((c) => (
              <div key={c.title} className="relative overflow-hidden p-8 rounded-3xl bg-card border border-border shadow-soft hover:shadow-elegant transition-all">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-soft">
                    <c.icon className="size-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
                    <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-wider">
                      <Lock className="size-3" /> Coming Soon
                    </span>
                  </div>
                </div>
                <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
