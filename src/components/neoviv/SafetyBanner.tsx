import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, ShieldAlert } from "lucide-react";
import { SAFETY_BANNER_TEXT } from "@/lib/data";
import { cn } from "@/lib/utils";

const KEY = "neoviv.banner-collapsed";

/**
 * Persistent safety banner. Collapsible per session only — never
 * permanently dismissible (compliance requirement).
 */
export function SafetyBanner() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(window.sessionStorage.getItem(KEY) === "1");
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      window.sessionStorage.setItem(KEY, c ? "0" : "1");
      return !c;
    });
  };

  return (
    <div className="rounded-xl border border-mint-line bg-mint-tint px-3.5 py-2.5">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!collapsed}
        className="flex w-full items-center gap-2.5 text-left"
      >
        <ShieldAlert className="size-4 flex-none text-mint-ink" />
        <span
          className={cn(
            "flex-1 text-xs leading-snug font-medium text-mint-ink",
            collapsed && "truncate",
          )}
        >
          <b className="font-bold">Educational reference only.</b>{" "}
          {collapsed
            ? "Not medical advice…"
            : SAFETY_BANNER_TEXT.replace("Educational reference only. ", "")}
        </span>
        {collapsed ? (
          <ChevronDown className="size-4 flex-none text-mint-ink" />
        ) : (
          <ChevronUp className="size-4 flex-none text-mint-ink" />
        )}
      </button>
    </div>
  );
}
