import { Plus } from "lucide-react";

/** Native <details> accordion — no client JS, keyboard accessible. */
export default function WhyFAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[#dfe7e3] border-y border-[#dfe7e3]">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5 lg:py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-[17px] lg:text-[19px] font-semibold text-[#001011] leading-snug">{q}</span>
            <span className="mt-0.5 shrink-0 w-8 h-8 rounded-full border border-[#cfd9d4] flex items-center justify-center text-[#06811d] transition-transform duration-200 group-open:rotate-45">
              <Plus className="w-4 h-4" />
            </span>
          </summary>
          <p className="mt-4 pr-12 text-[15px] lg:text-[16px] leading-[1.8] text-[#555555]">{a}</p>
        </details>
      ))}
    </div>
  );
}
