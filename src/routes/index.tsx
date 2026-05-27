import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  GraduationCap,
  Wrench,
  TrendingUp,
  Award,
  Users,
  Star,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
} from "lucide-react";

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
      <TrainingPrograms />
      <Stats />
      <CoursePreview />
      <CTABand />
      <FAQSection />
      <LiveTrainingSection />
      <FloatingWhatsApp />
    </>
  );
}

function Hero() {
  return (
    <>
      {/* Changed bg-gradient-hero to a standard Tailwind slate-to-blue gradient background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="absolute -top-40 -right-40 size-[500px] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 size-[500px] rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md text-blue-600 text-xs font-semibold uppercase tracking-wider shadow-sm border border-blue-100">
              <Sparkles className="size-4" />
              Admissions Open 2025
            </span>

            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-blue-600">ICS</span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl mt-4 text-slate-900">
                Institute of Cellphone Service
              </span>
            </h1>

            <p className="mt-5 text-xl font-semibold text-blue-600">
              Professional Cellphone Repair Training
            </p>

            <p className="mt-3 text-blue-700 font-semibold">
              Training Director:
              <span className="font-bold ml-2 text-slate-900">MADHAVA RAO</span>
            </p>

            <p className="mt-5 text-lg text-slate-700 leading-relaxed max-w-xl">
              Live practical cellphone repair training with chip-level diagnostics,
              hardware troubleshooting, software solutions and real workshop experience.
              <br />
              <br />
              <span className="font-semibold text-slate-900">
                Learn Today • Repair Today • Earn Tomorrow.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/training"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:opacity-90 transition-opacity"
              >
                Explore Courses
                <ArrowRight className="size-4" />
              </Link>

              <a
                href="https://wa.me/919948441958?text=Hi%20ICS%20Team%20I%20need%20cellphone%20repair%20training%20details"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 text-white font-semibold shadow-md hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="size-4" />
                WhatsApp Us
              </a>

              <a
                href="tel:9948441958"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-md hover:bg-slate-800 transition-colors"
              >
                <Phone className="size-4" />
                Call Now
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <GraduationCap className="size-5 text-blue-600" />
                Learn Practical Skills
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="size-5 text-blue-600" />
                Repair Devices
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="size-5 text-blue-600" />
                Build Career
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE CARD WITH CORRECTED POSITIONING */}
          <div className="relative">
            <img
              src="/hero-training-final.png"
              alt="ICS Classroom Training"
              className="w-full rounded-3xl shadow-2xl object-cover"
            />
          </div>

        </div>
      </section>
    </>
  );
}

