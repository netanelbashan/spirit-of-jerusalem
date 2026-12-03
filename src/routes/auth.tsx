import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Studio sign-in — Spirit of Jerusalem" },
      { name: "description", content: "Sign in to manage the Spirit of Jerusalem boutique." },
      { property: "og:title", content: "Studio sign-in — Spirit of Jerusalem" },
      { property: "og:description", content: "Sign in to manage the Spirit of Jerusalem boutique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Auth,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style={{ width: 18, height: 18 }}>
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState<{ kind: "error" | "info"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Already signed in (or just returned from Google): go straight to the admin area.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setBusy(true);
    setMessage(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage({ kind: "error", text: error.message });
      else void navigate({ to: "/admin", replace: true });
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      if (error) setMessage({ kind: "error", text: error.message });
      else if (!data.session) setMessage({ kind: "info", text: "Check your email and confirm your address, then sign in here." });
      else void navigate({ to: "/admin", replace: true });
    }
    setBusy(false);
  }

  async function onGoogle() {
    setMessage(null);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) {
      setMessage({ kind: "error", text: "Google sign-in did not complete. Please try again." });
      return;
    }
    if (result.redirected) return;
    void navigate({ to: "/admin", replace: true });
  }

  const label = "block text-xs tracking-[0.14em] text-muted-foreground uppercase";
  return (
    <div className="mx-auto max-w-md px-5 py-20" dir="ltr">
      <p className="eyebrow text-center">Studio</p>
      <h1 className="mt-4 text-center text-5xl">{mode === "signin" ? "Sign in" : "Create account"}</h1>
      <p className="mt-4 text-center text-sm text-muted-foreground">For managing products, orders and inquiries.</p>

      <button
        type="button"
        onClick={() => void onGoogle()}
        className="mt-10 flex h-12 w-full cursor-pointer items-center justify-center text-sm font-medium"
        style={{ backgroundColor: "#FFFFFF", border: "1px solid #747775", color: "#1F1F1F", gap: 10, padding: "0 12px" }}
      >
        <GoogleLogo />
        Continue with Google
      </button>

      <div className="my-8 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={(event) => void onSubmit(event)} className="space-y-6">
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className="field mt-1 text-foreground normal-case tracking-normal" />
        </label>
        <label className={label}>
          Password
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            className="field mt-1 text-foreground normal-case tracking-normal"
          />
        </label>
        {message && (
          <p role={message.kind === "error" ? "alert" : "status"} className={message.kind === "error" ? "text-sm text-destructive" : "text-sm text-foreground"}>
            {message.text}
          </p>
        )}
        <button type="submit" className="btn btn-solid w-full" disabled={busy}>
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>
      <button
        type="button"
        className="link-line mx-auto mt-8 block cursor-pointer text-sm"
        onClick={() => {
          setMode(mode === "signin" ? "signup" : "signin");
          setMessage(null);
        }}
      >
        {mode === "signin" ? "First time here? Create the studio account" : "Already have an account? Sign in"}
      </button>
    </div>
  );
}
