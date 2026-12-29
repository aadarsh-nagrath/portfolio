import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const subscribeInput = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  /** Hidden field that only bots fill in. */
  website: z.string().max(200).default(""),
});

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: z.input<typeof subscribeInput>) => subscribeInput.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("newsletter_subscribers")
      .upsert({ email: data.email }, { onConflict: "email", ignoreDuplicates: true });
    if (error) {
      console.error("Newsletter sign-up failed", error);
      return { ok: false };
    }
    return { ok: true };
  });
