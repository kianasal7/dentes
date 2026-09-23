"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const supabase = createClient();
    const result = mode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) setMessage(result.error.message);
    else if (mode === "signup") setMessage("Check your email to confirm your DENTÉS account.");
    else window.location.href = "/onboarding";
    setLoading(false);
  }

  return (
    <main className="authShell">
      <a className="authBrand" href="/">DENTÉS</a>
      <section className="authCard">
        <p className="eyebrow">DENTÉS NETWORK</p>
        <h1>{mode === "signup" ? "Join the network." : "Welcome back."}</h1>
        <p className="authIntro">One profile for the people, practices, spaces, and opportunities shaping modern dentistry.</p>
        <form onSubmit={submit} className="authForm">
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button className="darkButton authSubmit" disabled={loading}>{loading ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
        </form>
        {message && <p className="formMessage">{message}</p>}
        <button className="modeSwitch" onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setMessage(""); }}>
          {mode === "signup" ? "Already a member? Sign in" : "New to DENTÉS? Create an account"}
        </button>
      </section>
    </main>
  );
}
