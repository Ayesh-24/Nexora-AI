"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Logo from "@/components/Logo";
import { TOOLS, generate, type ToolId } from "@/lib/ai";

interface SavedProject {
  id: number;
  tool: ToolId;
  input: string;
  output: string;
  date: string;
}

function DashboardInner() {
  const params = useSearchParams();
  const initialTool = (params.get("tool") as ToolId) || "ideas";
  const [tool, setTool] = useState<ToolId>(
    TOOLS.some((t) => t.id === initialTool) ? initialTool : "ideas"
  );
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [live, setLive] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [user, setUser] = useState<string | null>(null);
  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexora-projects");
      if (saved) setProjects(JSON.parse(saved));
      const u = localStorage.getItem("nexora-user");
      if (u) setUser(JSON.parse(u).name || null);
    } catch {
      // ignore
    }
  }, []);

  const active = TOOLS.find((t) => t.id === tool) || TOOLS[0];

  async function run() {
    if (!input.trim() || busy) return;
    setBusy(true);
    setOutput("");
    setLive(null);
    const res = await generate(tool, input.trim());
    setOutput(res.text);
    setLive(res.live);
    setBusy(false);
    const project: SavedProject = {
      id: Date.now(),
      tool,
      input: input.trim(),
      output: res.text,
      date: new Date().toLocaleString(),
    };
    const next = [project, ...projects].slice(0, 30);
    setProjects(next);
    try {
      localStorage.setItem("nexora-projects", JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function copyOutput() {
    if (output) navigator.clipboard?.writeText(output).catch(() => {});
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-5">
      <div className="overflow-hidden rounded-3xl border border-lavender-300/20 bg-black/70">
        <div className="flex min-h-[560px] flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 border-b border-white/5 bg-[#070709] p-4 md:w-60 md:border-b-0 md:border-r">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Logo size={22} /> Nexora
            </Link>
            <button
              onClick={() => {
                setInput("");
                setOutput("");
                setLive(null);
                setShowProjects(false);
              }}
              className="mt-4 w-full rounded-lg bg-[#26262e] px-3 py-2 text-left text-sm text-white"
            >
              ＋ New Project
            </button>
            <div className="mt-4 text-[11px] uppercase tracking-wider text-lavender-300/50">
              AI Tools
            </div>
            <div className="mt-1.5 space-y-0.5">
              {TOOLS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTool(t.id);
                    setShowProjects(false);
                  }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-[13px] ${
                    tool === t.id && !showProjects
                      ? "bg-purple-500/20 font-semibold text-white"
                      : "text-lavender-200/80 hover:bg-white/5"
                  }`}
                >
                  {t.name.replace("AI ", "")}
                </button>
              ))}
            </div>
            <div className="mt-4 text-[11px] uppercase tracking-wider text-lavender-300/50">
              Workspace
            </div>
            <button
              onClick={() => setShowProjects(true)}
              className={`mt-1.5 block w-full rounded-lg px-3 py-2 text-left text-[13px] ${
                showProjects ? "bg-purple-500/20 font-semibold text-white" : "text-lavender-200/80 hover:bg-white/5"
              }`}
            >
              My Projects ({projects.length})
            </button>
            <div className="mt-6 border-t border-white/5 pt-4 text-[13px] text-lavender-200/70">
              {user ? (
                <span>
                  Signed in as <b className="text-white">{user}</b>
                </span>
              ) : (
                <span>
                  <Link href="/login" className="text-fuchsia-300">Sign in</Link> ·{" "}
                  <Link href="/signup" className="text-fuchsia-300">Sign up</Link>
                </span>
              )}
            </div>
          </aside>

          {/* Main panel */}
          <section className="flex-1 bg-[#160b20] p-5 md:p-7">
            {showProjects ? (
              <>
                <h1 className="text-xl font-semibold">My Projects</h1>
                <p className="mt-1 text-sm text-lavender-200/70">
                  Your saved generations, stored in this browser.
                </p>
                {projects.length === 0 ? (
                  <p className="mt-6 text-sm text-lavender-200/60">
                    No projects yet. Pick a tool and generate something!
                  </p>
                ) : (
                  <div className="mt-5 space-y-3">
                    {projects.map((p) => (
                      <div key={p.id} className="glass-card rounded-2xl p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <b className="text-sm">
                            {TOOLS.find((t) => t.id === p.tool)?.name || p.tool}
                          </b>
                          <span className="text-[11px] text-lavender-300/60">{p.date}</span>
                        </div>
                        <p className="mt-1 text-[13px] text-lavender-200/80">{p.input}</p>
                        <button
                          onClick={() => {
                            setTool(p.tool);
                            setInput(p.input);
                            setOutput(p.output);
                            setShowProjects(false);
                          }}
                          className="mt-2 text-[12px] font-semibold text-fuchsia-300"
                        >
                          Open →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-white/10 bg-black px-3.5 py-1.5 text-xs">
                    Nexora AI ▾
                  </span>
                  <span className="rounded-full border border-white/10 bg-black px-3.5 py-1.5 text-xs">
                    {active.name}
                  </span>
                </div>
                <div className="nexora-orb mx-auto mt-8 h-16 w-16 rounded-full" />
                <h1 className="mt-5 text-center text-2xl font-semibold">
                  Ready to Create Something New?
                </h1>
                <p className="mx-auto mt-2 max-w-md text-center text-sm text-lavender-200/75">
                  {active.description}
                </p>

                <div className="mx-auto mt-6 max-w-xl">
                  {active.id === "summarize" ? (
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={active.placeholder}
                      rows={6}
                      className="w-full rounded-2xl border border-lavender-300/35 bg-[#140c1e]/80 p-4 text-sm text-white placeholder:text-lavender-200/50 focus:outline-none"
                    />
                  ) : (
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && run()}
                      placeholder={active.placeholder}
                      className="w-full rounded-2xl border border-lavender-300/35 bg-[#140c1e]/80 p-4 text-sm text-white placeholder:text-lavender-200/50 focus:outline-none"
                    />
                  )}
                  <button
                    onClick={run}
                    disabled={busy || !input.trim()}
                    className="mt-3 w-full rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 py-3 text-sm font-semibold disabled:opacity-50"
                  >
                    {busy ? "Generating…" : `✦ ${active.action}`}
                  </button>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {TOOLS.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTool(t.id)}
                        className={`rounded-full border px-3 py-1.5 text-[11.5px] ${
                          tool === t.id
                            ? "border-fuchsia-400/60 bg-fuchsia-600/20 text-white"
                            : "border-white/10 bg-black text-lavender-200"
                        }`}
                      >
                        {t.tagline}
                      </button>
                    ))}
                  </div>
                </div>

                {output && (
                  <div className="glass-card mx-auto mt-6 max-w-xl rounded-2xl p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <b className="text-sm">Result</b>
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] text-lavender-300/70">
                          {live ? "Live Gemini AI" : "Demo mode"}
                        </span>
                        <button onClick={copyOutput} className="text-[12px] font-semibold text-fuchsia-300">
                          Copy
                        </button>
                      </span>
                    </div>
                    <pre className="output text-sm leading-relaxed text-lavender-200/90">{output}</pre>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-lavender-300/60">
        Nexora AI runs in demo mode by default. Add a Gemini API key on the server for live AI answers.
      </p>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="p-10 text-center">Loading Nexora AI…</main>}>
      <DashboardInner />
    </Suspense>
  );
}
