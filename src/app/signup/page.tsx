"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      const acc = { name: name.trim(), email: email.trim().toLowerCase(), password };
      localStorage.setItem("nexora-account", JSON.stringify(acc));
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
        <h1 className="text-xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-lavender-200/70">
          Start turning ideas into real digital projects — free.
        </p>
        <label className="mt-5 block text-xs font-semibold text-lavender-200/80">Full name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-lavender-300/30 bg-[#140c1e]/80 px-3.5 py-2.5 text-sm text-white focus:outline-none"
          placeholder="Your name"
        />
        <label className="mt-4 block text-xs font-semibold text-lavender-200/80">Email</label>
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
          placeholder="6+ characters"
        />
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button className="mt-5 w-full rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 py-3 text-sm font-semibold">
          Create account
        </button>
        <p className="mt-4 text-center text-[13px] text-lavender-200/70">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-fuchsia-300">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
