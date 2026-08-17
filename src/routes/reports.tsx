import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { reports } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "PDF Reports & Documents | PlaceIQ" },
      {
        name: "description",
        content:
          "Generate placement statistics, offer letters, interview schedules, AI resume reports and the placement cell annual report as PDFs.",
      },
      { property: "og:title", content: "PDF Reports & Documents | PlaceIQ" },
      {
        property: "og:description",
        content: "One-click PDF generation for placement, recruiter and student reports.",
      },
    ],
  }),
  component: Reports,
});

function Reports() {
  return (
    <AppShell title="Reports" subtitle="Server-generated PDFs from live placement data">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map((r) => (
          <article key={r.name} className="surface-card flex flex-col p-5">
            <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <FileText className="size-5" />
            </span>
            <h2 className="mt-4 font-display text-base font-semibold">{r.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {r.type} · {r.pages} pages
            </p>
            <button className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
              <Download className="size-4" /> Generate PDF
            </button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
