"use client";

import type { ReactNode } from "react";
import { ItemText } from "@/components/site/T";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Question } from "@/lib/site-data";
import { useEditing } from "@/panel/edit/Content";

/** A question from the admin panel's list, as a row. */
export const asRow = (question: Question) => ({
  q: <ItemText of={question} field="title" />,
  a: <ItemText of={question} field="answer" />,
});

/** Expandable questions; the first answer starts open so the pattern explains itself. */
export function QuestionList({ items }: { items: { q: ReactNode; a: ReactNode }[] }) {
  // While editing, every answer is open: a click on a question starts writing in it.
  const editing = useEditing();
  const open = editing
    ? ({ type: "multiple", defaultValue: items.map((_, index) => String(index)) } as const)
    : ({ type: "single", collapsible: true, defaultValue: "0" } as const);
  return (
    <Accordion key={open.type} {...open} className="border-t border-border">
      {items.map((item, index) => (
        <AccordionItem key={index} value={String(index)} className="border-b border-border">
          <AccordionTrigger className="cursor-pointer py-5 text-start font-serif text-xl hover:text-gold-deep hover:no-underline md:text-2xl">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-prose pb-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
