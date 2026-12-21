import {
  Award,
  BrainCircuit,
  Check,
  Code2,
  Cpu,
  GraduationCap,
  ImagePlus,
  Lightbulb,
  Terminal,
  Trophy,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  ABOUT,
  ACTIVITIES,
  CERTIFICATE_SLOT_TEXT,
  CERTIFICATIONS,
  EDUCATION,
  FACTS,
  FUSION_CERTIFICATE,
  HACKATHON,
  PROJECTS,
  SERVICES,
  SKILLS,
  type SkillLevel,
} from "@/lib/content";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  eyebrow,
  title,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const odd = Number(index) % 2 === 1;
  return (
    <section
      id={id}
      className="relative isolate scroll-mt-20 overflow-hidden px-5 py-20 lg:px-12 lg:py-32"
    >
      {/* soft coloured light, alternating sides */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-16 -z-10 size-[30rem] rounded-full blur-[150px]",
          odd ? "-left-52 bg-primary/25" : "-right-52 bg-slate/60",
        )}
      />
      <div className="mx-auto max-w-[1300px]">
        <Reveal>
          <p className="flex items-center gap-4 text-sm font-medium uppercase tracking-[0.2em] text-foreground/80">
            <span className="font-display text-primary">{index}</span>
            <span aria-hidden="true" className="h-px w-14 bg-primary/70" />
            {eyebrow}
          </p>
          <h2 className="mt-6 text-[10vw] font-medium uppercase leading-[0.9] tracking-[-0.05em] text-foreground sm:text-7xl lg:text-8xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12 lg:mt-20">{children}</div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" index="01" eyebrow="Who I am" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          {ABOUT.map((p, i) => (
            <p key={p} className={i === 0 ? "text-xl text-foreground lg:text-2xl" : undefined}>
              {p}
            </p>
          ))}
          <ul className="grid grid-cols-3 gap-3 pt-4">
            {FACTS.map((f) => (
              <li key={f.label} className="glass rounded-2xl p-4 lg:p-5">
                <p className="font-display text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
                  {f.value}
                </p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground lg:text-sm">
                  {f.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass glass-hover relative overflow-hidden rounded-3xl p-7 lg:p-9">
            <div aria-hidden="true" className="bg-gradient-primary absolute inset-x-0 top-0 h-1" />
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
    <Section id="skills" index="02" eyebrow="What I work with" title="Technical Skills">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => (
          <li key={s.name}>
            <Reveal delay={i * 60} className="h-full">
              <div className="glass glass-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-foreground/5 transition-colors duration-500 group-hover:text-primary/20"
                >
                  {s.mark}
                </span>
                <span
                  aria-hidden="true"
                  className="bg-gradient-primary relative grid size-14 place-items-center rounded-2xl font-display text-lg font-semibold text-primary-foreground"
                >
                  {s.mark}
                </span>
                <h3 className="relative mt-8 text-2xl font-medium tracking-tight">{s.name}</h3>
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
    <Section id="projects" index="03" eyebrow="Selected work" title="Featured Projects">
      <div className="grid gap-8">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title}>
            <article
              data-testid="project-card"
              className="glass group grid overflow-hidden rounded-[2rem] transition-shadow duration-500 hover:shadow-glow lg:grid-cols-2"
            >
              <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-[520px]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width={project.imageWidth}
                  height={project.imageHeight}
                  className={cn(
                    "absolute inset-0 size-full transition-transform duration-700",
                    project.imageFit === "cover"
                      ? "object-cover group-hover:scale-105"
                      : "object-contain p-6 pt-16 lg:p-10",
                  )}
                />
                {project.imageFit === "cover" && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
                  />
                )}
                <span className="glass absolute left-5 top-5 rounded-full px-4 py-1.5 text-xs font-medium">
                  {project.tag}
                </span>
                {project.imageFit === "cover" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-5 font-display text-8xl font-medium tracking-[-0.06em] text-foreground/90"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div className="p-7 lg:p-12">
                {project.imageFit === "contain" && (
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl font-medium tracking-[-0.06em] text-primary"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <h3
                  className={cn(
                    "text-3xl font-medium tracking-tight lg:text-4xl",
                    project.imageFit === "contain" && "mt-4",
                  )}
                >
                  {project.title}
                </h3>
                <p className="mt-4 text-lg text-foreground/90">{project.summary}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{project.detail}</p>

                {project.list.length > 0 && (
                  <>
                    <h4 className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-primary">
                      {project.listTitle}
                    </h4>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {project.list.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {project.tech.length > 0 && (
                  <>
                    <h4 className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-primary">
                      Technologies
                    </h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li key={t} className="rounded-full border border-border px-3 py-1.5 text-sm">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const SERVICE_ICONS = [Code2, Terminal, Lightbulb, BrainCircuit];

export function Services() {
  return (
    <Section id="services" index="04" eyebrow="Services" title="What I Can Offer">
      <ul className="border-t border-border">
        {SERVICES.map((s, i) => {
          const Icon = SERVICE_ICONS[i] ?? Code2;
          return (
            <li key={s.title} className="border-b border-border">
              <Reveal delay={i * 80}>
                <div className="group grid gap-4 rounded-2xl py-8 transition-all duration-300 hover:bg-foreground/5 lg:grid-cols-[5rem_1fr_1.1fr_auto] lg:items-center lg:gap-8 lg:px-6 lg:py-10 lg:hover:px-10">
                  <span aria-hidden="true" className="font-display text-sm text-primary">
                    0{i + 1}
                  </span>
                  <h3 className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">{s.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.text}</p>
                  <span className="grid size-14 place-items-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-glow">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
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
    <Section id="achievements" index="05" eyebrow="Milestones" title="Achievements & Certifications">
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <div className="bg-hero relative h-full overflow-hidden rounded-3xl p-8 shadow-card lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -right-20 size-80 rounded-full bg-primary-glow/50 blur-[90px]"
            />
            <Trophy className="relative size-10 text-foreground" aria-hidden="true" />
            <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-foreground/85">
              {HACKATHON.label}
            </p>
            <h3 className="mt-3 text-6xl font-medium tracking-[-0.05em] sm:text-8xl">
              {HACKATHON.title}
            </h3>
            <p className="mt-4 text-xl text-foreground">{HACKATHON.subtitle}</p>
            <p className="mt-1 text-foreground/85">{HACKATHON.organiser}</p>
            <a
              href={HACKATHON.image}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the hackathon certificate"
              className="relative mt-8 block overflow-hidden rounded-2xl border border-foreground/20 shadow-card"
            >
              <img
                src={HACKATHON.image}
                alt="Certificate of Appreciation from KPR Institute of Engineering and Technology for securing 1st position in the hackathon"
                loading="lazy"
                width={1280}
                height={960}
                className="aspect-4/3 w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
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
            <a
              href={FUSION_CERTIFICATE.image}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the hardware hackathon certificate"
              className="mt-6 block overflow-hidden rounded-2xl border border-border"
            >
              <img
                src={FUSION_CERTIFICATE.image}
                alt={FUSION_CERTIFICATE.alt}
                loading="lazy"
                width={723}
                height={512}
                className="w-full transition-transform duration-500 hover:scale-105"
              />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">{FUSION_CERTIFICATE.caption}</p>
          </div>
        </Reveal>
      </div>

      <h3 className="mt-16 text-3xl font-medium tracking-tight">Certifications</h3>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <li key={c.name}>
            <Reveal delay={i * 80} className="h-full">
              <div className="glass glass-hover flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-7/5 overflow-hidden border-b border-border bg-foreground/5">
                  {c.image ? (
                    <a
                      href={c.image}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open the ${c.name} certificate`}
                      className="block size-full"
                    >
                      <img
                        src={c.image}
                        alt={`${c.name} certificate from ${c.issuer}`}
                        loading="lazy"
                        width={1754}
                        height={1240}
                        className="size-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </a>
                  ) : (
                    <div
                      data-testid="certificate-slot"
                      className="absolute inset-4 grid place-items-center rounded-2xl border border-dashed border-foreground/25 text-center"
                    >
                      <div>
                        <ImagePlus className="mx-auto size-8 text-primary" aria-hidden="true" />
                        <p className="mt-3 px-4 text-sm text-muted-foreground">
                          {CERTIFICATE_SLOT_TEXT}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start gap-4">
                    <span className="bg-gradient-primary grid size-12 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                      <Award className="size-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xl font-medium tracking-tight">{c.name}</h4>
                      <p className="mt-1 text-muted-foreground">{c.issuer}</p>
                    </div>
                  </div>
                  {c.note && (
                    <p className="mt-5 w-fit rounded-full border border-primary/60 px-3 py-1 text-sm text-primary-glow">
                      {c.note}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
