import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Plus, Minus, Instagram, Youtube } from "lucide-react";
import hero from "@/assets/hero.jpg";
import programStrength from "@/assets/program-strength.jpg";
import programYoga from "@/assets/program-yoga.jpg";
import programCardio from "@/assets/program-cardio.jpg";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Aurelia — A Studio for Considered Movement" },
      {
        name: "description",
        content:
          "Maison Aurelia is a private fitness and wellness atelier — bespoke training, restorative practice and quiet recovery, composed by world-class coaches.",
      },
      { property: "og:title", content: "Maison Aurelia — A Studio for Considered Movement" },
      {
        property: "og:description",
        content:
          "A private fitness and wellness atelier. Bespoke training, restorative practice, quiet recovery.",
      },
    ],
  }),
  component: Index,
});

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] ${
        light ? "text-cream/60" : "text-charcoal/55"
      }`}
    >
      <span className={`h-px w-10 ${light ? "bg-cream/40" : "bg-charcoal/40"}`} />
      {children}
    </span>
  );
}

function PillLink({
  href,
  children,
  variant = "solid",
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  light?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[13px] tracking-wide transition-all duration-500";
  if (variant === "solid") {
    return (
      <a
        href={href}
        className={`${base} ${
          light ? "bg-cream text-ink hover:bg-white" : "bg-ink text-cream hover:bg-charcoal"
        }`}
      >
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      className={`${base} border ${
        light
          ? "border-cream/30 text-cream hover:bg-cream/10"
          : "border-ink/20 text-ink hover:bg-ink hover:text-cream"
      }`}
    >
      {children}
    </a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Philosophy", "#philosophy"],
    ["Programs", "#programs"],
    ["Atelier", "#trainers"],
    ["Membership", "#membership"],
    ["Journal", "#gallery"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "backdrop-blur-md bg-cream/70 border-b border-ink/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-8 py-5 sm:px-12">
        <a href="#home" className="font-serif text-[22px] tracking-tight text-ink">
          Maison <span className="italic font-normal">Aurelia</span>
        </a>
        <nav className="hidden items-center gap-10 text-[12px] uppercase tracking-[0.22em] text-charcoal/70 md:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="transition-colors hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-ink/25 px-5 py-2.5 text-[12px] uppercase tracking-[0.2em] text-ink transition-all hover:bg-ink hover:text-cream md:inline-flex"
          >
            Reserve
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-ink transition-transform ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-ink transition-transform ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-6 mb-3 flex flex-col gap-1 rounded-3xl bg-cream/95 p-4 backdrop-blur md:hidden"
          >
            {links.map(([l, h]) => (
              <a
                key={l}
                href={h}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-charcoal hover:bg-sand"
              >
                {l}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-2xl bg-ink px-4 py-3 text-center text-cream"
            >
              Reserve
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_1fr]"
    >
      {/* Left — editorial type */}
      <div className="relative flex items-end px-8 pb-16 pt-36 sm:px-14 sm:pb-24 lg:pt-44 lg:pb-32">
        <div className="max-w-[640px]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <Eyebrow>Est. 2014 — Private Atelier</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
            className="mt-10 font-serif font-light text-ink"
            style={{
              fontSize: "clamp(3.5rem, 8.4vw, 7.5rem)",
              lineHeight: 0.94,
              letterSpacing: "-0.035em",
            }}
          >
            The quiet
            <br />
            discipline
            <br />
            of <span className="italic font-extralight text-charcoal/85">becoming</span>
            <br />
            well.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            className="mt-10 max-w-md text-[15px] leading-[1.7] text-charcoal/70"
          >
            Maison Aurelia is a private studio composed for those who train with
            intention. Bespoke programming, restorative practice, and the steady
            company of world-class coaches.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-5"
          >
            <PillLink href="#contact">
              Begin your practice
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </PillLink>
            <a
              href="#philosophy"
              className="text-[12px] uppercase tracking-[0.28em] text-charcoal/70 underline-offset-8 transition-colors hover:text-ink hover:underline"
            >
              Read our philosophy
            </a>
          </motion.div>
        </div>

        {/* corner meta */}
        <div className="absolute left-8 top-28 hidden text-[11px] uppercase tracking-[0.3em] text-charcoal/50 sm:left-14 lg:block">
          № 01 — Hero
        </div>
        <div className="absolute bottom-10 left-8 hidden items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-charcoal/50 sm:left-14 lg:flex">
          <span className="h-px w-8 bg-charcoal/40" />
          Scroll
        </div>
      </div>

      {/* Right — full-bleed image */}
      <div className="relative h-[70vh] overflow-hidden lg:h-screen">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img
            src={hero}
            alt="A practitioner mid-pose in a sunlit studio"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute bottom-8 right-8 hidden text-right text-[11px] uppercase tracking-[0.3em] text-cream/80 lg:block">
          Vol. IX — Spring Collection
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Strength", "Stillness", "Mobility", "Recovery", "Breath", "Discipline", "Grace"];
  return (
    <div className="overflow-hidden border-y border-ink/10 py-10">
      <div className="flex animate-[marquee_45s_linear_infinite] whitespace-nowrap">
        {[...words, ...words, ...words].map((w, i) => (
          <span
            key={i}
            className="mx-12 font-serif text-4xl font-light italic text-charcoal/40 sm:text-5xl"
          >
            {w} <span className="not-italic font-normal text-charcoal/20">—</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-33.333%)}}`}</style>
    </div>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 gap-y-16 sm:gap-x-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow>№ 02 — Philosophy</Eyebrow>
          <p className="mt-10 text-[13px] uppercase tracking-[0.28em] text-charcoal/60">
            A house built on
            <br />
            three quiet principles.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="col-span-12 lg:col-span-8"
        >
          <h2
            className="font-serif font-light text-ink"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.75rem)", lineHeight: 1.02, letterSpacing: "-0.025em" }}
          >
            We believe the body is not a project to be optimised, but a{" "}
            <span className="italic text-charcoal/70">practice to be kept</span>.
            Slowly. With great care. For a very long time.
          </h2>
        </motion.div>

        <div className="col-span-12 mt-10 grid gap-12 border-t border-ink/10 pt-16 sm:grid-cols-3 sm:gap-10">
          {[
            {
              n: "I.",
              title: "Considered, not performed",
              body: "We coach the work that compounds over decades — not the work that photographs well.",
            },
            {
              n: "II.",
              title: "Quiet over loud",
              body: "No mirrors, no music chosen for adrenaline. The room is composed so the work can speak.",
            },
            {
              n: "III.",
              title: "Recovery as practice",
              body: "Sauna, contrast, breath, sleep. The unseen half of training, treated with equal weight.",
            },
          ].map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
            >
              <div className="font-serif text-3xl italic font-light text-clay">{p.n}</div>
              <h3 className="mt-6 font-serif text-2xl text-ink">{p.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.7] text-charcoal/70">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const programs = [
    {
      n: "01",
      title: "Strength & Form",
      cat: "Resistance",
      img: programStrength,
      desc: "Progressive resistance composed for longevity. Quiet barbell work, deliberate tempo, no theatrics.",
    },
    {
      n: "02",
      title: "Stillness Practice",
      cat: "Yoga & Mobility",
      img: programYoga,
      desc: "Slow flows that restore the joints and return the breath. Held postures, candlelight, no spectacle.",
    },
    {
      n: "03",
      title: "Endurance Composition",
      cat: "Cardio",
      img: programCardio,
      desc: "Zone-two breathwork and measured intervals — the kind of fitness that travels well into your sixties.",
    },
  ];
  return (
    <section id="programs" className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 items-end gap-10">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>№ 03 — The Programs</Eyebrow>
            <h2
              className="mt-8 font-serif font-light text-ink"
              style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}
            >
              Three disciplines.
              <br />
              <span className="italic">One studio.</span>
            </h2>
          </div>
          <div className="col-span-12 max-w-md text-[14px] leading-[1.7] text-charcoal/70 lg:col-span-5">
            Every member is composed a programme of one, two, or all three —
            written by a coach, revised each week, and never repeated for
            anybody else.
          </div>
        </div>

        <div className="mt-24 flex flex-col">
          {programs.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: EASE }}
              className="group grid grid-cols-12 items-center gap-6 border-t border-ink/15 py-10 sm:py-14"
            >
              <div className="col-span-2 font-serif text-2xl italic font-light text-charcoal/50 sm:col-span-1">
                {p.n}
              </div>
              <div className="col-span-10 sm:col-span-4">
                <div className="text-[11px] uppercase tracking-[0.28em] text-charcoal/55">
                  {p.cat}
                </div>
                <h3
                  className="mt-3 font-serif font-light text-ink"
                  style={{ fontSize: "clamp(2rem, 3.6vw, 3.25rem)", lineHeight: 1, letterSpacing: "-0.025em" }}
                >
                  {p.title}
                </h3>
              </div>
              <div className="col-span-12 text-[14px] leading-[1.7] text-charcoal/70 sm:col-span-4">
                {p.desc}
              </div>
              <div className="col-span-12 sm:col-span-3">
                <div className="relative ml-auto h-56 w-full max-w-[280px] overflow-hidden rounded-[20px] bg-beige sm:h-44">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                </div>
              </div>
            </motion.a>
          ))}
          <div className="border-t border-ink/15" />
        </div>
      </div>
    </section>
  );
}

