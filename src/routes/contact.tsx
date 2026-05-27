import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Mail, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact – ICS Institute of Cellphone Service" },
      { name: "description", content: "Call, WhatsApp or visit ICS Institute. Phone: 9948441958. Hours: 9 AM – 6:30 PM." },
      { property: "og:title", content: "Contact – ICS" },
      { property: "og:description", content: "Reach ICS Institute by phone, WhatsApp or visit our lab." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const PHONES = ["9948441958"];
const MAP_URL = "https://www.google.com/maps/dir/?api=1&destination=16.51166%2C80.62458";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone"),
  course: z.string().min(1, "Select an option"),
  message: z.string().trim().max(800).optional(),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      course: fd.get("course"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    const msg = `
Hi ICS Institute

Name: ${parsed.data.name}
Phone: ${parsed.data.phone}
Course: ${parsed.data.course}

Message:
${parsed.data.message || "No message"}
`;

    const url = `https://wa.me/919948441958?text=${encodeURIComponent(msg)}`;

    window.open(url, "_blank");

    setSubmitted(true);

    toast.success("Opening WhatsApp...");

    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Toaster richColors />
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold uppercase tracking-wider">
            Contact Us
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-foreground">
            We're <span className="text-gradient">here to help</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Call, WhatsApp, or fill the form — our admissions team replies fast.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-3xl bg-card border border-border p-6 shadow-soft">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center">
                  <Phone className="size-5 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground">Phone Numbers</h3>
              </div>
              <ul className="space-y-2">
                {PHONES.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p}`} className="block text-center md:text-left px-4 py-3 rounded-xl bg-accent hover:bg-primary hover:text-primary-foreground transition-colors font-semibold text-foreground">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-card border border-border p-6 shadow-soft">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-xl bg-whatsapp grid place-items-center">
                  <MessageCircle className="size-5 text-whatsapp-foreground" />
                </div>
                <h3 className="font-bold text-foreground">WhatsApp</h3>
              </div>
              <a href="https://wa.me/919948441958" target="_blank" rel="noreferrer" className="block text-center px-4 py-3 rounded-xl bg-whatsapp text-whatsapp-foreground font-semibold">
                Chat with us instantly
              </a>
            </div>

            <div className="rounded-3xl bg-card border border-border p-6 shadow-soft">
              <div className="flex items-center gap-3 mb-3">
                <div className="size-10 rounded-xl bg-gradient-dark grid place-items-center">
                  <Clock className="size-5 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground">Working Hours</h3>
              </div>
              <p className="text-foreground/90 font-medium">Mon – Sat: 9:00 AM – 6:30 PM</p>
            </div>

            <a href={MAP_URL} target="_blank" rel="noreferrer" className="block rounded-3xl bg-gradient-primary text-primary-foreground p-6 shadow-soft hover:shadow-glow transition-all">
              <div className="flex items-center gap-3">
                <MapPin className="size-6" />
                <div>
                  <div className="font-bold">Get Directions</div>
                  <div className="text-sm opacity-90">Open in Google Maps</div>
                </div>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-card border border-border p-8 md:p-10 shadow-elegant">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-11 rounded-xl bg-gradient-primary grid place-items-center">
                  <Mail className="size-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Enquire Now</h2>
                  <p className="text-sm text-muted-foreground">We'll respond within working hours.</p>
                </div>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-whatsapp/10 border border-whatsapp/30 p-6 text-center">
                  <CheckCircle2 className="size-10 text-whatsapp mx-auto" />
                  <p className="mt-3 font-semibold text-foreground">Thanks — your enquiry is in.</p>
                  <p className="text-sm text-muted-foreground mt-1">Our team will call you shortly on the number provided.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-5 px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold">
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Your Name" name="name" placeholder="Ramesh Kumar" required />
                    <Field label="Phone Number" name="phone" type="tel" placeholder="98xxxxxxxx" required />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Interested Course</label>
                    <select
                      name="course"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl bg-background border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                    >
                      <option value="">
                        Select a course
                      </option>

                      <option value="mobile">
                        Mobile Repair Training
                      </option>

                      <option value="tv">
                        TV Repair Training
                      </option>

                      <option value="ac">
                        AC Repair Training
                      </option>

                      <option value="certificate">
                        Certificate Support
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={800}
                      placeholder="Tell us briefly what you're looking for…"
                      className="w-full px-4 py-3 rounded-xl bg-background border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft hover:shadow-glow transition-all"
                  >
                    <Send className="size-4" /> Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", placeholder, required }: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-foreground mb-1.5 block">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={120}
        className="w-full px-4 py-3 rounded-xl bg-background border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
      />
    </div>
  );
}