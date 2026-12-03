import type { ReactNode } from "react";
import { Sprig } from "./Botanical";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pt-16 pb-12 text-center md:px-10 md:pt-24 md:pb-16">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 text-5xl leading-[1.05] text-balance md:text-7xl">{title}</h1>
      <Sprig className="mx-auto mt-7" />
      {lead && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{lead}</p>}
      {children}
    </section>
  );
}

export function PlaceholderTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block border border-dashed border-gold-deep/60 px-2.5 py-1 text-[0.62rem] tracking-[0.2em] text-gold-deep uppercase">
      {children}
    </span>
  );
}
