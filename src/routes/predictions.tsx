import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { mlModels, students } from "@/lib/mock-data";

export const Route = createFileRoute("/predictions")({
  head: () => ({
    meta: [
      { title: "ML Predictions & Model Metrics | PlaceIQ" },
      {
        name: "description",
        content:
          "Placement prediction, company recommendation, salary band estimation and at-risk student detection with per-model accuracy metrics.",
      },
      { property: "og:title", content: "ML Predictions & Model Metrics | PlaceIQ" },
      {
        property: "og:description",
        content: "Model accuracy, feature importance and per-student placement probabilities.",
      },
    ],
  }),
  component: Predictions,
});

const featureImportance = [
  { feature: "CGPA", weight: 0.27 },
  { feature: "Resume score", weight: 0.21 },
  { feature: "DSA rating", weight: 0.18 },
  { feature: "Internships", weight: 0.14 },
  { feature: "Backlogs", weight: 0.11 },
  { feature: "Communication", weight: 0.09 },
];

const recommendations = [
  { company: "Zoho", fit: 0.92, reason: "Strong C++/DBMS profile, past hires from same branch" },
  { company: "Freshworks", fit: 0.86, reason: "SQL + analytics projects match the JD closely" },
  { company: "TCS Digital", fit: 0.79, reason: "CGPA and aptitude within selection band" },
];

const riskStyles: Record<string, string> = {
  Low: "bg-success/15 text-success",
  Medium: "bg-warning/20 text-warning-foreground",
  High: "bg-destructive/15 text-destructive",
};

function Predictions() {
  return (
    <AppShell
      title="ML Predictions"
      subtitle="Models trained on 5 years of historical placement records"
      actions={
        <button className="rounded-lg border border-input px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">
          Retrain models
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {mlModels.map((m) => (
          <article key={m.name} className="surface-card p-5">
            <p className="text-sm font-medium">{m.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{m.algo}</p>
            <p className="mt-4 font-display text-3xl font-semibold text-primary">{m.accuracy}%</p>
            <p className="mt-2 text-xs text-muted-foreground">{m.target}</p>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="surface-card p-5">
          <h2 className="font-display text-base font-semibold">Feature importance — placement model</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="feature"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Bar isAnimationActive={false} dataKey="weight" fill="var(--chart-1)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="surface-card p-5">
          <h2 className="font-display text-base font-semibold">Company recommendations</h2>
          <p className="mt-1 text-sm text-muted-foreground">For Aarav Menon · CSE · CGPA 8.9</p>
          <div className="mt-4 space-y-3">
            {recommendations.map((r) => (
              <div key={r.company} className="rounded-lg border border-border p-3.5">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{r.company}</p>
                  <span className="font-display text-sm font-semibold text-accent">
                    {(r.fit * 100).toFixed(0)}% fit
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{r.reason}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="surface-card mt-4 overflow-hidden">
        <h2 className="border-b border-border px-5 py-4 font-display text-base font-semibold">
          Per-student predictions
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Student</th>
                <th className="px-5 py-3 font-medium">Branch</th>
                <th className="px-5 py-3 font-medium">CGPA</th>
                <th className="px-5 py-3 font-medium">Placement probability</th>
                <th className="px-5 py-3 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.name} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">{s.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s.branch}</td>
                  <td className="px-5 py-3">{s.cgpa}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-accent-gradient"
                          style={{ width: `${s.score}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{(s.score / 100).toFixed(2)}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${riskStyles[s.risk]}`}
                    >
                      {s.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
