import { createFileRoute } from "@tanstack/react-router";
import { MapPin, CalendarClock, IndianRupee } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { funnel, jobs } from "@/lib/mock-data";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs & Applications | PlaceIQ" },
      {
        name: "description",
        content:
          "Browse open campus drives with AI job-description match scores, track application stages and monitor recruiter selection funnels.",
      },
      { property: "og:title", content: "Jobs & Applications | PlaceIQ" },
      {
        property: "og:description",
        content: "Open drives, AI match scores and application stage tracking.",
      },
    ],
  }),
  component: Jobs,
});

function Jobs() {
  return (
    <AppShell
      title="Jobs & Applications"
      subtitle="AI match score is computed from your parsed resume against each job description"
      actions={
        <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
          Post a job
        </button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          {jobs.map((job) => (
            <article key={job.id} className="surface-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">{job.id}</p>
                  <h2 className="font-display text-lg font-semibold">{job.role}</h2>
                  <p className="text-sm text-muted-foreground">{job.company}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl font-semibold text-primary">{job.match}%</p>
                  <p className="text-xs text-muted-foreground">AI match</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" /> {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <IndianRupee className="size-4" /> {job.ctc}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="size-4" /> Closes {job.deadline}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="rounded-lg border border-input px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">
                    Analyse JD
                  </button>
                  <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                    Apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-4">
          <section className="surface-card p-5">
            <h2 className="font-display text-base font-semibold">My application funnel</h2>
            <div className="mt-4 space-y-3">
              {funnel.map((s, i) => (
                <div key={s.stage} className="flex items-center gap-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{s.stage}</p>
                    <p className="text-xs text-muted-foreground">{s.count} students institution-wide</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card p-5">
            <h2 className="font-display text-base font-semibold">Upcoming interviews</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Amazon · SDE-1", "10 Feb, 09:30 · Online"],
                ["Zoho · MTS Round 2", "12 Feb, 11:00 · Campus"],
                ["Freshworks · HR", "15 Feb, 14:00 · Online"],
              ].map(([t, d]) => (
                <li key={t} className="rounded-lg bg-muted/60 px-3 py-2.5">
                  <p className="font-medium">{t}</p>
                  <p className="text-xs text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
