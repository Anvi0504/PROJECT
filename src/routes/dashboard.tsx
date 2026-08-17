import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GraduationCap, IndianRupee, Trophy, Building2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/StatCard";
import {
  branchWise,
  companies,
  funnel,
  packageBuckets,
  placementTrend,
  skillRadar,
} from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Placement Analytics Dashboard | PlaceIQ" },
      {
        name: "description",
        content:
          "Live placement KPIs: placement percentage, average and highest package, branch-wise hiring, application funnel and skill trends.",
      },
      { property: "og:title", content: "Placement Analytics Dashboard | PlaceIQ" },
      {
        property: "og:description",
        content: "Branch-wise placement, package distribution and selection funnel analytics.",
      },
    ],
  }),
  component: Dashboard,
});

const pieColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
];

const tooltipStyle = {
  backgroundColor: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--card-foreground)",
} as const;

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`surface-card p-5 ${className}`}>
      <h2 className="font-display text-base font-semibold">{title}</h2>
      <div className="mt-4 h-64">{children}</div>
    </section>
  );
}

function Dashboard() {
  return (
    <AppShell
      title="Placement Analytics"
      subtitle="Academic year 2025-26 · updated 2 minutes ago"
      actions={
        <div className="flex gap-2">
          <button className="rounded-lg border border-input px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">
            Filter: All branches
          </button>
          <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Export PDF
          </button>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Placement rate" value="87.4%" delta={6.2} icon={GraduationCap} hint="vs last year" />
        <StatCard label="Average package" value="₹8.6 LPA" delta={11.5} icon={IndianRupee} hint="all offers" />
        <StatCard label="Highest package" value="₹22 LPA" delta={0} icon={Trophy} hint="Amazon SDE-1" />
        <StatCard label="Companies visited" value="64" delta={-3.1} icon={Building2} hint="drives closed: 41" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel title="Offers vs applications" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={placementTrend}>
              <defs>
                <linearGradient id="gOffers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="gApps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area isAnimationActive={false}
                type="monotone"
                dataKey="applications"
                stroke="var(--chart-1)"
                fill="url(#gApps)"
                strokeWidth={2}
              />
              <Area isAnimationActive={false}
                type="monotone"
                dataKey="offers"
                stroke="var(--chart-2)"
                fill="url(#gOffers)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Package distribution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                isAnimationActive={false}
                data={packageBuckets}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="50%"
                outerRadius="80%"
                paddingAngle={3}
              >
                {packageBuckets.map((entry, i) => (
                  <Cell key={entry.name} fill={pieColors[i % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel title="Branch-wise placement">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branchWise}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="branch" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar isAnimationActive={false} dataKey="total" fill="var(--muted)" radius={[6, 6, 0, 0]} />
              <Bar isAnimationActive={false} dataKey="placed" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Selection funnel">
          <div className="flex h-full flex-col justify-center gap-3">
            {funnel.map((s) => (
              <div key={s.stage}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{s.stage}</span>
                  <span className="text-muted-foreground">{s.count}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent-gradient"
                    style={{ width: `${(s.count / (funnel[0]?.count ?? 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Cohort skill strength">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillRadar} outerRadius="72%">
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <Radar isAnimationActive={false}
                dataKey="score"
                stroke="var(--chart-2)"
                fill="var(--chart-2)"
                fillOpacity={0.35}
              />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <section className="surface-card mt-4 overflow-hidden">
        <h2 className="border-b border-border px-5 py-4 font-display text-base font-semibold">
          Company-wise hiring
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">CTC</th>
                <th className="px-5 py-3 font-medium">Hires</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c) => (
                <tr key={c.name} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">{c.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{c.role}</td>
                  <td className="px-5 py-3">{c.ctc}</td>
                  <td className="px-5 py-3">{c.hires}</td>
                  <td className="px-5 py-3">
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                      {c.status}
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
