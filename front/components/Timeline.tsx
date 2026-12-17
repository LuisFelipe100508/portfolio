"use client";

import { m } from "motion/react";

import type { TimelineEntry } from "@/lib/types";

import Reveal from "./Reveal";

const kindLabel: Record<TimelineEntry["kind"], string> = {
  education: "Formação",
  work: "Experiência",
};

type TimelineProps = {
  entries: TimelineEntry[];
};

export default function Timeline({ entries }: TimelineProps) {
  return (
    <div className="relative">
      {/* Trilho cinza fixo e linha colorida que se desenha por cima */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-0.5 bg-border"
      />
      <m.span
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-0.5 origin-top bg-accent-gradient"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <ol className="space-y-10 pl-8">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.period}`} className="relative">
            <m.span
              aria-hidden="true"
              className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full bg-accent-gradient ring-4 ring-background"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.3, ease: "backOut" }}
            />

            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-primary">
                {kindLabel[entry.kind]}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold">
                {entry.title}
              </h2>
              <p className="text-muted">{entry.organization}</p>
              <p className="mt-1 text-sm text-muted">{entry.period}</p>
              <p className="mt-3 max-w-2xl text-muted">{entry.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}