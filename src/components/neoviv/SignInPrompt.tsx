import { Link } from "@tanstack/react-router";
import { DropIcon } from "./DropIcon";

/** Friendly prompt shown to guests on account-only screens. */
export function SignInPrompt({ title, body, next }: { title: string; body: string; next: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[20px] bg-paper-raised ring-1 ring-line/60 px-6 py-10 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-teal-tint">
        <DropIcon className="h-7 w-5" />
      </span>
      <div className="space-y-1.5">
        <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">{body}</p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-2">
        <Link to="/auth" search={{ next, mode: "signup" }} className="pressable rounded-2xl bg-teal-500 px-4 py-3.5 text-sm font-semibold text-onfill">
          Create a free account
        </Link>
        <Link to="/auth" search={{ next, mode: "signin" }} className="pressable rounded-2xl bg-paper px-4 py-3.5 ring-1 ring-line/60 text-sm font-semibold text-ink">
          Log in
        </Link>
      </div>
    </div>
  );
}
