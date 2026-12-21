import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";
import { EMAIL, LINKEDIN } from "@/lib/content";

import { LinkedInIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Sections";

type Field = "name" | "email" | "subject" | "message";
const EMPTY: Record<Field, string> = { name: "", email: "", subject: "", message: "" };
const FAILED = `Your message could not be sent. Please try again or email ${EMAIL}.`;

export function Contact() {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(EMPTY);
      } else setFailure(FAILED);
    },
    onError: () => setFailure(FAILED),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setFailure("");
    setSent(false);
    const parsed = contactSchema.safeParse({ ...values, trap });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const field = (name: Field, label: string, type = "text", autoComplete?: string) => (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        className="mt-2 h-12 rounded-xl bg-background/40"
      />
      {errors[name] && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <Section id="contact" index="06" eyebrow="Get in touch" title="Let's Connect">
      <div className="bg-hero relative grid gap-10 overflow-hidden rounded-[2rem] p-6 shadow-card lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:p-14">
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -right-24 size-[28rem] rounded-full bg-primary-glow/40 blur-[120px]"
        />
        <Reveal className="relative">
          <p className="text-2xl leading-snug tracking-tight text-foreground lg:text-4xl">
            Have an interesting project or collaboration opportunity? I'd love to connect with you!
          </p>
          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="glass glass-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5"
            >
              <span className="bg-gradient-primary grid size-12 shrink-0 place-items-center rounded-xl text-primary-foreground">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-foreground/80">Email</span>
                <span className="block truncate font-medium">{EMAIL}</span>
              </span>
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="glass glass-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5"
            >
              <span className="bg-gradient-primary grid size-12 shrink-0 place-items-center rounded-xl text-primary-foreground">
                <LinkedInIcon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-foreground/80">LinkedIn</span>
                <span className="block truncate font-medium">linkedin.com/in/aaditya-yadav</span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-border bg-background/70 p-6 shadow-card backdrop-blur-xl lg:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              {field("name", "Name", "text", "name")}
              {field("email", "Email", "email", "email")}
            </div>
            {field("subject", "Subject")}
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="mt-2 rounded-xl bg-background/40"
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            {/* hidden from people; bots fill it in */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="glow-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {mutation.isPending ? "Sending…" : "Send Message"}
            </button>
            <div role="status" aria-live="polite">
              {sent && (
                <p className="flex items-center gap-2 text-primary-glow">
                  <CheckCircle2 className="size-5" aria-hidden="true" />
                  Thanks! Your message has been received.
                </p>
              )}
              {failure && <p className="text-destructive">{failure}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
