import { Link } from "@tanstack/react-router";
import { ChevronRight, Droplets } from "lucide-react";

/** Cross-promo card guiding readers to the NeoViv infusion explainer. */
export function InfusionPromo() {
  return (
    <Link
      to="/infusions"
      className="flex items-center gap-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-3.5 shadow-sm transition-colors hover:border-teal-400"
    >
      <Droplets className="size-5 flex-none text-teal-700" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-ink">
          IV infusions, explained
        </span>
        <span className="block truncate text-xs text-ink-faint">
          What a drip does and why it works — from NeoViv
        </span>
      </span>
      <ChevronRight className="size-4 flex-none text-teal-700" />
    </Link>
  );
}
