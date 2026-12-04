import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { shareContent } from "@/lib/native";
import { cn } from "@/lib/utils";

export function ShareButton({
  title,
  text,
  url,
  showLabel = false,
  className,
}: {
  title: string;
  text: string;
  url: string | (() => string);
  showLabel?: boolean;
  className?: string;
}) {
  const share = async () => {
    try {
      const result = await shareContent(title, text, typeof url === "function" ? url() : url);
      if (result === "unavailable") toast("Sharing isn't available in this browser.");
    } catch {
      toast.error("Couldn't open sharing. Try again.");
    }
  };

  return (
    <button
      type="button"
      onClick={() => void share()}
      aria-label={`Share ${title}`}
      className={cn(
        "pressable inline-flex items-center justify-center gap-1.5 rounded-full text-teal-400 transition-colors hover:bg-teal-tint",
        showLabel ? "px-3.5 py-2 text-xs font-semibold" : "size-9",
        className,
      )}
    >
      <Share2 className="size-4" strokeWidth={1.8} />
      {showLabel ? "Share" : null}
    </button>
  );
}
