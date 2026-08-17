import { createFileRoute } from "@tanstack/react-router";
import { Upload, FileSearch, Bot, MessageSquareQuote, Wand2, Target } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { aiFeatures } from "@/lib/mock-data";

export const Route = createFileRoute("/ai-tools")({
  head: () => ({
    meta: [
      { title: "AI Resume & Career Toolkit | PlaceIQ" },
      {
        name: "description",
        content:
          "AI resume analyzer with ATS scoring, job-description matching, interview question generation, cover letter drafting and a career chatbot.",
      },
      { property: "og:title", content: "AI Resume & Career Toolkit | PlaceIQ" },
      {
        property: "og:description",
        content: "Resume score, ATS checks, JD match and AI-generated interview prep.",
      },
    ],
  }),
  component: AiTools,
});

const scores = [
  { label: "Resume score", value: 82 },
  { label: "ATS compatibility", value: 74 },
  { label: "JD match (Amazon SDE-1)", value: 91 },
  { label: "Skill coverage", value: 68 },
];

const suggestions = [
  "Quantify impact in your internship bullet points (e.g. \"reduced load time by 38%\").",
  "Add a Projects section with 2 deployed links — recruiters filter on this.",
  "Missing keywords for the target JD: system design, distributed caching, unit testing.",
  "Move the Skills block above Education for ATS parsing order.",
];

const chat = [
  { role: "user", text: "Am I ready for the Amazon drive next week?" },
  {
    role: "ai",
    text: "Your DSA score (82) clears the bar, but your system-design coverage is thin. Do 3 mock design rounds and add one scalable project to your resume — predicted selection probability rises from 0.41 to 0.63.",
  },
];

function AiTools() {
  return (
    <AppShell
      title="AI Toolkit"
      subtitle="Powered by an LLM over your parsed resume and live job descriptions"
      actions={
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
          <Upload className="size-4" /> Upload resume
        </button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <section className="surface-card p-5">
          <div className="flex items-center gap-2">
            <FileSearch className="size-5 text-primary" />
            <h2 className="font-display text-base font-semibold">Resume analysis</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            aarav_menon_resume.pdf · parsed 4 sections, 21 skills
          </p>
          <div className="mt-5 space-y-4">
            {scores.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="font-semibold">{s.value}%</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-accent-gradient" style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card p-5">
          <div className="flex items-center gap-2">
            <Wand2 className="size-5 text-primary" />
            <h2 className="font-display text-base font-semibold">AI improvement suggestions</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            {suggestions.map((s) => (
              <li key={s} className="flex gap-3 rounded-lg bg-muted/60 p-3">
                <Target className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <button className="mt-5 w-full rounded-lg border border-input py-2.5 text-sm font-medium transition-colors hover:bg-muted">
            Generate AI resume report (PDF)
          </button>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <section className="surface-card p-5">
          <div className="flex items-center gap-2">
            <MessageSquareQuote className="size-5 text-primary" />
            <h2 className="font-display text-base font-semibold">Generated interview questions</h2>
          </div>
          <ol className="mt-4 space-y-2.5 text-sm">
            {[
              "Design a rate limiter for a public API. What data structures would you pick?",
              "Explain the trade-offs between optimistic and pessimistic locking in MySQL.",
              "Walk me through how your ML placement predictor handles class imbalance.",
              "Tell me about a time you disagreed with a teammate on a technical decision.",
            ].map((q, i) => (
              <li key={q} className="flex gap-3 rounded-lg border border-border p-3">
                <span className="font-display text-sm font-semibold text-accent">{i + 1}</span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="surface-card flex flex-col p-5">
          <div className="flex items-center gap-2">
            <Bot className="size-5 text-primary" />
            <h2 className="font-display text-base font-semibold">Career chatbot</h2>
          </div>
          <div className="mt-4 flex-1 space-y-3">
            {chat.map((m) => (
              <div
                key={m.text}
                className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-sm ${
                  m.role === "user"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              placeholder="Ask about drives, skills or resume…"
              className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              Send
            </button>
          </div>
        </section>
      </div>

      <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aiFeatures.map((f) => (
          <article key={f.title} className="surface-card p-5">
            <h3 className="font-display text-sm font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
