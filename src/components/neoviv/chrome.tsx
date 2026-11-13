import { Link, useRouter } from "@tanstack/react-router";
import { BookA, Bookmark, ChevronLeft, FlaskConical, House, LibraryBig } from "lucide-react";
import type { ReactNode } from "react";
import { DropIcon } from "./DropIcon";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="neoviv: home"
      className={cn(
        "flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-ink",
        className,
      )}
    >
      <DropIcon className="h-4 w-3" />
      neoviv
    </Link>
  );
}

const TABS = [
  { to: "/", label: "Home", icon: House, exact: true },
  { to: "/peptides", label: "Peptides", icon: FlaskConical, exact: false },
  { to: "/library", label: "Library", icon: LibraryBig, exact: false },
  { to: "/glossary", label: "Glossary", icon: BookA, exact: false },
  { to: "/saved", label: "Saved", icon: Bookmark, exact: false },
] as const;

export function TabBar() {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper-raised/95 backdrop-blur"
    >
      <div className="mx-auto grid w-full max-w-md grid-cols-5 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2">
        {TABS.map(({ to, label, icon: Icon, exact }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact }}
            className="flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-ink-faint transition-all active:scale-90"
            activeProps={{ className: "text-teal-700" }}
          >
            <Icon className="size-5" strokeWidth={2} />
            <span className="font-mono text-[10px] font-medium tracking-wide">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

/** Root tab screens: top app bar with wordmark + bottom tab bar. */
export function TabShell({ children, eyebrow }: { children: ReactNode; eyebrow?: string }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur">
        <div className="flex items-center justify-between px-5 py-3">
          <Wordmark />
          <span className="flex items-center gap-2">
            <Link
              to="/membership"
              className="rounded-full border border-coral-line bg-coral-tint px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-coral-700 transition-colors hover:border-coral-500"
            >
              plus
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
              {eyebrow ?? "Field guide"}
            </span>
          </span>
        </div>
      </header>
      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>
      <TabBar />
    </div>
  );
}

/** Detail/sub screens: back chevron + section label, no tab bar. */
export function DetailShell({
  label,
  action,
  children,
}: {
  label: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-2 py-2">
          <button
            type="button"
            onClick={() => router.history.back()}
            className="flex items-center gap-0.5 justify-self-start rounded-lg px-2 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-muted"
          >
            <ChevronLeft className="size-4" />
            Back
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
            {label}
          </span>
          <span className="flex items-center justify-end justify-self-end pr-1">
            {action ?? <span className="block size-9" aria-hidden="true" />}
          </span>
        </div>
      </header>
      <main className="flex-1 px-4 pb-16 pt-4">{children}</main>
    </div>
  );
}

/** Mono section eyebrow used across screens. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">
      {children}
    </p>
  );
}

/** "Load more" button for paged lists. Renders nothing when fully expanded. */
export function LoadMore({
  remaining,
  onLoadMore,
  label,
}: {
  remaining: number;
  onLoadMore: () => void;
  label: string;
}) {
  if (remaining <= 0) return null;
  return (
    <button
      type="button"
      onClick={onLoadMore}
      className="w-full rounded-xl border border-teal-300/60 bg-teal-tint px-3.5 py-3 font-mono text-xs font-medium text-teal-700 transition-colors hover:border-teal-400"
    >
      Show more {label} · {remaining} remaining
    </button>
  );
}
