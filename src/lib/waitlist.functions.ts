import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ email: z.string().trim().toLowerCase().email().max(255) }).parse(d))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("waitlist_signups").insert({ email: data.email });
      if (error && error.code !== "23505") {
        // Avoid logging submitted addresses or raw database error messages.
        console.warn("waitlist insert failed");
        return { ok: false as const };
      }
      return { ok: true as const };
    } catch {
      console.warn("waitlist service unavailable");
      return { ok: false as const };
    }
  });