function EditorialFeature() {
  return (
    <section className="px-8 py-24 sm:px-14 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 gap-y-12 sm:gap-x-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: EASE }}
          className="col-span-12 lg:col-span-7"
        >
          <div className="relative overflow-hidden rounded-[24px] bg-beige">
            <img src={gallery1} alt="The studio floor" className="h-full w-full object-cover" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="col-span-12 self-end lg:col-span-5 lg:pl-8"
        >
          <Eyebrow>The Membership Experience</Eyebrow>
          <h2
            className="mt-8 font-serif font-light text-ink"
            style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.75rem)", lineHeight: 1.02, letterSpacing: "-0.025em" }}
          >
            A studio without
            <br />
            <span className="italic">mirrors,</span> chrome,
            <br />
            or distraction.
          </h2>
          <p className="mt-8 text-[14px] leading-[1.8] text-charcoal/70">
            Linen towels, ceramic vessels, oak floors warmed underfoot. A
            recovery wing of sauna, plunge and breathwork. Tea is poured. The
            phones are kept at the door.
          </p>
          <ul className="mt-10 space-y-4 text-[14px] text-charcoal/80">
            {[
              "Capped at 240 members",
              "Two private training floors",
              "Recovery suite with sauna & cold plunge",
              "Concierge scheduling and travel programmes",
            ].map((l) => (
              <li key={l} className="grid grid-cols-[auto_1fr] items-baseline gap-4 border-b border-ink/10 pb-4">
                <span className="font-serif text-sm italic text-clay">·</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Trainers() {
  const trainers = [
    { img: trainer1, name: "Mateo Rivera", role: "Director, Strength", origin: "Madrid" },
    { img: trainer2, name: "Eliza Hart", role: "Director, Practice", origin: "London" },
    { img: trainer3, name: "Naomi Cole", role: "Performance", origin: "Copenhagen" },
  ];
  return (
    <section id="trainers" className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 items-end gap-10">
          <div className="col-span-12 lg:col-span-8">
            <Eyebrow>№ 04 — The Atelier</Eyebrow>
            <h2
              className="mt-8 font-serif font-light text-ink"
              style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}
            >
              The hands that
              <br />
              <span className="italic">compose</span> the work.
            </h2>
          </div>
          <p className="col-span-12 max-w-sm text-[14px] leading-[1.7] text-charcoal/70 lg:col-span-4">
            Olympic, Pilates, and S&amp;C lineage. Three rounds of conversation
            before they ever step onto our floor.
          </p>
        </div>

        <div className="mt-24 grid grid-cols-12 gap-x-6 gap-y-16">
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              className={`col-span-12 sm:col-span-6 lg:col-span-4 ${
                i === 1 ? "lg:mt-24" : ""
              } ${i === 2 ? "lg:mt-12" : ""}`}
            >
              <div className="group relative overflow-hidden rounded-[20px] bg-beige">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-6 grid grid-cols-[1fr_auto] items-end gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-light text-ink">{t.name}</h3>
                  <div className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-charcoal/55">
                    {t.role} — {t.origin}
                  </div>
                </div>
                <span className="font-serif text-sm italic text-charcoal/45">
                  0{i + 1} / 0{trainers.length}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const plans = [
    {
      name: "Atelier",
      price: "59",
      cadence: "monthly",
      desc: "For the self-led practitioner.",
      features: ["Studio access", "Group practice (8 / mo)", "Member journal", "Seasonal events"],
    },
    {
      name: "Maison",
      price: "149",
      cadence: "monthly",
      desc: "Our most kept membership.",
      features: [
        "Everything in Atelier",
        "Unlimited group practice",
        "Two private sessions / mo",
        "Recovery suite",
        "Quarterly assessment",
      ],
    },
    {
      name: "Private",
      price: "349",
      cadence: "monthly",
      desc: "Composed entirely around you.",
      features: [
        "Everything in Maison",
        "Weekly private coaching",
        "Nutrition consults",
        "Concierge scheduling",
        "Bloodwork review",
      ],
    },
  ];
  return (
    <section id="membership" className="bg-sand/70 px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 items-end gap-10">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>№ 05 — Membership</Eyebrow>
            <h2
              className="mt-8 font-serif font-light text-ink"
              style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}
            >
              Choose the depth
              <br />
              of <span className="italic">your practice</span>.
            </h2>
          </div>
          <p className="col-span-12 max-w-sm text-[14px] leading-[1.7] text-charcoal/70 lg:col-span-5">
            Month to month. No joining fee. Pause for travel or recovery up to
            twice a year. Most members stay for years.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-px overflow-hidden rounded-[24px] border border-ink/10 bg-ink/10">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              className={`col-span-12 flex flex-col p-10 sm:p-12 lg:col-span-4 ${
                i === 1 ? "bg-ink text-cream" : "bg-cream text-ink"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl font-light">{p.name}</h3>
                <span
                  className={`text-[11px] uppercase tracking-[0.28em] ${
                    i === 1 ? "text-cream/60" : "text-charcoal/55"
                  }`}
                >
                  0{i + 1}
                </span>
              </div>
              <p
                className={`mt-3 text-[13px] leading-relaxed ${
                  i === 1 ? "text-cream/70" : "text-charcoal/65"
                }`}
              >
                {p.desc}
              </p>
              <div className="mt-12 flex items-baseline gap-2">
                <span className="font-serif text-6xl font-light tracking-tight">
                  ${p.price}
                </span>
                <span
                  className={`text-[11px] uppercase tracking-[0.22em] ${
                    i === 1 ? "text-cream/60" : "text-charcoal/55"
                  }`}
                >
                  / {p.cadence}
                </span>
              </div>
              <ul className="mt-10 flex-1 space-y-3.5 text-[13.5px]">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-baseline gap-3 border-b pb-3 ${
                      i === 1 ? "border-cream/15 text-cream/85" : "border-ink/10 text-charcoal/85"
                    }`}
                  >
                    <span className="font-serif text-xs italic text-clay">·</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-10 inline-flex items-center justify-between rounded-full px-6 py-3.5 text-[12px] uppercase tracking-[0.22em] transition-colors ${
                  i === 1
                    ? "bg-cream text-ink hover:bg-white"
                    : "border border-ink/20 text-ink hover:bg-ink hover:text-cream"
                }`}
              >
                Reserve {p.name}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const cards = [
    {
      img: testimonial1,
      name: "Sofia Mendez",
      role: "Member · Two years",
      quote:
        "I arrived after a back injury. A year in, I am lifting again — and sleeping better than I have in a decade.",
    },
    {
      img: testimonial2,
      name: "Daniel Park",
      role: "Member · One year",
      quote:
        "The coaching is uncannily personal. They notice things about my movement I would never have spotted on my own.",
    },
    {
      img: testimonial3,
      name: "Iris Bauer",
      role: "Member · Three years",
      quote:
        "I look forward to my sessions. The room is calm, the people are kind, and the work is honest.",
    },
  ];
  return (
    <section className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto w-full max-w-[1400px]">
        <Eyebrow>№ 06 — In Their Words</Eyebrow>
        <div className="mt-20 grid grid-cols-12 gap-y-20 sm:gap-x-10">
          {cards.map((c, i) => (
            <motion.figure
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              className={`col-span-12 lg:col-span-4 ${i === 1 ? "lg:mt-24" : ""}`}
            >
              <blockquote
                className="font-serif font-light text-ink"
                style={{ fontSize: "clamp(1.5rem, 1.9vw, 1.85rem)", lineHeight: 1.25, letterSpacing: "-0.015em" }}
              >
                <span className="font-serif text-3xl italic text-clay">"</span>
                {c.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-serif text-base text-ink">{c.name}</div>
                  <div className="mt-0.5 text-[11px] uppercase tracking-[0.28em] text-charcoal/55">
                    {c.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const tiles = [
    { img: gallery1, span: "col-span-7 row-span-2 aspect-[4/5]", alt: "Sunlit gym floor" },
    { img: gallery2, span: "col-span-5 aspect-[5/4]", alt: "Hands on barbell" },
    { img: gallery4, span: "col-span-5 aspect-[4/5]", alt: "Stretching by window" },
    { img: gallery3, span: "col-span-7 aspect-[16/10]", alt: "Pilates reformer" },
    { img: gallery5, span: "col-span-12 aspect-[16/7]", alt: "Healthy breakfast bowl" },
  ];
  return (
    <section id="gallery" className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 items-end gap-10">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>№ 07 — Field Notes</Eyebrow>
            <h2
              className="mt-8 font-serif font-light text-ink"
              style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}
            >
              A room designed
              <br />
              to <span className="italic">slow you down</span>.
            </h2>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-12 gap-4 sm:gap-6">
          {tiles.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, delay: i * 0.08, ease: EASE }}
              className={`relative overflow-hidden rounded-[20px] bg-beige ${t.span}`}
            >
              <img
                src={t.img}
                alt={t.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "Do I need experience to join?",
      a: "Not at all. Every member begins with a sixty-minute consultation and movement assessment so we know precisely where to start.",
    },
    {
      q: "What is included in the introduction?",
      a: "One private session with a director, a tour of the studio, and a group practice of your choosing. No card, no obligation.",
    },
    {
      q: "Can I pause my membership?",
      a: "Yes. Memberships may be paused up to twice each year — for travel, recovery, or the rhythms of life — at no charge.",
    },
    {
      q: "Is there a long-term contract?",
      a: "Never. Every membership is month to month and can be ended with thirty days notice.",
    },
    {
      q: "Do you offer nutritional guidance?",
      a: "Private members receive quarterly nutrition consults. Maison members may add them à la carte.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-8 py-32 sm:px-14 sm:py-44">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 gap-y-12 sm:gap-x-16">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow>№ 08 — Inquiries</Eyebrow>
          <h2
            className="mt-8 font-serif font-light text-ink"
            style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.5rem)", lineHeight: 1.02, letterSpacing: "-0.025em" }}
          >
            Quietly
            <br />
            <span className="italic">considered</span>
            <br />
            answers.
          </h2>
          <p className="mt-8 max-w-sm text-[14px] leading-[1.7] text-charcoal/70">
            Still curious? Write to us. A real person, often the director, will
            reply within the day.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-8">
          <div className="border-t border-ink/15">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <div key={it.q} className="border-b border-ink/15">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 py-8 text-left"
                  >
                    <span className="font-serif text-sm italic text-charcoal/50">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-2xl font-light text-ink sm:text-[26px]">
                      {it.q}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 text-ink">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 pl-12 pr-12 text-[14.5px] leading-[1.8] text-charcoal/75">
                          {it.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contact" className="px-8 pb-16 sm:px-14">
      <div className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-[28px] bg-ink px-8 py-28 text-cream sm:px-16 sm:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="mx-auto max-w-5xl text-center"
        >
          <Eyebrow light>№ 09 — Begin</Eyebrow>
          <h2
            className="mt-10 font-serif font-light"
            style={{ fontSize: "clamp(3rem, 8vw, 7.5rem)", lineHeight: 0.96, letterSpacing: "-0.035em" }}
          >
            The first hour
            <br />
            is <span className="italic font-extralight">our gift</span>.
          </h2>
          <p className="mx-auto mt-10 max-w-lg text-[15px] leading-[1.8] text-cream/70">
            Sixty quiet minutes with a director. A movement assessment, a real
            conversation, and a clear next step — whether you join us or not.
          </p>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-5">
            <PillLink href="#" light>
              Reserve your hour
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </PillLink>
            <a
              href="#membership"
              className="text-[12px] uppercase tracking-[0.28em] text-cream/70 underline-offset-8 transition-colors hover:text-cream hover:underline"
            >
              View membership
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-8 pb-12 pt-16 sm:px-14">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 gap-y-14 border-t border-ink/15 pt-16 sm:gap-x-10">
          <div className="col-span-12 lg:col-span-5">
            <a href="#home" className="font-serif text-3xl text-ink">
              Maison <span className="italic font-normal">Aurelia</span>
            </a>
            <p className="mt-6 max-w-md text-[14px] leading-[1.8] text-charcoal/70">
              A private fitness and wellness atelier. Train deliberately,
              recover deeply, live well.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 grid max-w-md grid-cols-[1fr_auto] items-center gap-3 border-b border-ink/25 pb-3"
            >
              <input
                type="email"
                required
                placeholder="Your email — for our quarterly journal"
                className="min-w-0 bg-transparent text-[13px] text-ink placeholder:text-charcoal/55 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-[0.28em] text-ink transition-colors hover:text-clay"
              >
                Subscribe →
              </button>
            </form>
          </div>
          {[
            { title: "Studio", links: ["Philosophy", "Programs", "Atelier", "Journal"] },
            { title: "House", links: ["About", "Careers", "Press", "Privacy"] },
            {
              title: "Visit",
              links: ["hello@maison-aurelia.studio", "+1 (415) 555 0188", "212 Linden Ave", "Open 6am — 10pm"],
            },
          ].map((col) => (
            <div key={col.title} className="col-span-6 sm:col-span-4 lg:col-span-2">
              <div className="text-[11px] uppercase tracking-[0.3em] text-charcoal/50">
                {col.title}
              </div>
              <ul className="mt-6 space-y-3 text-[13.5px] text-charcoal/80">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-20 grid grid-cols-[1fr_auto] items-center gap-4 border-t border-ink/15 pt-8 text-[11px] uppercase tracking-[0.28em] text-charcoal/55">
          <span>© {new Date().getFullYear()} Maison Aurelia — All rights reserved</span>
          <div className="flex items-center gap-5">
            {[Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social" className="text-ink/70 transition-colors hover:text-ink">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Philosophy />
        <Programs />
        <EditorialFeature />
        <Trainers />
        <Membership />
        <Testimonials />
        <Gallery />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}