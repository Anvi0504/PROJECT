import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Brain,
  Sparkles,
  BarChart3,
  FileText,
  Users,
  ShieldCheck,
  Database,
} from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { aiFeatures } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PlaceIQ — AI Placement & Analytics Platform" },
      {
        name: "description",
        content:
          "PlaceIQ unifies AI resume analysis, ML placement prediction and live recruitment analytics for college placement cells, students and recruiters.",
      },
      { property: "og:title", content: "PlaceIQ — AI Placement & Analytics Platform" },
      {
        property: "og:description",
        content:
          "AI resume scoring, ML placement prediction and real-time placement dashboards in one platform.",
      },
    ],
  }),
  component: Landing,
});

const pillars = [
  {
    icon: Sparkles,
    title: "Generative AI",
    body: "Resume analysis, ATS scoring, JD matching, interview questions and cover letters.",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    body: "Placement prediction, company recommendation, salary bands and at-risk detection.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    body: "Branch-wise placement, hiring funnels, package distribution and skill trends.",
  },
  {
    icon: FileText,
    title: "PDF Reporting",
    body: "One-click resumes, offer letters, interview schedules and annual reports.",
  },
];

const roles = [
  { icon: Users, name: "Student", body: "Readiness score, AI resume tools, applications, offers." },
  { icon: ShieldCheck, name: "Recruiter", body: "Post jobs, screen applicants, run selection funnels." },
  { icon: BarChart3, name: "Placement Officer", body: "Institution-wide KPIs, drives and reporting." },
  { icon: Database, name: "Administrator", body: "Roles, access control, data and audit logs." },
];

function Landing() {
  return (
    <div className="min-h-screen">
      <header className="bg-hero-gradient text-primary-foreground">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="font-display text-lg font-semibold">PlaceIQ</span>
          <div className="flex items-center gap-2">
            <Link
              to="/dashboard"
              className="rounded-lg px-3 py-2 text-sm text-primary-foreground/85 transition-colors hover:bg-white/10"
            >
              Analytics
            </Link>
            <Link
              to="/ai-tools"
              className="rounded-lg px-3 py-2 text-sm text-primary-foreground/85 transition-colors hover:bg-white/10"
            >
              AI Toolkit
            </Link>
            <Link
              to="/dashboard"
              className="rounded-lg bg-accent-gradient px-4 py-2 text-sm font-medium text-accent-foreground"
            >
              Open console
            </Link>
          </div>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
              Final-year project · AI + ML + Analytics
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] md:text-5xl">
              The intelligent placement cell, <span className="text-gradient">end to end</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-primary-foreground/80">
              A single console where students improve resumes with AI, recruiters run hiring drives,
              and the placement cell tracks every KPI with live analytics and generated reports.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gradient px-5 py-3 text-sm font-semibold text-accent-foreground"
              >
                View live dashboard <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/predictions"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10"
              >
                Explore ML models
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {[
                ["87.4%", "Placement rate"],
                ["8.6 LPA", "Average package"],
                ["22 LPA", "Highest package"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl font-semibold">{v}</dt>
                  <dd className="text-xs text-primary-foreground/70">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <img
            src={heroImage}
            alt="Placement analytics dashboards with charts and network graphs"
            width={1600}
            height={1104}
            className="w-full rounded-2xl border border-white/15 shadow-elevated"
          />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-semibold">Four layers, one product</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Every module is wired into the same student, job and application data model.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, body }) => (
            <article key={title} className="surface-card p-5">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent-gradient text-accent-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-semibold">AI features shipped</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aiFeatures.map((f) => (
              <article key={f.title} className="surface-card p-5">
                <h3 className="font-display text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-semibold">Built for four roles</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map(({ icon: Icon, name, body }) => (
            <article key={name} className="surface-card p-5">
              <Icon className="size-5 text-primary" />
              <h3 className="mt-3 font-semibold">{name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted-foreground">
          <span className="font-display font-semibold text-foreground">PlaceIQ</span>
          <span>Campus Placement Intelligence · Demo data</span>
        </div>
      </footer>
    </div>
  );
}
