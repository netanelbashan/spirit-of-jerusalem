import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/** Expandable questions; the first answer starts open so the pattern explains itself. */
export function QuestionList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible defaultValue="0" className="border-t border-border">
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
