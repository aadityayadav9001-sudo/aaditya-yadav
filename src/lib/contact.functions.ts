import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact-schema";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, subject, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed
    await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });
