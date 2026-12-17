import { test, expect } from "bun:test";
import type { Session, User } from "@supabase/supabase-js";
import {
  adminCallbackUrl,
  adminReturnPath,
  callbackSearch,
  completeAdminCallback,
  hasAuthCallback,
} from "../src/lib/admin-callback";

const user: User = {
  id: "test-only",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
  created_at: "2026-01-01T00:00:00Z",
};
const session: Session = {
  access_token: "synthetic-test-only",
  refresh_token: "synthetic-test-only",
  expires_in: 3600,
  token_type: "bearer",
  user,
};
function fixture(initial: Session | null = null) {
  let current = initial;
  const calls: string[] = [];
  const auth: Parameters<typeof completeAdminCallback>[0] = {
    getSession: async () => ({ data: { session: current }, error: null }),
    getUser: async () => ({ data: { user }, error: null }),
    verifyOtp: async (params) => {
      calls.push("verify");
      expect("token_hash" in params).toBe(true);
      current = session;
      return { data: { user, session }, error: null };
    },
    exchangeCodeForSession: async (code) => {
      calls.push("exchange");
      expect(code).toBe("test-code");
      current = session;
      return { data: { user, session }, error: null };
    },
  };
  return { auth, calls };
}
test("callback destination stays internal and fixed", () => {
  for (const next of [
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/",
    "/admin",
    null,
  ])
    expect(adminReturnPath(next)).toBe("/admin");
  expect(adminCallbackUrl("https://nova-dental-blueprint.vercel.app")).toBe(
    "https://nova-dental-blueprint.vercel.app/admin/callback?next=%2Fadmin",
  );
  expect(callbackSearch({ next: "//evil.example", code: 4 })).toEqual({ next: "/admin" });
});
test("implicit session is established before admin redirect", async () => {
  const { auth, calls } = fixture(session);
  expect(
    await completeAdminCallback(
      auth,
      "https://app.example/admin/callback#access_token=test&type=magiclink",
    ),
  ).toEqual({ ok: true, to: "/admin" });
  expect(calls).toEqual([]);
});
test("token hash is verified once", async () => {
  const { auth, calls } = fixture();
  expect(
    await completeAdminCallback(
      auth,
      "https://app.example/admin/callback?token_hash=test&type=magiclink&next=//evil.example",
    ),
  ).toEqual({ ok: true, to: "/admin" });
  expect(calls).toEqual(["verify"]);
});
test("PKCE code is exchanged", async () => {
  const { auth, calls } = fixture();
  expect(
    await completeAdminCallback(auth, "https://app.example/admin/callback?code=test-code"),
  ).toEqual({ ok: true, to: "/admin" });
  expect(calls).toEqual(["exchange"]);
});
test("expired link fails even when an existing session is present", async () => {
  const { auth, calls } = fixture(session);
  expect(
    await completeAdminCallback(auth, "https://app.example/admin/callback#error_code=otp_expired"),
  ).toEqual({ ok: false });
  expect(calls).toEqual([]);
});
test("missing session and recovery link do not enter admin", async () => {
  expect(await completeAdminCallback(fixture().auth, "https://app.example/admin/callback")).toEqual(
    { ok: false },
  );
  expect(
    await completeAdminCallback(
      fixture(session).auth,
      "https://app.example/admin/callback?token_hash=test&type=recovery",
    ),
  ).toEqual({ ok: false });
});
test("legacy homepage and login callback markers are detected", () => {
  expect(hasAuthCallback("?code=test", "")).toBe(true);
  expect(hasAuthCallback("", "#access_token=test")).toBe(true);
  expect(hasAuthCallback("", "#error_code=otp_expired")).toBe(true);
  expect(hasAuthCallback("?next=/admin", "#about")).toBe(false);
});
