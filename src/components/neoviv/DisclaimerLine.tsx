import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SAFETY_BANNER_TEXT } from "@/lib/data";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";

/** One small muted line; the "i" opens the full disclaimer. */
export function DisclaimerLine() {
  return (
    <p className="flex items-center gap-1.5 text-xs leading-relaxed text-ink-soft">
      Educational only. Not medical advice.
      <Popover>
        <PopoverTrigger
          aria-label="Read full disclaimer"
          className="inline-flex size-7 items-center justify-center rounded-full text-teal-300 transition-colors hover:bg-teal-tint hover:text-teal-400"
        >
          <Info className="size-3.5" strokeWidth={1.8} />
        </PopoverTrigger>
        <PopoverContent className="w-72 space-y-2 rounded-[20px] border-line/80 bg-popover text-xs leading-relaxed text-ink-soft shadow-float">
          <p>{SAFETY_BANNER_TEXT}</p>
          <p>{EDUCATIONAL_DISCLAIMER}</p>
        </PopoverContent>
      </Popover>
    </p>
  );
}
