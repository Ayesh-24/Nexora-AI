// Nexora AI — demo AI engine (works without any API key).
// If a GEMINI_API_KEY is set on the server, /api/ai uses real Gemini instead.

export type ToolId =
  | "ideas"
  | "content"
  | "code"
  | "planner"
  | "career"
  | "summarize";

export interface ToolDef {
  id: ToolId;
  name: string;
  tagline: string;
  description: string;
  placeholder: string;
  action: string;
}

export const TOOLS: ToolDef[] = [
  {
    id: "ideas",
    name: "AI Idea Generator",
    tagline: "Fresh project ideas",
    description:
      "Stuck for a project idea? Get fresh, practical ideas matched to your skills and interests.",
    placeholder: "Your skills & interests… e.g. web design, students, Pakistan",
    action: "Generate Ideas",
  },
  {
    id: "content",
    name: "Website Content Creator",
    tagline: "Copy in seconds",
    description:
      "Generate headlines, sections and full website copy in seconds, in your tone.",
    placeholder: "Describe the website… e.g. a clothing brand for women in Lahore",
    action: "Create Content",
  },
  {
    id: "code",
    name: "AI Code Assistant",
    tagline: "Write & fix code",
    description:
      "Write, explain and fix code with an AI partner that understands your project.",
    placeholder: "What should the code do? e.g. a login form with validation in JavaScript",
    action: "Write Code",
  },
  {
    id: "planner",
    name: "AI Project Planner",
    tagline: "Steps & timelines",
    description:
      "Break any idea into clear steps, timelines and tasks — automatically.",
    placeholder: "Your project… e.g. build a food delivery website in 4 weeks",
    action: "Make a Plan",
  },
  {
    id: "career",
    name: "AI Career Guidance",
    tagline: "Your roadmap",
    description:
      "Personal roadmaps for skills, freelancing and tech careers, step by step.",
    placeholder: "Your goal… e.g. become a freelance web developer in 6 months",
    action: "Build Roadmap",
  },
  {
    id: "summarize",
    name: "Document Summarizer",
    tagline: "Short & clear",
    description:
      "Paste any long document and get a clear, short summary instantly.",
    placeholder: "Paste your document text here…",
    action: "Summarize",
  },
];

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function seedOf(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

function titleCase(s: string): string {
  return s
    .trim()
    .split(/\s+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

// ---------- Demo generators ----------

function genIdeas(input: string): string {
  const seed = seedOf(input);
  const topics = input
    .split(/[,;]/)
    .map((t) => t.trim())
    .filter(Boolean);
  const t1 = topics[0] || "your interest";
  const t2 = topics[1] || "students";
  const t3 = topics[2] || "local users";
  const formats = [
    "a simple web app",
    "a mobile-friendly website",
    "a WhatsApp-based service",
    "a dashboard tool",
    "a booking platform",
    "a learning platform",
    "a marketplace",
    "a tracker app",
  ];
  const angles = [
    "with AI recommendations",
    "with Urdu + English support",
    "with offline mode",
    "with a free starter plan",
    "with shareable results",
    "with daily reminders",
  ];
  const lines: string[] = [];
  lines.push(`Here are 5 project ideas based on "${input}":\n`);
  for (let i = 0; i < 5; i++) {
    const fmt = pick(formats, seed + i * 7);
    const ang = pick(angles, seed + i * 13);
    const focus = [t1, t2, t3][i % 3];
    lines.push(
      `${i + 1}. **${titleCase(focus)} Helper** — Build ${fmt} for ${focus} ${ang}. Start with one core feature, launch to 10 real users, then improve from feedback.`
    );
  }
  lines.push(
    "\nTip: pick the idea you can finish in 2–3 weeks. A finished small project beats a big unfinished one."
  );
  return lines.join("\n");
}

function genContent(input: string): string {
  const name = titleCase(input.replace(/^(a|an|the)\s+/i, "").slice(0, 48)) || "Your Brand";
  return [
    `Website copy for: ${input}\n`,
    `**Hero headline:** Welcome to ${name} — Quality You Can Trust`,
    `**Sub-headline:** We make it simple, fast and affordable. Join hundreds of happy customers who already made the switch.`,
    `**Call to action:** Get Started Today\n`,
    `**About section:** ${name} started with one goal — to give customers a better experience without the high price. We focus on quality, honest pricing and support that actually replies.`,
    `**Services section:**`,
    `• Fast, reliable service — delivered on time, every time`,
    `• Honest, transparent pricing — no hidden charges`,
    `• Friendly support — real answers, not copy-paste replies\n`,
    `**Why choose us:** We treat every order like our own. That is why most of our customers come back — and bring their friends.`,
    `**Footer line:** © ${new Date().getFullYear()} ${name}. All rights reserved.`,
  ].join("\n");
}

function genCode(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("login") || lower.includes("form")) {
    return [
      "Here is a clean login form with validation (HTML + JavaScript):\n",
      "```html",
      '<form id="loginForm">',
      '  <input type="email" id="email" placeholder="Email" required />',
      '  <input type="password" id="password" placeholder="Password" required />',
      '  <p id="error" style="color:red"></p>',
      '  <button type="submit">Login</button>',
      "</form>",
      "<script>",
      'document.getElementById("loginForm").addEventListener("submit", (e) => {',
      "  e.preventDefault();",
      '  const email = document.getElementById("email").value.trim();',
      '  const pass = document.getElementById("password").value;',
      '  const err = document.getElementById("error");',
      '  if (!email.includes("@")) { err.textContent = "Enter a valid email."; return; }',
      '  if (pass.length < 6) { err.textContent = "Password must be 6+ characters."; return; }',
      '  err.textContent = "";',
      '  alert("Login successful!");',
      "});",
      "</script>",
      "```",
      "\nHow it works: the form checks the email format and password length before submitting, and shows a clear error message instead of failing silently.",
    ].join("\n");
  }
  if (lower.includes("python")) {
    return [
      "Here is a starter Python solution for your task:\n",
      "```python",
      "def main():",
      `    task = "${input.replace(/"/g, "'").slice(0, 80)}"`,
      "    print(f\"Working on: {task}\")",
      "    # Step 1: collect input",
      "    # Step 2: process the data",
      "    # Step 3: show the result",
      "",
      'if __name__ == "__main__":',
      "    main()",
      "```",
      "\nTell me more detail (inputs, expected output) and I will write the full working code.",
    ].join("\n");
  }
  return [
    "Here is a starter JavaScript solution:\n",
    "```javascript",
    "// " + input.slice(0, 80),
    "function solve(input) {",
    "  // 1. Validate the input",
    "  if (!input) return null;",
    "  // 2. Process it",
    "  const result = String(input).trim();",
    "  // 3. Return the result",
    "  return result;",
    "}",
    "",
    'console.log(solve("test"));',
    "```",
    "\nShare the exact inputs and expected output, and I will complete the logic for you.",
  ].join("\n");
}

function genPlanner(input: string): string {
  const weeksMatch = input.match(/(\d+)\s*weeks?/i);
  const weeks = weeksMatch ? Math.min(12, Math.max(1, parseInt(weeksMatch[1], 10))) : 4;
  const phases = [
    ["Research & define", "Write down the goal, target users and must-have features. Sketch the main screens on paper."],
    ["Design", "Create the UI design (colors, layout, logo). Get feedback from 2–3 people before building."],
    ["Build core features", "Develop the main feature first — the one thing users come for. Keep everything else simple."],
    ["Test & fix", "Test on a real phone and computer. Fix bugs, check speed and spelling."],
    ["Launch", "Deploy the project, share the link, and collect feedback from first users."],
    ["Improve", "Add the most-requested feature. Write a short case study for your portfolio."],
  ];
  const lines: string[] = [`Project plan for: ${input}\n`];
  for (let w = 1; w <= weeks; w++) {
    const phase = phases[Math.min(phases.length - 1, Math.floor(((w - 1) / weeks) * phases.length))];
    lines.push(`**Week ${w} — ${phase[0]}**`);
    lines.push(phase[1]);
    lines.push("");
  }
  lines.push("Golden rule: finish a small working version first, then improve it. Done is better than perfect.");
  return lines.join("\n");
}

function genCareer(input: string): string {
  const monthsMatch = input.match(/(\d+)\s*months?/i);
  const months = monthsMatch ? Math.min(12, Math.max(1, parseInt(monthsMatch[1], 10))) : 6;
  const steps = [
    ["Learn the basics", "Master the fundamentals with free courses. Practice 1–2 hours daily — consistency beats long rare sessions."],
    ["Build small projects", "Build 3 small projects and put them on GitHub. Each project should solve one real problem."],
    ["Build your portfolio", "Make a simple portfolio website showing your projects with screenshots and live links."],
    ["Start freelancing", "Create profiles on Fiverr/Upwork with 2–3 focused gigs. Price low at first to win reviews."],
    ["Grow your skills", "Learn one advanced topic (framework, AI tools, automation) and add it to your services."],
    ["Scale up", "Raise prices slowly, ask happy clients for reviews, and post your work on LinkedIn weekly."],
  ];
  const lines: string[] = [`Career roadmap for: ${input}\n`];
  for (let m = 1; m <= months; m++) {
    const step = steps[Math.min(steps.length - 1, Math.floor(((m - 1) / months) * steps.length))];
    lines.push(`**Month ${m} — ${step[0]}**`);
    lines.push(step[1]);
    lines.push("");
  }
  lines.push("Remember: your first client is the hardest. After 3–5 good reviews, work starts coming to you.");
  return lines.join("\n");
}

function genSummarize(input: string): string {
  const clean = input.replace(/\s+/g, " ").trim();
  if (clean.length < 120) {
    return "This text is already short. Here it is in one line:\n\n" + clean;
  }
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
  const freq = new Map<string, number>();
  clean
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .forEach((w) => {
      if (w.length > 3) freq.set(w, (freq.get(w) || 0) + 1);
    });
  const scored = sentences.map((s, i) => {
    const words = s.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/);
    const score = words.reduce((a, w) => a + (freq.get(w) || 0), 0) / Math.max(1, words.length);
    return { s: s.trim(), i, score };
  });
  const top = [...scored]
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(5, Math.max(2, Math.ceil(sentences.length / 4))))
    .sort((a, b) => a.i - b.i);
  const words = clean.split(/\s+/).length;
  return [
    `Summary (${words} words → ${top.length} key points):\n`,
    ...top.map((t) => "• " + t.s),
  ].join("\n");
}

export function demoGenerate(tool: ToolId, input: string): string {
  switch (tool) {
    case "ideas":
      return genIdeas(input);
    case "content":
      return genContent(input);
    case "code":
      return genCode(input);
    case "planner":
      return genPlanner(input);
    case "career":
      return genCareer(input);
    case "summarize":
      return genSummarize(input);
  }
}

// Try the server AI route first (real Gemini when a key is configured);
// fall back to the built-in demo engine.
export async function generate(tool: ToolId, input: string): Promise<{ text: string; live: boolean }> {
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool, input }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.text === "string" && data.text.trim()) {
        return { text: data.text, live: !!data.live };
      }
    }
  } catch {
    // fall through to demo
  }
  return { text: demoGenerate(tool, input), live: false };
}
