import type { SupabaseClient } from "@supabase/supabase-js";

export type AdminCallbackSearch = {
  next?: string;
  code?: string;
  token_hash?: string;
  type?: string;
  error?: string;
  error_code?: string;
  error_description?: string;
};

/** Only the fixed admin destination is accepted, never a user-supplied URL. */
export function adminReturnPath(next: unknown): "/admin" {
  return "/admin";
}

export function adminCallbackUrl(origin: string): string {
  const url = new URL("/admin/callback", origin);
  url.searchParams.set("next", adminReturnPath(undefined));
  return url.href;
}

export function callbackSearch(input: Record<string, unknown>): AdminCallbackSearch {
  const result: AdminCallbackSearch = { next: adminReturnPath(input["next"]) };
  for (const key of [
    "code",
    "token_hash",
    "type",
    "error",
    "error_code",
    "error_description",
  ] as const) {
    const value = input[key];
    if (typeof value === "string") result[key] = value;
  }
  return result;
}

export function hasAuthCallback(search: string, hash: string): boolean {
  const query = new URLSearchParams(search);
  const fragment = new URLSearchParams(hash.replace(/^#/, ""));
  return [
    "code",
    "token_hash",
    "access_token",
    "refresh_token",
    "error",
    "error_code",
    "error_description",
  ].some((key) => query.has(key) || fragment.has(key));
}

type CallbackAuth = Pick<
  SupabaseClient["auth"],
  "getSession" | "getUser" | "verifyOtp" | "exchangeCodeForSession"
>;
export type AdminCallbackResult = { ok: true; to: "/admin" } | { ok: false };

/** The URL is captured before SDK initialization can consume its fragment. */
export async function completeAdminCallback(
  auth: CallbackAuth,
  href: string,
): Promise<AdminCallbackResult> {
  try {
    const url = new URL(href);
    const fragment = new URLSearchParams(url.hash.slice(1));
    const read = (key: string) => url.searchParams.get(key) ?? fragment.get(key);
    if (read("error") || read("error_code") || read("error_description")) return { ok: false };
    const type = read("type");
    if (type && type !== "magiclink" && type !== "email" && type !== "invite") return { ok: false };

    // getSession waits for the SDK's implicit URL processing and storage hydration.
    const initial = await auth.getSession();
    if (initial.error) return { ok: false };
    const tokenHash = url.searchParams.get("token_hash");
    const code = url.searchParams.get("code");
    if (tokenHash) {
      if (type !== "magiclink" && type !== "email" && type !== "invite") return { ok: false };
      const verified = await auth.verifyOtp({ token_hash: tokenHash, type });
      if (verified.error || !verified.data.session) return { ok: false };
    } else if (code) {
      // The current client is implicit; PKCE codes need explicit exchange.
      // A future auto-PKCE client may already have exchanged and removed the code.
      const alreadyExchanged =
        typeof window !== "undefined" && !new URL(window.location.href).searchParams.has("code");
      if (!alreadyExchanged || !initial.data.session) {
        const exchanged = await auth.exchangeCodeForSession(code);
        if (exchanged.error || !exchanged.data.session) return { ok: false };
      }
    }
    const session = await auth.getSession();
    if (session.error || !session.data.session) return { ok: false };
    const user = await auth.getUser();
    if (user.error || !user.data.user) return { ok: false };
    // This establishes identity only; every admin data action still checks is_nova_admin.
    return { ok: true, to: adminReturnPath(url.searchParams.get("next")) };
  } catch {
    return { ok: false };
  }
}
