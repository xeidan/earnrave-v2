"use client";

import { useState } from "react";
import { AlertCircle, Calculator, ImageIcon } from "lucide-react";
import type { LessonBlock } from "./types";

export function LessonBlockRenderer({
block,
isDark,
}: {
block: LessonBlock;
isDark: boolean;
}) {
const [imgBroken, setImgBroken] = useState(false);

const subCardBg = isDark
? "border-white/[0.07] bg-[#090C0B]"
: "border-slate-200/80 bg-slate-50";
const mutedText = isDark ? "text-neutral-300" : "text-slate-700";
const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

if (block.type === "paragraph") {
return <p className={`text-sm leading-7 ${mutedText}`}>{block.text}</p>;
}

if (block.type === "list") {
return (
  <ul className={`space-y-2 rounded-2xl border p-4 text-sm leading-6 ${subCardBg} ${mutedText}`}>
    {block.items.map((item) => (
      <li key={item} className="flex items-start gap-2.5">
        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2B1]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
}

if (block.type === "callout") {
return (
  <div className="rounded-2xl border border-[#00D2B1]/30 bg-[#00D2B1]/[0.06] p-4">
    <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
      <AlertCircle size={14} />
      <span>{block.title}</span>
    </div>
    <p className={`mt-1.5 text-sm leading-6 ${mutedText}`}>{block.text}</p>
  </div>
);
}

if (block.type === "formula") {
return (
  <div className={`rounded-2xl border p-4 ${subCardBg}`}>
    <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
      <Calculator size={14} />
      <span>{block.label}</span>
    </div>
    <p className="mt-2 rounded-xl bg-black/30 px-3.5 py-2.5 font-mono text-xs sm:text-sm text-white">
      {block.formula}
    </p>
    {block.note && <p className={`mt-2 text-xs ${subtleText}`}>{block.note}</p>}
  </div>
);
}

return (
<figure className={`overflow-hidden rounded-2xl border p-3 ${subCardBg}`}>
  {imgBroken ? (
    <div className={`flex h-44 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed text-xs ${subtleText}`}>
      <ImageIcon size={18} className="text-[#00D2B1]" />
      <span>Add image at {block.src}</span>
    </div>
  ) : (
    <img
      src={block.src}
      alt={block.alt}
      onError={() => setImgBroken(true)}
      className="max-h-80 w-full rounded-xl object-contain"
    />
  )}
  <figcaption className={`mt-2.5 text-xs ${subtleText}`}>{block.caption}</figcaption>
</figure>
);
}
