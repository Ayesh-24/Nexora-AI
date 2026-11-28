"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const raw = localStorage.getItem("nexora-account");
      if (!raw) {
        setError("No account found in this browser. Please sign up first.");
        return;
      }
      const acc = JSON.parse(raw);
      if (acc.email !== email.trim().toLowerCase() || acc.password !== password) {
        setError("Email or password is incorrect.");
        return;
      }
      localStorage.setItem("nexora-user", JSON.stringify({ name: acc.name, email: acc.email }));
      router.push("/app");
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
      <Link href="/" className="mb-6 flex items-center justify-center gap-2.5 text-lg font-extrabold">
        <Logo /> NEXORA&nbsp;AI
      </Link>
      <form onSubmit={submit} className="glass-card rounded-3xl p-6">
        <h1 className="text-xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-lavender-200/70">Sign in to your Nexora workspace.</p>
        <label className="mt-5 block text-xs font-semibold text-lavender-200/80">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-lavender-300/30 bg-[#140c1e]/80 px-3.5 py-2.5 text-sm text-white focus:outline-none"
          placeholder="you@example.com"
        />
        <label className="mt-4 block text-xs font-semibold text-lavender-200/80">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-lavender-300/30 bg-[#140c1e]/80 px-3.5 py-2.5 text-sm text-white focus:outline-none"
          placeholder="••••••••"
        />
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button className="mt-5 w-full rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 py-3 text-sm font-semibold">
          Sign in
        </button>
        <p className="mt-4 text-center text-[13px] text-lavender-200/70">
          New to Nexora?{" "}
          <Link href="/signup" className="font-semibold text-fuchsia-300">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}
