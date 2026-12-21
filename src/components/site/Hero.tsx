import { ArrowDownRight, Download, Mail, MapPin, Trophy } from "lucide-react";

import portrait from "@/assets/aaditya-portrait.webp.asset.json";
import resume from "@/assets/aaditya-yadav-resume.png.asset.json";
import { EMAIL, INTRO, LINKEDIN } from "@/lib/content";

import { LinkedInIcon } from "./Icons";
import { Particles } from "./Particles";
import { TypedTitles } from "./TypedTitles";

const giant =
  "font-display font-medium uppercase leading-[0.82] tracking-[-0.05em] text-foreground text-[23vw] lg:text-[clamp(8rem,15.5vw,15.5rem)]";

export function Hero() {
  return (
    <section id="home" className="bg-hero relative isolate overflow-hidden">
      <Particles />
      {/* soft light behind the portrait */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[38%] -z-0 size-[70vw] max-h-[720px] max-w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-glow/40 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] hidden h-[42%] bg-linear-to-t from-background via-background/75 to-transparent lg:block"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 pb-12 pt-24 lg:h-svh lg:min-h-[780px] lg:max-h-[1000px] lg:px-12 lg:pb-0 lg:pt-0">
        <p className="glass relative z-30 mx-auto flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-foreground lg:absolute lg:left-1/2 lg:top-24 lg:-translate-x-1/2 lg:text-sm">
          <Trophy className="size-4 text-primary-glow" aria-hidden="true" />
          1st Position · Hackathon Winner
        </p>

        <h1 className="relative mt-8 lg:mt-0 lg:contents">
          <span className="relative z-30 block text-lg font-medium text-foreground lg:absolute lg:left-12 lg:top-[17%] lg:text-xl">
            Hi, I'm
          </span>
          <span className={`${giant} relative z-0 block lg:absolute lg:left-10 lg:top-[21%]`}>
            Aaditya
          </span>
          <span className="sr-only"> Yadav</span>
        </h1>

        {/* portrait sits between the two name lines */}
        <div className="relative -mx-5 -mt-[7vw] overflow-hidden px-5 lg:static lg:mx-0 lg:mt-0 lg:overflow-visible lg:px-0">
          <div className="relative z-10 mx-auto w-[86%] max-w-md lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[76%] lg:w-auto lg:max-w-none lg:-translate-x-1/2">
            <img
              src={portrait.url}
              alt="Portrait of Aaditya Yadav"
              width={890}
              height={992}
              fetchPriority="high"
              className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)] lg:h-full lg:w-auto lg:max-w-none"
            />
          </div>
          {/* darkens the lower part so the second name line reads over the shirt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[55%] bg-linear-to-t from-background via-background/70 to-transparent lg:hidden"
          />
          <p
            aria-hidden="true"
            className={`${giant} pointer-events-none absolute bottom-3 right-4 z-20 lg:bottom-[8%] lg:right-10`}
          >
            Yadav
          </p>
        </div>

        <div className="relative z-30 mt-8 space-y-4 lg:absolute lg:left-12 lg:top-[50%] lg:mt-0 lg:max-w-[21rem]">
          <TypedTitles />
          <p className="text-sm leading-relaxed text-foreground/90">{INTRO}</p>
        </div>

        <div className="glass relative z-30 mt-8 w-fit rounded-2xl px-5 py-4 lg:absolute lg:right-12 lg:top-[44%] lg:mt-0">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <MapPin className="size-4 text-primary-glow" aria-hidden="true" />
            Tamil Nadu, India
          </p>
          <p className="mt-1 text-sm text-foreground/80">B.E. CSE · KPRIET · 2026–2030</p>
        </div>

        <div className="relative z-30 mt-8 flex flex-wrap items-center gap-3 lg:absolute lg:bottom-10 lg:left-12 lg:mt-0">
          <a
            href={resume.url}
            download="Aaditya-Yadav-Resume.png"
            className="glow-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>
          <a
            href="#projects"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/15"
          >
            Explore My Projects
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="glass grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/15"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Send an email"
            className="glass grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/15"
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  );
}
