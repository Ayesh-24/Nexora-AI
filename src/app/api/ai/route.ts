import { NextResponse } from "next/server";

// Optional live AI: if GEMINI_API_KEY is set in the environment, this route
// asks Gemini for a real answer. Without a key it returns { live: false }
// and the client falls back to the built-in demo engine.

const PROMPTS: Record<string, string> = {
  ideas:
    "You are Nexora AI's Idea Generator. Give 5 practical digital project ideas based on the user's skills/interests. For each: a name, what to build, who it is for, and a first step. Keep it encouraging and beginner friendly.",
  content:
    "You are Nexora AI's Website Content Creator. Write complete website copy for the described business: hero headline, sub-headline, call to action, about section, services (3 bullets), why choose us, and a footer line.",
  code:
    "You are Nexora AI's Code Assistant. Write clean, working code for the request with a short explanation of how it works. Use code blocks.",
  planner:
    "You are Nexora AI's Project Planner. Break the project into a week-by-week plan with clear tasks for each week. End with one golden rule.",
  career:
    "You are Nexora AI's Career Guide. Build a month-by-month roadmap for the user's goal with concrete actions each month. End with encouragement about getting the first client/job.",
  summarize:
    "You are Nexora AI's Document Summarizer. Summarize the text into clear bullet points of the key ideas. Keep it short.",
};

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json({ live: false, text: "" });
  }
  try {
    const body = await req.json();
    const tool = String(body.tool || "");
    const input = String(body.input || "").slice(0, 8000);
    const system = PROMPTS[tool];
    if (!system || !input.trim()) {
      return NextResponse.json({ live: false, text: "" });
    }
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${system}\n\nUser input:\n${input}` }] }],
        }),
      }
    );
    if (!res.ok) {
      return NextResponse.json({ live: false, text: "" });
    }
    const data = await res.json();
    const text =
      data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") || "";
    return NextResponse.json({ live: !!text, text });
  } catch {
    return NextResponse.json({ live: false, text: "" });
  }
}
