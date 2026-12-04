import { marqueeItems } from "@/lib/nav";

export default function Marquee() {
  return (
    <div className="bg-stone-100 border-b border-black/5 overflow-hidden py-2">
      <div className="animate-marquee whitespace-nowrap">
        {marqueeItems.map((text) => (
          <span key={text} className="inline-flex items-center gap-3 px-6 text-xs font-medium text-stone-700">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]"></span>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
