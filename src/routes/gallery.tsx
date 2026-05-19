import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import lab from "@/assets/training-lab.jpg";
import tools from "@/assets/repair-tools.jpg";
import chip from "@/assets/chip-repair.jpg";
import dis from "@/assets/phone-disassembly.jpg";
import screen from "@/assets/screen-replacement.jpg";
import practice from "@/assets/student-practice.jpg";
import solder from "@/assets/soldering-work.jpg";
import hero from "@/assets/hero-motherboard.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery – ICS Institute of Cellphone Service" },
      { name: "description", content: "A look inside our training lab, repair work, tools, and student practice sessions at ICS." },
      { property: "og:title", content: "Gallery – ICS" },
      { property: "og:description", content: "Training lab, repair work, tools and student practice." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const sections = [
  { title: "Training Lab", img: lab, span: "md:col-span-2 md:row-span-2" },
  { title: "Chip Repair", img: chip, span: "" },
  { title: "Repair Tools", img: tools, span: "" },
  { title: "Phone Repair", img: hero, span: "md:col-span-2" },
  { title: "Phone Disassembly", img: dis, span: "" },
  { title: "Soldering Work", img: solder, span: "" },
  { title: "Screen Replacement", img: screen, span: "" },
  { title: "Student Practice", img: practice, span: "md:col-span-2" },
];

function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold uppercase tracking-wider">
            Gallery
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-foreground">
            Inside the <span className="text-gradient">ICS workshop</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            A glimpse of our lab, tools, and the hands-on work our students do every day.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
            {sections.map((s, i) => (
              <figure
                key={s.title}
                className={`group relative rounded-2xl md:rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-all ${s.span}`}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading={i < 2 ? "eager" : "lazy"}
                  width={1024}
                  height={768}
                  className="size-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/0 to-transparent" />
                <figcaption className="absolute bottom-3 left-4 right-4 text-primary-foreground font-semibold text-sm md:text-base">
                  {s.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
