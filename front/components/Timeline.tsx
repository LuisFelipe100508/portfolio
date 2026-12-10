import type { TimelineEntry } from "@/lib/types";

const kindLabel: Record<TimelineEntry["kind"], string> = {
  education: "Formação",
  work: "Experiência",
};

type TimelineProps = {
  entries: TimelineEntry[];
};

export default function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-border pl-8">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[2.4rem] top-1.5 h-3 w-3 rounded-full bg-accent-gradient ring-4 ring-background"
          />
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-cyan">
            {kindLabel[entry.kind]}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold">{entry.title}</h2>
          <p className="text-muted">{entry.organization}</p>
          <p className="mt-1 text-sm text-muted">{entry.period}</p>
          <p className="mt-3 max-w-2xl text-muted">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}