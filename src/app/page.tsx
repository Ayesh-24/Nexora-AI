import Link from "next/link";
import Logo from "@/components/Logo";
import { TOOLS } from "@/lib/ai";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  ideas: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e879f9" strokeWidth="2">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
    </svg>
  ),
  content: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
      <path d="M4 4h16v16H4z" />
      <path d="M8 9h8M8 13h8M8 17h5" />
    </svg>
  ),
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
    </svg>
  ),
  planner: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="2">
      <path d="M4 6h16M4 12h10M4 18h13" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  ),
  career: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d8b4fe" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </svg>
  ),
  summarize: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2">
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6M9 13h6M9 17h6" />
    </svg>
  ),
};

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5">
      {/* Nav */}
      <header className="flex items-center justify-between border-b border-white/10 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-wide">
          <Logo />
          NEXORA&nbsp;AI
        </Link>
        <nav className="hidden gap-6 text-sm text-lavender-200/80 md:flex">
          <a href="#tools" className="hover:text-white">Features</a>
          <a href="#tools" className="hover:text-white">AI Tools</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#about" className="hover:text-white">About</a>
        </nav>
        <div className="flex gap-2">
          <Link
            href="/login"
            className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm font-semibold text-white"
          >
            Sign in
          </Link>
          <Link
            href="/app"
            className="rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-14 text-center">
        <div className="nexora-orb mx-auto mb-6 h-[74px] w-[74px] rounded-full" />
        <span className="inline-block rounded-full border border-lavender-300/40 bg-purple-500/10 px-3 py-1 text-[11px] tracking-[0.15em] text-lavender-200">
          AI-POWERED INNOVATION PLATFORM
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">
          Turn Your Ideas Into <span className="grad-text">Real Digital Projects</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-lavender-200/80">
          Nexora AI helps students and freelancers plan, build and launch digital
          projects with smart AI tools — from the first idea to a finished product.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/app"
            className="rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Start Building Free
          </Link>
          <a
            href="#tools"
            className="rounded-full border border-white/15 bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Explore AI Tools
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {[
            ["6+", "AI TOOLS"],
            ["10k+", "IDEAS GENERATED"],
            ["24/7", "AI ASSISTANT"],
            ["100%", "BEGINNER FRIENDLY"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-lg font-bold">{n}</div>
              <div className="text-[11px] tracking-wider text-lavender-300/70">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="py-8">
        <h2 className="text-center text-2xl font-bold">Everything You Need, In One Place</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm leading-relaxed text-lavender-200/75">
          Six smart tools that take you from a blank page to a working project.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <Link
              key={t.id}
              href={`/app?tool=${t.id}`}
              className="glass-card block rounded-2xl p-5 transition hover:border-lavender-300/40"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                {TOOL_ICONS[t.id]}
              </div>
              <h3 className="text-[15px] font-semibold">{t.name}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-lavender-200/70">
                {t.description}
              </p>
              <span className="mt-3 inline-block text-[12px] font-semibold text-fuchsia-300">
                Try it free →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-10">
        <h2 className="text-center text-2xl font-bold">How Nexora Works</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            ["1. Describe your idea", "Tell Nexora what you want to build — a website, an app, a freelance service, anything."],
            ["2. AI builds the plan", "Get ideas, content, code and a step-by-step plan generated for your exact goal."],
            ["3. Launch your project", "Follow the plan, use the generated content and code, and put your project online."],
          ].map(([h, p]) => (
            <div key={h} className="glass-card rounded-2xl p-5">
              <h3 className="text-[15px] font-semibold">{h}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-lavender-200/70">{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-10">
        <h2 className="text-center text-2xl font-bold">Simple Pricing</h2>
        <div className="mx-auto mt-7 grid max-w-2xl gap-4 md:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold">Free</h3>
            <div className="mt-2 text-3xl font-extrabold">$0</div>
            <ul className="mt-3 space-y-1.5 text-[13px] text-lavender-200/75">
              <li>✓ All 6 AI tools</li>
              <li>✓ Unlimited demo generations</li>
              <li>✓ Save projects in your browser</li>
            </ul>
            <Link
              href="/app"
              className="mt-5 inline-block rounded-full border border-white/15 bg-black px-5 py-2.5 text-sm font-semibold"
            >
              Start Free
            </Link>
          </div>
          <div className="rounded-2xl border border-fuchsia-400/40 bg-gradient-to-b from-fuchsia-600/20 to-violet-600/10 p-6">
            <h3 className="font-semibold">Pro</h3>
            <div className="mt-2 text-3xl font-extrabold">
              $9<span className="text-sm font-medium text-lavender-200/70">/month</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-[13px] text-lavender-200/85">
              <li>✓ Everything in Free</li>
              <li>✓ Live Gemini AI answers</li>
              <li>✓ Priority support</li>
            </ul>
            <Link
              href="/signup"
              className="mt-5 inline-block rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-2.5 text-sm font-semibold"
            >
              Go Pro
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-10">
        <div className="glass-card mx-auto max-w-2xl rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold">About Nexora AI</h2>
          <p className="mt-2 text-sm leading-relaxed text-lavender-200/75">
            Nexora AI is an intelligent digital innovation platform built for students
            and freelancers. Our mission is simple: anyone with an idea should be able
            to turn it into a real digital project — with AI doing the heavy lifting.
          </p>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-lavender-300/60">
        <span>© {new Date().getFullYear()} Nexora AI — An Intelligent Digital Innovation Platform</span>
        <span>Built for students & freelancers</span>
      </footer>
    </main>
  );
}