function Highlights() {
  const items = [
    { icon: GraduationCap, title: "Learn Practical Skills", desc: "Real-device, hands-on training on live mobile motherboards from day one." },
    { icon: Wrench, title: "Repair Devices", desc: "Master hardware, software, chip-level, and water damage repair techniques." },
    { icon: TrendingUp, title: "Build Career", desc: "Start your own repair business or join service centers as a certified pro." },
  ];
  return (
    <section className="py-20 md:py-28 bg-white">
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
              className="group relative p-7 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="size-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 grid place-items-center shadow-md">
                <it.icon className="size-6 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{it.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainingPrograms() {
  const programs = [
    {
      title: "Mobile Repair Training",
      image: "/mobile-repair.jpg",
      description: "Chip level diagnostics, motherboard repair, soldering, software troubleshooting and live workshop training.",
      buttonText: "View Training",
      type: "link",
      action: "/training"
    },
    {
      title: "TV Repair Training",
      image: "/tv-repair.jpg",
      description: "LED TV diagnosis, motherboard repair, panel testing and practical servicing.",
      buttonText: "Learn More",
      type: "link",
      action: "/training"
    },
    {
      title: "AC Service Training",
      image: "/ac-repair.jpg",
      description: "Split AC servicing, gas charging, diagnostics and practical repair sessions.",
      buttonText: "Learn More",
      type: "link",
      action: "/training"
    },
    {
      title: "Certificate Support",
      image: "/certificate.jpg",
      description: "Industry recognized certificate after successful course completion.",
      buttonText: "View Certificate",
      type: "external",
      action: "/certificate.jpg"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center text-slate-900">
          Our Training Programs
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog) => (
            <div key={prog.title} className="flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
              
              {/* Image rendered at top for specified cards via configuration */}
              {prog.title === "TV Repair Training" ? (
                <div className="p-6 pb-0">
                  <img
                    src="/tv-repair.jpg"
                    alt="TV Repair Training"
                    className="w-full h-44 object-cover rounded-2xl mb-5"
                  />
                </div>
              ) : prog.title === "AC Service Training" ? (
                <div className="p-6 pb-0">
                  <img
                    src="/ac-repair.jpg"
                    alt="AC Service Training"
                    className="w-full h-44 object-cover rounded-2xl mb-5"
                  />
                </div>
              ) : (
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              
              <div className={`flex flex-col flex-1 p-6 ${prog.title === "TV Repair Training" || prog.title === "AC Service Training" ? "pt-0" : "pt-4"}`}>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    {prog.title}
                  </h3>
                  {(prog.title === "TV Repair Training" || prog.title === "AC Service Training") && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-1 rounded-md shrink-0">
                      Coming Soon
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  {prog.description}
                </p>

                {prog.type === "link" ? (
                  <Link
                    to={prog.action}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-sm hover:opacity-90 transition-opacity w-full text-center mt-auto"
                  >
                    {prog.buttonText}
                    <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <a
                    href={prog.action}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors w-full text-center mt-auto"
                  >
                    {prog.buttonText}
                  </a>
                )}
              </div>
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
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 p-10 md:p-16 shadow-xl">
          <div className="absolute -top-20 -right-20 size-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 size-80 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="relative grid md:grid-cols-3 gap-10 text-white">
            {stats.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="inline-flex size-12 rounded-xl bg-white/10 backdrop-blur-md items-center justify-center mb-4">
                  <s.icon className="size-5 text-blue-400" />
                </div>
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-slate-300 opacity-90">{s.label}</div>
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
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] border border-slate-100">
            <img
              src="/hero-training-final.png"
              alt="ICS Classroom Training"
              loading="lazy"
              width={1024}
              height={768}
              className="size-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-white rounded-2xl p-5 shadow-lg border border-slate-100 max-w-xs">
            <div className="text-xs text-slate-500">Course duration</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">45–60 Days</div>
            <div className="text-xs text-blue-600 mt-1 font-medium">Job-Ready Certificate</div>
          </div>
        </div>

        <div>
          <SectionHeader
            align="left"
            text-align="left"
            eyebrow="Flagship Program"
            title="Cellphone Repair Training"
            description="A complete, hands-on curriculum covering hardware, software, and chip-level repair. Every student gets their own workstation and live devices to practice on."
          />
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {[
              "Hardware Repair", "Software Troubleshooting", "Chip Level Repair", "Flashing & IMEI",
              "Display Replacement", "Battery Diagnosis", "Water Damage Repair", "Motherboard Work",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className="size-4 text-blue-600 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/training" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:opacity-95 transition-opacity">
              View All Programs <ArrowRight className="size-4" />
            </Link>
            <Link to="/training" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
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
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 p-10 md:p-14 text-center text-white shadow-xl overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white,transparent_50%)]" />
          <h2 className="relative text-3xl md:text-5xl font-bold">Ready to start your repair career?</h2>
          <p className="relative mt-3 text-base md:text-lg opacity-90 max-w-2xl mx-auto text-blue-50">
            Join 5000+ students who built their future with ICS. Talk to our admissions team today.
          </p>
          <div className="relative mt-7 flex flex-wrap gap-3 justify-center">
            <a href="tel:9948441958" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-semibold hover:scale-105 transition-transform shadow-md">
              <Phone className="size-4 text-blue-600" /> 99484 41958
            </a>
            <a href="https://wa.me/919948441958?text=Hi%20ICS%20Team,%20I%20need%20cellphone%20repair%20training%20details" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 text-white font-semibold hover:scale-105 transition-transform shadow-md">
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    { question: "Course duration?", answer: "45–60 Days" },
    { question: "Practical training available?", answer: "Yes, 100% hands-on training" },
    { question: "Certificate provided?", answer: "Yes" },
    { question: "Placement support available?", answer: "Guidance and support available" },
    { question: "Institute timings?", answer: "9:00 AM – 6:30 PM" },
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="size-4" /> Frequently Asked Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Got Questions? We Have Answers
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left font-bold text-slate-900 hover:bg-slate-50/50 transition-colors"
      >
        <span>{question}</span>
        <ChevronDown className={`size-5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
      </button>
      
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-40 border-t border-slate-50" : "max-h-0"}`}>
        <div className="p-6 text-slate-600 text-sm leading-relaxed bg-slate-50/30">
          {answer}
        </div>
      </div>
    </div>
  );
}

function LiveTrainingSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-slate-900">
            Live Classroom Training
          </h2>
          <p className="mt-4 text-xl text-slate-600">
            Watch real practical sessions conducted by MADHAVA RAO.
          </p>
        </div>

        <div className="
        rounded-3xl
        overflow-hidden
        shadow-2xl
        bg-white
        grid
        lg:grid-cols-2
        ">
          <img
            src="/hero-training-final.png"
            alt="ICS Live Training"
            className="w-full h-full object-cover"
          />

          <div className="p-10">
            <span className="text-blue-600 font-semibold">
              ▶ Live Training Demo
            </span>

            <h3 className="mt-5 text-3xl font-bold">
              Hands-on Mobile Repair Training
            </h3>

            <p className="mt-6 text-slate-600 leading-8">
              Real classroom practice, motherboard troubleshooting, chip-level diagnostics, soldering sessions and workshop training.
            </p>

            <button className="
            mt-8
            px-8
            py-4
            rounded-full
            bg-blue-600
            text-white
            font-semibold
            ">
              Watch Training
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919948441958?text=Hi%20ICS%20Institute,%20I%20want%20details%20about%20repair%20training."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-green-500 text-white font-semibold shadow-xl hover:bg-green-600 hover:scale-105 active:scale-95 transition-all duration-200 group"
    >
      <MessageCircle className="size-5 fill-white text-green-500 group-hover:animate-bounce" />
      <span className="text-sm tracking-wide">💬 WhatsApp</span>
    </a>
  );
}