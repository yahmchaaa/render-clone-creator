import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SAFETY_BANNER_TEXT } from "@/lib/data";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";

/** One small muted line; the "i" opens the full disclaimer. */
export function DisclaimerLine() {
  return (
    <p className="flex items-center gap-1.5 text-xs text-ink-faint">
      Educational only. Not medical advice.
      <Popover>
        <PopoverTrigger
          aria-label="Read full disclaimer"
          className="inline-flex size-6 items-center justify-center rounded-full text-ink-faint transition-colors hover:text-teal-400"
        >
          <Info className="size-3.5" />
        </PopoverTrigger>
        <PopoverContent className="w-72 space-y-2 rounded-2xl text-xs leading-relaxed text-ink-soft">
          <p>{SAFETY_BANNER_TEXT}</p>
          <p>{EDUCATIONAL_DISCLAIMER}</p>
        </PopoverContent>
      </Popover>
    </p>
  );
}
