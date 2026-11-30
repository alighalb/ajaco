"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible defaultValue={items[0]?.question} className="space-y-3">
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.question}
          value={item.question}
          className="overflow-hidden rounded-2xl border border-steel-200 bg-white data-[state=open]:border-brand-600"
        >
          <AccordionPrimitive.Header asChild>
            <h3>
              <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 p-5 text-start text-lg font-bold">
                {item.question}
                <Plus
                  className="size-5 shrink-0 text-brand-600 transition-transform group-data-[state=open]:rotate-45"
                  aria-hidden="true"
                />
              </AccordionPrimitive.Trigger>
            </h3>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 leading-relaxed text-steel-600">{item.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
