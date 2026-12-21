import {
  Award,
  BrainCircuit,
  Check,
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
  Terminal,
  Trophy,
} from "lucide-react";
import type { ReactNode } from "react";

import projectImage from "@/assets/smart-room-monitor.jpg.asset.json";
import {
  ABOUT,
  ACTIVITIES,
  CERTIFICATIONS,
  EDUCATION,
  PROJECT,
  SERVICES,
  SKILLS,
  type SkillLevel,
} from "@/lib/content";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 px-5 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1300px]">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h2 className="mt-3 text-5xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          {ABOUT.map((p, i) => (
            <p key={p} className={i === 0 ? "text-xl text-foreground lg:text-2xl" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <div className="glass glass-hover rounded-3xl p-7 lg:p-9">
            <div className="flex items-center gap-3">
              <span className="bg-gradient-primary grid size-12 place-items-center rounded-2xl text-primary-foreground">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-medium tracking-tight">Education</h3>
            </div>
            <dl className="mt-7 divide-y divide-border">
              {EDUCATION.map((e) => (
                <div key={e.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-sm text-muted-foreground">{e.label}</dt>
                  <dd className="font-medium text-foreground">{e.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

const LEVEL_STEPS: Record<SkillLevel, number> = { Beginner: 1, Learning: 2, Developing: 3 };

export function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Technical Skills">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => (
          <li key={s.name}>
            <Reveal delay={i * 60} className="h-full">
              <div className="glass glass-hover flex h-full flex-col rounded-3xl p-6">
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-2xl border border-primary/50 font-display text-lg font-semibold text-primary-glow"
                >
                  {s.mark}
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.level}</p>
                <div aria-hidden="true" className="mt-5 flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={cn(
                        "h-1.5 flex-1 rounded-full",
                        n <= LEVEL_STEPS[s.level] ? "bg-gradient-primary" : "bg-foreground/15",
                      )}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Featured Projects">
      <Reveal>
        <article className="glass group grid overflow-hidden rounded-3xl lg:grid-cols-2">
          <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-[520px]">
            <img
              src={projectImage.url}
              alt="ESP32 board wired to a gas sensor and a temperature sensor on a breadboard"
              loading="lazy"
              width={1280}
              height={960}
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="glass absolute left-5 top-5 rounded-full px-4 py-1.5 text-xs font-medium">
              IoT · Hardware
            </span>
          </div>
          <div className="p-7 lg:p-12">
            <h3 className="text-3xl font-medium tracking-tight lg:text-4xl">{PROJECT.title}</h3>
            <p className="mt-4 text-lg text-foreground/90">{PROJECT.summary}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{PROJECT.detail}</p>

            <h4 className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Features
            </h4>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PROJECT.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>

            <h4 className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Technologies
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {PROJECT.tech.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1.5 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

const SERVICE_ICONS = [Code2, Terminal, Lightbulb, BrainCircuit];

export function Services() {
  return (
    <Section id="services" eyebrow="Services" title="What I Can Offer">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const Icon = SERVICE_ICONS[i] ?? Code2;
          return (
            <li key={s.title}>
              <Reveal delay={i * 80} className="h-full">
                <div className="glass glass-hover group h-full rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <span className="bg-gradient-primary grid size-12 place-items-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span aria-hidden="true" className="font-display text-sm text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Milestones" title="Achievements & Certifications">
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <div className="bg-hero relative h-full overflow-hidden rounded-3xl p-8 shadow-card lg:p-12">
            <Trophy className="size-10 text-foreground" aria-hidden="true" />
            <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-foreground/85">
              Hackathon Achievement
            </p>
            <h3 className="mt-3 text-6xl font-medium tracking-[-0.05em] sm:text-8xl">1st Position</h3>
            <p className="mt-4 text-xl text-foreground">Hackathon Winner</p>
            <p className="mt-1 text-foreground/85">KPRIET International Student Council</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="glass glass-hover h-full rounded-3xl p-8">
            <div className="flex items-center gap-3">
              <Cpu className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-2xl font-medium tracking-tight">Other Activities</h3>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {ACTIVITIES.map((a) => (
                <li key={a} className="py-4 text-foreground/90">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <h3 className="mt-16 text-3xl font-medium tracking-tight">Certifications</h3>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <li key={c.name}>
            <Reveal delay={i * 80} className="h-full">
              <div className="glass glass-hover flex h-full flex-col rounded-3xl p-7">
                <Award className="size-8 text-primary" aria-hidden="true" />
                <h4 className="mt-6 text-xl font-medium tracking-tight">{c.name}</h4>
                <p className="mt-1 text-muted-foreground">{c.issuer}</p>
                {c.note && (
                  <p className="mt-5 w-fit rounded-full border border-primary/60 px-3 py-1 text-sm text-primary-glow">
                    {c.note}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
