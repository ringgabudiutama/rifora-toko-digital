import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y rounded-[20px] border bg-white">
      {faqs.map((f, i) => (
        <details key={f.id} open={i === 0} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">{f.question}<ChevronDown size={20} className="shrink-0 text-primary transition group-open:rotate-180" /></summary>
          <p className="max-w-[62ch] pb-6 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
