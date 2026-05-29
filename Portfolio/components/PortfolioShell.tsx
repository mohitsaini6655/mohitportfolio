"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Bot,
  BrainCircuit,
  Download,
  ExternalLink,
  Menu,
  MessageCircle,
  Send,
  Terminal,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { achievements, navItems, projects, roles, skills, socials, stats, timeline } from "@/lib/data";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroScene } from "@/components/HeroScene";
import { TypingText } from "@/components/TypingText";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" }
} as const;

function SectionTitle({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-ion">{kicker}</p>
      <h2 className="text-3xl font-semibold tracking-normal text-white md:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 text-sm leading-7 text-white/64 md:text-base">{copy}</p> : null}
    </motion.div>
  );
}

function LoadingScreen() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1350);
    gsap.fromTo(".boot-line", { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: "power3.out" });
    return () => window.clearTimeout(timer);
  }, []);

  if (ready) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-void"
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="w-[min(360px,82vw)] text-center">
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-ion/40 bg-ion/10 shadow-neon">
          <Bot className="h-7 w-7 text-ion" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/80">Booting Portfolio</p>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
          <div className="boot-line h-full origin-left rounded-full bg-gradient-to-r from-ion via-plasma to-mint" />
        </div>
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-void/66 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded border border-ion/40 bg-ion/10 shadow-neon">
            <Terminal className="h-4 w-4 text-ion" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white">Mohit Saini</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="rounded px-3 py-2 text-sm text-white/64 transition hover:bg-white/10 hover:text-white">
              {item}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded border border-white/12 bg-white/5 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/10 bg-void/96 px-5 py-3 lg:hidden">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block rounded px-3 py-3 text-sm text-white/72 hover:bg-white/10 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 160]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 bg-mesh" />
      <div className="grid-mask absolute inset-0 opacity-70" />
      <motion.div style={{ y }} className="absolute inset-x-0 top-16 h-[58vh] opacity-90 md:left-[44%] md:top-20 md:h-[78vh]">
        <HeroScene />
      </motion.div>
      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-8 px-5 pb-16 md:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="z-10 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded border border-ion/25 bg-ion/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-ion">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_16px_rgba(47,255,197,0.8)]" />
            Startup Founder + Technology Innovator
          </div>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Mohit Saini
            <span className="mt-3 block text-gradient">Electronics & Communication Engineer</span>
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold text-white/86 md:text-2xl">
            Startup Founder | Product Strategist | Robotics & AI Developer
          </p>
          <p className="mt-6 max-w-2xl text-xl font-medium text-white/86 md:text-2xl">
            <TypingText words={roles} />
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/64">
            Building digital solutions that solve real-world business problems through technology, innovation, AI, IoT, and product thinking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded bg-white px-5 py-3 text-sm font-semibold text-void transition hover:bg-ion">
              View Projects <ArrowDown className="h-4 w-4" />
            </a>
            <a href="#dairywalla" className="inline-flex items-center gap-2 rounded border border-ion/30 bg-ion/10 px-5 py-3 text-sm font-semibold text-white shadow-neon transition hover:bg-ion/20">
              Explore DairyWalla <ExternalLink className="h-4 w-4" />
            </a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded border border-ion/30 bg-ion/10 px-5 py-3 text-sm font-semibold text-white shadow-neon transition hover:bg-ion/20">
              Download Resume <Download className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded border border-white/14 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Contact Me <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative order-first mx-auto grid min-h-[380px] w-full max-w-[500px] place-items-center md:order-none md:min-h-[620px]"
        >
          <div className="absolute h-[86%] w-[86%] rounded-full bg-[radial-gradient(circle,rgba(35,213,255,0.24),transparent_58%)] blur-2xl" />
          <div className="absolute h-[86%] w-[86%] animate-spin rounded-full bg-[conic-gradient(from_0deg,#23d5ff,#9d4edd,#ff3df2,#2fffc5,#23d5ff)] p-4 [animation-duration:8s]" />
          <div className="relative h-[min(76vw,460px)] w-[min(76vw,460px)] overflow-hidden rounded-full border border-white/20 bg-white/10 p-3 shadow-neon backdrop-blur-xl">
            <img
              src="/hero-office-portrait.jpg"
              alt="Mohit Saini professional portrait"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>
          {["AI", "IoT", "Robotics", "Startup"].map((item, index) => (
            <span
              key={item}
              className="absolute rounded-full border border-ion/25 bg-void/70 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur"
              style={{
                left: index === 0 || index === 2 ? "2%" : "auto",
                right: index === 1 || index === 3 ? "2%" : "auto",
                top: index < 2 ? "22%" : "auto",
                bottom: index >= 2 ? "20%" : "auto"
              }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative border-y border-white/10 bg-white/[0.025]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-8 md:grid-cols-4">
        {stats.map((stat) => (
          <motion.div key={stat.label} {...fadeUp} className="glass rounded p-5 text-center">
            <div className="text-3xl font-semibold text-white md:text-4xl">{stat.value}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/52">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...fadeUp} className="glass rounded p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ion">About Me</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Founder mindset with engineering execution.</h2>
        </motion.div>
        <motion.div {...fadeUp} className="grid gap-5 text-base leading-8 text-white/66">
          <p>
            Hi, I&apos;m Mohit Saini, an Electronics & Communication Engineering student, product enthusiast, and startup founder. I enjoy identifying real-world business problems and transforming them into practical digital solutions.
          </p>
          <p>
            As the Founder of DairyWalla, I helped identify industry challenges, define the product vision, design user workflows, plan features, validate business requirements, and guide the overall product development process.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} className="glass flex items-center gap-3 rounded p-4 text-sm font-medium text-white/78 transition hover:border-ion/35 hover:text-white">
                <Icon className="h-5 w-5 text-ion" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DairyWalla() {
  const focus = ["Product Strategy", "Startup Building", "Business Analysis", "User Experience", "Workflow Design", "Market Research"];
  const roadmap = [
    ["Research", "Industry study, user research, and requirement validation."],
    ["Define", "Product vision, feature planning, and business workflow mapping."],
    ["Design", "Distributor and shopkeeper UX, platform structure, and brand direction."],
    ["Launch", "Guiding development from concept toward a usable B2B product."]
  ];

  return (
    <section id="dairywalla" className="px-5 py-24">
      <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-ion">Startup Showcase</p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <span className="grid h-24 w-24 place-items-center rounded-2xl border border-ion/25 bg-white/10 p-2 shadow-neon backdrop-blur">
            <img src="/dairywalla-logo.jpeg" alt="DairyWalla logo" className="h-full w-full rounded-xl object-cover" />
          </span>
          <h2 className="text-4xl font-semibold tracking-normal text-gradient md:text-6xl">DairyWalla</h2>
        </div>
        <p className="mt-4 text-sm leading-7 text-white/64 md:text-base">
          Founder & Product Lead building a B2B digital catalog and order management platform for dairy and ice-cream distributors.
        </p>
      </motion.div>
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div {...fadeUp} className="glass rounded p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ion">Founder & Product Lead</p>
          <h3 className="mt-4 text-3xl font-semibold md:text-5xl">From market problem to product roadmap.</h3>
          <p className="mt-5 text-sm leading-7 text-white/64">
            DairyWalla helps distributors manage product catalogs, shopkeeper orders, business workflows, and operational communication with a cleaner digital system.
          </p>
          <a
            href="https://dairywalla.in"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded bg-white px-5 py-3 text-sm font-semibold text-void transition hover:bg-ion"
          >
            Visit DairyWalla.in <ExternalLink className="h-4 w-4" />
          </a>
          <div className="mt-6 flex flex-wrap gap-2">
            {focus.map((item) => (
              <span key={item} className="rounded-full border border-ion/25 bg-ion/10 px-3 py-1.5 text-xs font-semibold text-white/72">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          {[
            ["2", "User Groups"],
            ["6", "Focus Areas"],
            ["1", "B2B Platform"],
            ["0-1", "Founder Journey"]
          ].map(([value, label]) => (
            <motion.div key={label} {...fadeUp} className="glass rounded p-5">
              <div className="text-4xl font-semibold text-white">{value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/50">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-5 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {roadmap.map(([title, copy], index) => (
          <motion.div key={title} {...fadeUp} className="glass rounded p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-ion/30 bg-ion/10 text-xs font-bold text-ion">
              0{index + 1}
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{copy}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-5 py-24">
      <SectionTitle kicker="Skill Matrix" title="Robotics stack visualized" copy="Core capabilities across autonomy, AI, embedded systems, and modern product engineering." />
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <motion.div key={skill.name} {...fadeUp} className="glass rounded p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-white">{skill.name}</span>
              <span className="text-ion">{skill.level}%</span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-ion via-plasma to-mint"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-5 py-24">
      <SectionTitle kicker="Project Bay" title="Cinematic robotics showcase" copy="Floating glass project cards with hover depth, AI/robotics positioning, and space for demos and source links." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map(({ title, tag, icon: Icon, description, stack, github, live }) => (
          <motion.article
            key={title}
            {...fadeUp}
            whileHover={{ y: -10, rotateX: 2, rotateY: -2 }}
            className="glass group rounded p-6 transition hover:border-ion/40 hover:shadow-neon"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-12 w-12 place-items-center rounded border border-ion/35 bg-ion/10">
                <Icon className="h-6 w-6 text-ion" />
              </div>
              <span className="rounded border border-plasma/30 bg-plasma/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-plasma">
                {tag}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 min-h-[96px] text-sm leading-7 text-white/60">{description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span key={item} className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/66">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <a href={github} className="inline-flex items-center gap-2 text-sm font-semibold text-ion">
                GitHub <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href={live} className="inline-flex items-center gap-2 text-sm font-semibold text-mint">
                Live Preview <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-5 py-24">
      <SectionTitle kicker="Timeline" title="Experience and learning path" />
      <div className="mx-auto max-w-4xl">
        {timeline.map((item, index) => (
          <motion.div key={item.title} {...fadeUp} className="relative border-l border-ion/22 pb-10 pl-7 last:pb-0">
            <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-ion shadow-neon" />
            <div className="glass rounded p-5">
              <div className="text-sm font-semibold text-ion">{item.year}</div>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
              <div className="mt-4 text-xs uppercase tracking-[0.22em] text-white/36">Node 0{index + 1}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="px-5 py-24">
      <SectionTitle kicker="Proof Signals" title="Built for recruiters, labs, and judges" />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {achievements.map(({ icon: Icon, title, detail }) => (
          <motion.div key={title} {...fadeUp} className="glass rounded p-6">
            <Icon className="h-7 w-7 text-mint" />
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/62">{detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AssistantPanel() {
  return (
    <motion.aside {...fadeUp} className="glass rounded p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded border border-mint/30 bg-mint/10">
          <BrainCircuit className="h-5 w-5 text-mint" />
        </div>
        <div>
          <h3 className="font-semibold text-white">CalmNest Assistant</h3>
          <p className="text-xs text-white/50">Portfolio AI concierge mockup</p>
        </div>
      </div>
      <div className="space-y-3 text-sm leading-6">
          <p className="rounded bg-white/[0.08] p-3 text-white/70">Ask me about Mohit&apos;s robotics projects, AI stack, achievements, or internship fit.</p>
          <p className="ml-8 rounded border border-ion/20 bg-ion/10 p-3 text-white/74">Best match: robotics, computer vision, ROS2, embedded AI, IoT, and geospatial intelligence roles.</p>
      </div>
    </motion.aside>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="px-5 py-24">
      <SectionTitle kicker="Contact" title="Start a collaboration signal" copy="For internships, freelance prototypes, hackathons, robotics demos, AI products, and research-focused builds." />
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <AssistantPanel />
        <motion.form
          {...fadeUp}
          className="glass rounded p-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="rounded border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/35 focus:border-ion/50" placeholder="Name" />
            <input className="rounded border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/35 focus:border-ion/50" placeholder="Email" />
          </div>
          <input className="mt-4 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/35 focus:border-ion/50" placeholder="Opportunity type" />
          <textarea className="mt-4 min-h-36 w-full resize-none rounded border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/35 focus:border-ion/50" placeholder="Tell me about the project, role, or idea" />
          {sent ? (
            <p className="mt-4 rounded border border-mint/25 bg-mint/10 px-4 py-3 text-sm text-white/72">
              Message draft received. Connect EmailJS or Formspree when you want live sending.
            </p>
          ) : null}
          <Button type="submit" className="mt-4">
            Send Message <Send className="h-4 w-4" />
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

export function PortfolioShell() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main className="scanline">
        <Hero />
        <Stats />
        <About />
        <DairyWalla />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-white/46">
        Built for AI, robotics, internships, hackathons, freelancing, and research visibility.
      </footer>
    </>
  );
}
