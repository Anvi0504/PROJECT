import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { students } from "@/lib/mock-data";

export const Route = createFileRoute("/students")({
  head: () => ({
    meta: [
      { title: "Student Directory & Readiness | PlaceIQ" },
      {
        name: "description",
        content:
          "Track every student's placement readiness score, CGPA, resume strength, application status and mentoring risk level in one directory.",
      },
      { property: "og:title", content: "Student Directory & Readiness | PlaceIQ" },
      {
        property: "og:description",
        content: "Readiness scores, statuses and risk flags across the placement cohort.",
      },
    ],
  }),
  component: Students,
});

const statusStyles: Record<string, string> = {
  Placed: "bg-success/15 text-success",
  Interviewing: "bg-primary/10 text-primary",
  Applying: "bg-secondary text-secondary-foreground",
  "Not Ready": "bg-destructive/15 text-destructive",
};

function Students() {
  const placed = students.filter((s) => s.status === "Placed").length;
  const avgScore = Math.round(students.reduce((a, s) => a + s.score, 0) / students.length);

  return (
    <AppShell
      title="Students"
      subtitle={`${students.length} profiles in the current cohort`}
      actions={
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search students…"
            className="rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="surface-card p-5">
          <p className="text-sm text-muted-foreground">Placed</p>
          <p className="mt-2 font-display text-3xl font-semibold">{placed}</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-sm text-muted-foreground">Average readiness</p>
          <p className="mt-2 font-display text-3xl font-semibold">{avgScore}</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-sm text-muted-foreground">At-risk students</p>
          <p className="mt-2 font-display text-3xl font-semibold text-destructive">
            {students.filter((s) => s.risk !== "Low").length}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {students.map((s) => (
          <article key={s.name} className="surface-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold">{s.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {s.branch} · CGPA {s.cgpa}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[s.status]}`}
              >
                {s.status}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Placement readiness</span>
                <span className="font-semibold text-foreground">{s.score}%</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-accent-gradient" style={{ width: `${s.score}%` }} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Risk: {s.risk}</span>
              <button className="rounded-md border border-input px-2.5 py-1.5 font-medium transition-colors hover:bg-muted">
                View profile
              </button>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
