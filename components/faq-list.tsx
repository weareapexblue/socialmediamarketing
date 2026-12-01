import { FaqItem } from "@/lib/schema";

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details key={item.question} className="group rounded-2xl border border-ocean/15 bg-white p-5 shadow-soft">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
            {item.question}
            <span aria-hidden="true" className="shrink-0 text-xl text-ocean group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden shrink-0 text-xl text-ocean group-open:inline">−</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
