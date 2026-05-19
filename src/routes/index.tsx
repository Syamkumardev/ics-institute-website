import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Phone, MessageCircle, GraduationCap, Wrench, TrendingUp,
  Award, Users, Star, Sparkles, CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-motherboard.jpg";
import labImg from "@/assets/training-lab.jpg";
import toolsImg from "@/assets/repair-tools.jpg";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ICS – Institute of Cellphone Service | Mobile Repair Training" },
      { name: "description", content: "Professional cellphone repair training institute. Hands-on chip-level, hardware & software repair courses in 45-60 days. Admissions open 2025." },
      { property: "og:title", content: "ICS – Institute of Cellphone Service" },
      { property: "og:description", content: "Learn Today • Repair Today • Earn Tomorrow. Hands-on mobile repair training." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Stats />
      <CoursePreview />
      <CTABand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute -top-40 -right-40 size-[500px] rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 size-[500px] rounded-full bg-primary-glow/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold uppercase tracking-wider shadow-soft">
            <Sparkles className="size-3.5" />
            Admissions Open 2025
          </span>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground">
            <span className="text-gradient">ICS</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl mt-3 text-foreground/90">
              Institute of Cellphone Service
            </span>
          </h1>
          <p className="mt-5 text-lg md:text-xl font-semibold text-primary">
            Professional Cellphone Repair Training
          </p>
          <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Hands-on Hardware & Software Learning for Mobile Repair, Troubleshooting
            and Technical Skills. Learn Today • Repair Today • Earn Tomorrow.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/training"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:shadow-glow transition-all hover:-translate-y-0.5"
            >
              Explore Courses
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/919542108832"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-whatsapp text-whatsapp-foreground font-semibold shadow-soft hover:shadow-elegant transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" /> WhatsApp Us
            </a>
            <a
              href="tel:9542108832"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background font-semibold hover:bg-foreground/90 transition-all"
            >
              <Phone className="size-4" /> Call Now
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            {[
              { icon: GraduationCap, text: "Learn Practical Skills" },
              { icon: Wrench, text: "Repair Devices" },
              { icon: TrendingUp, text: "Build Career" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-2 text-foreground/80 font-medium">
                <div className="size-8 rounded-lg bg-primary/10 grid place-items-center text-primary">
                  <f.icon className="size-4" />
                </div>
                {f.text}
              </div>
            ))}
          </div>
        </div>

        {/* Image stack */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-elegant aspect-[5/4] animate-scale-in">
            <img
              src={heroImg}
              alt="Mobile motherboard repair with soldering"
              className="size-full object-cover"
              width={1280}
              height={960}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-8 -left-4 md:-left-12 w-44 md:w-52 rounded-2xl overflow-hidden shadow-elegant border-4 border-background rotate-[-4deg] animate-float">
            <img src={labImg} alt="Training lab" loading="lazy" width={1024} height={768} className="size-full object-cover aspect-[4/3]" />
          </div>
          <div className="absolute -top-6 -right-4 md:-right-10 w-40 md:w-48 rounded-2xl overflow-hidden shadow-elegant border-4 border-background rotate-[5deg] animate-float [animation-delay:1.5s]">
            <img src={toolsImg} alt="Repair tools" loading="lazy" width={1024} height={768} className="size-full object-cover aspect-[4/3]" />
          </div>

          {/* Floating cards */}
          <div className="absolute top-4 left-2 md:left-6 glass rounded-2xl px-4 py-3 shadow-elegant animate-float [animation-delay:0.5s]">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center">
                <Award className="size-5 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Job Ready</div>
                <div className="text-sm font-bold text-foreground">45–60 Days</div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 right-2 md:right-8 glass rounded-2xl px-4 py-3 shadow-elegant animate-float [animation-delay:2s]">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-whatsapp grid place-items-center">
                <CheckCircle2 className="size-5 text-whatsapp-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Certified Training</div>
                <div className="text-sm font-bold text-foreground">Industry Recognized</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    { icon: GraduationCap, title: "Learn Practical Skills", desc: "Real-device, hands-on training on live mobile motherboards from day one." },
    { icon: Wrench, title: "Repair Devices", desc: "Master hardware, software, chip-level, and water damage repair techniques." },
    { icon: TrendingUp, title: "Build Career", desc: "Start your own repair business or join service centers as a certified pro." },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why ICS"
          title="A complete pathway from student to professional"
          description="Learn Today • Repair Today • Earn Tomorrow. Our curriculum is built for outcomes — every module ends with a real repair job."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="group relative p-7 rounded-3xl bg-card border border-border shadow-soft hover:shadow-elegant transition-all hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="size-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-soft group-hover:shadow-glow transition-shadow">
                <it.icon className="size-6 text-primary-foreground" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "5000+", label: "Students Trained", icon: Users },
    { value: "15+", label: "Years Experience", icon: Award },
    { value: "98%", label: "Student Satisfaction", icon: Star },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-10 md:p-16 shadow-elegant">
          <div className="absolute -top-20 -right-20 size-80 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 size-80 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative grid md:grid-cols-3 gap-10 text-primary-foreground">
            {stats.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="inline-flex size-12 rounded-xl glass-dark items-center justify-center mb-4">
                  <s.icon className="size-5 text-primary-glow" />
                </div>
                <div className="text-5xl md:text-6xl font-bold text-gradient bg-gradient-to-r from-white to-primary-glow bg-clip-text">
                  {s.value}
                </div>
                <div className="mt-2 text-sm opacity-80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CoursePreview() {
  return (
    <section className="py-20 md:py-28 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/3]">
            <img src={toolsImg} alt="Mobile repair tools" loading="lazy" width={1024} height={768} className="size-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-card rounded-2xl p-5 shadow-elegant border border-border max-w-xs">
            <div className="text-xs text-muted-foreground">Course duration</div>
            <div className="text-2xl font-bold text-foreground mt-1">45–60 Days</div>
            <div className="text-xs text-primary mt-1 font-medium">Job-Ready Certificate</div>
          </div>
        </div>

        <div>
          <SectionHeader
            align="left"
            eyebrow="Flagship Program"
            title="Cellphone Repair Training"
            description="A complete, hands-on curriculum covering hardware, software, and chip-level repair. Every student gets their own workstation and live devices to practice on."
          />
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {[
              "Hardware Repair", "Software Troubleshooting", "Chip Level Repair", "Flashing & IMEI",
              "Display Replacement", "Battery Diagnosis", "Water Damage Repair", "Motherboard Work",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-foreground/90">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/training" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft hover:shadow-glow transition-all">
              View All Programs <ArrowRight className="size-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card font-semibold text-foreground hover:bg-accent transition-all">
              Get Course Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-primary p-10 md:p-14 text-center text-primary-foreground shadow-elegant overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white,transparent_50%)]" />
          <h2 className="relative text-3xl md:text-5xl font-bold">Ready to start your repair career?</h2>
          <p className="relative mt-3 text-base md:text-lg opacity-90 max-w-2xl mx-auto">
            Join 5000+ students who built their future with ICS. Talk to our admissions team today.
          </p>
          <div className="relative mt-7 flex flex-wrap gap-3 justify-center">
            <a href="tel:9542108832" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background text-foreground font-semibold hover:scale-105 transition-transform">
              <Phone className="size-4" /> 9542108832
            </a>
            <a href="https://wa.me/919542108832" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-whatsapp-foreground font-semibold hover:scale-105 transition-transform">
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
