import { Link } from "@tanstack/react-router";
import { DropIcon } from "./DropIcon";
import { Button } from "@/components/ui/button";

/** Friendly prompt shown to guests on account-only screens. */
export function SignInPrompt({ title, body, next }: { title: string; body: string; next: string }) {
  return (
    <div className="glass-card mx-auto flex w-full max-w-lg flex-col items-center gap-5 rounded-[24px] px-6 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-tint shadow-sm">
        <DropIcon className="h-7 w-5" />
      </span>
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-semibold leading-none text-ink">{title}</h2>
        <p className="mx-auto max-w-xs text-sm leading-relaxed text-ink-soft">{body}</p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-2.5">
        <Button asChild size="lg" className="w-full">
          <Link to="/auth" search={{ next, mode: "signup" }}>Create a free account</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="w-full">
          <Link to="/auth" search={{ next, mode: "signin" }}>Log in</Link>
        </Button>
      </div>
    </div>
  );
}
