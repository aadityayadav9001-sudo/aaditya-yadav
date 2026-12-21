import { ArrowUp, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { EMAIL, LINKEDIN, NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/utils";

import { LinkedInIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-12 lg:px-12">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            AY<span className="text-primary">.</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Designed &amp; Built by Aaditya Yadav</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/85">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:text-primary"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Send an email"
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:text-primary"
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1300px] text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aaditya Yadav. All rights reserved.
      </p>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={cn(
        "glow-button fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full transition-opacity",
        show ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </a>
  );
}
