import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FAQ } from "@/types";

interface FaqSectionProps {
  faqs: { items: FAQ[]; categories: string[] };
}

function FaqItem({ faq }: { faq: FAQ }) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${faq.id}`;
  return (
    <li className="card-base overflow-hidden">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="text-sm font-bold text-card-foreground md:text-base">
            {faq.question}
          </span>
          <ChevronDown
            className={[
              "size-4 shrink-0 text-primary transition-transform duration-200",
              open ? "rotate-180" : "",
            ].join(" ")}
            aria-hidden="true"
          />
        </button>
      </h3>
      {open ? (
        <div id={panelId} className="border-t border-border px-5 py-4">
          {faq.answer ? (
            <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
          ) : null}
          {faq.bullets ? (
            <ul className="grid list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {faq.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [category, setCategory] = useState<string>(faqs.categories[0] ?? "");
  const visible = useMemo(
    () => faqs.items.filter((faq) => !category || faq.category === category),
    [faqs.items, category],
  );

  return (
    <section id="faqs" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading
          eyebrow="FAQs"
          title="Questions, Answered"
          subtitle="Everything about participation, mentorship, logistics and submissions."
        />

        <div className="mx-auto max-w-3xl">
          <label htmlFor="faq-category" className="sr-only">
            Filter by category
          </label>
          <select
            id="faq-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mb-6 w-full rounded-2xl border border-input bg-card px-4 py-3.5 text-sm font-semibold text-card-foreground"
          >
            {faqs.categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <ul className="grid gap-3">
            {visible.map((faq) => (
              <FaqItem key={faq.id} faq={faq} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
