// Booking double-claim race test — exercises the real `claim_slot` Postgres
// RPC against a live Supabase project. Skipped automatically unless test
// credentials are provided, since it needs a real database (this is the one
// invariant that can't be verified with a mock: it's a claim about
// concurrent-transaction behavior in Postgres itself).
//
// Run with:
//   SUPABASE_TEST_URL=... SUPABASE_TEST_ANON_KEY=... SUPABASE_TEST_SERVICE_ROLE_KEY=... npm run test:race
//
// Use a disposable/dev Supabase project — this test creates and deletes
// real auth users and rows.

import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

const url = process.env.SUPABASE_TEST_URL;
const anonKey = process.env.SUPABASE_TEST_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const hasCredentials = Boolean(url && anonKey && serviceRoleKey);

describe.skipIf(!hasCredentials)("claim_slot double-claim race", () => {
  it("lets exactly one of two concurrent claims succeed", async () => {
    const admin = createClient<Database>(url!, serviceRoleKey!);

    const { data: slot, error: slotError } = await admin
      .from("appointment_slots")
      .insert({
        start_time: new Date(Date.now() + 3600_000).toISOString(),
        end_time: new Date(Date.now() + 5400_000).toISOString(),
      })
      .select()
      .single();
    expect(slotError).toBeNull();

    const suffix = Math.random().toString(36).slice(2, 10);
    const users = await Promise.all(
      ["a", "b"].map(async (label) => {
        const { data, error } = await admin.auth.admin.createUser({
          email: `race-${label}-${suffix}@example.com`,
          password: "test-password-123!",
          email_confirm: true,
        });
        expect(error).toBeNull();
        return data.user!;
      })
    );

    try {
      const sessions = await Promise.all(
        users.map(async (user) => {
          const client = createClient<Database>(url!, anonKey!);
          const { error } = await client.auth.signInWithPassword({
            email: user.email!,
            password: "test-password-123!",
          });
          expect(error).toBeNull();
          return client;
        })
      );

      const results = await Promise.all(
        sessions.map((client) => client.rpc("claim_slot", { slot_id: slot!.id }))
      );

      const succeeded = results.filter((r) => r.data);
      const rejected = results.filter((r) => !r.data);

      expect(succeeded).toHaveLength(1);
      expect(rejected).toHaveLength(1);
      expect(succeeded[0].data!.booked_by).toBe(users.find(
        (u) => u.id === succeeded[0].data!.booked_by
      )?.id);
    } finally {
      await admin.from("appointment_slots").delete().eq("id", slot!.id);
      await Promise.all(users.map((u) => admin.auth.admin.deleteUser(u.id)));
    }
  }, 20000);
});
