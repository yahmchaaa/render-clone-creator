import { Link, useRouter } from "@tanstack/react-router";
import { Bookmark, ChevronLeft, House, LibraryBig, Settings, Activity } from "lucide-react";
import type { ReactNode } from "react";
import { DropIcon } from "./DropIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { tapHaptic } from "@/lib/native";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="neoviv: home"
      className={cn(
        "group flex items-center gap-2 font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink",
        className,
      )}
    >
      <DropIcon className="h-[18px] w-[15px] transition-transform duration-300 group-hover:-translate-y-0.5" />
      neoviv
    </Link>
  );
}

const TABS = [
  { to: "/", label: "Home", icon: House, exact: true },
  { to: "/peptides", label: "Library", icon: LibraryBig, exact: false },
  { to: "/saved", label: "Favorites", icon: Bookmark, exact: false },
  { to: "/my-tracker", label: "My Tracker", icon: Activity, exact: false },
] as const;

export function TabBar() {
  return (
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
      <div className="glass-card pointer-events-auto mx-auto grid w-full max-w-md grid-cols-4 rounded-[22px] p-1.5 shadow-float">
        {TABS.map(({ to, label, icon: Icon, exact }) => (
          <Link
            key={to}
            to={to}
            onClick={() => void tapHaptic()}
            activeOptions={{ exact }}
            className="group flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-ink-faint transition-all duration-200 hover:bg-muted/70 hover:text-ink active:scale-95"
            activeProps={{ className: "bg-teal-tint text-teal-300 shadow-sm" }}
          >
            <Icon className="size-[20px] transition-transform duration-200 group-hover:-translate-y-0.5" strokeWidth={1.65} />
            <span className="text-[10px] font-semibold tracking-[-0.01em]">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

/** Root tab screens: premium glass app bar, responsive canvas and floating tabs. */
export function TabShell({ children, eyebrow }: { children: ReactNode; eyebrow?: string }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col">
      <header className="sticky top-0 z-40 border-b border-line/50 bg-paper/75 backdrop-blur-2xl">
        <div className="flex items-center justify-between px-5 py-3.5 md:px-8 lg:px-10">
          <Wordmark />
          <span className="flex items-center gap-2.5">
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint min-[380px]:block">
              {eyebrow ?? "Field guide"}
            </span>
            <Button asChild variant="ghost" size="icon" className="rounded-full border border-line/60 bg-paper-raised/50 text-ink-soft hover:border-teal-400/40 hover:bg-teal-tint hover:text-teal-300">
              <Link to="/membership" aria-label="Settings"><Settings className="size-4" strokeWidth={1.7} /></Link>
            </Button>
          </span>
        </div>
      </header>
      <main className="animate-page flex-1 px-5 pb-32 pt-6 md:px-8 md:pt-9 lg:px-10">{children}</main>
      <TabBar />
    </div>
  );
}

/** Detail/sub screens: quiet glass header and a generous reading canvas. */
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
    <div className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col">
      <header className="sticky top-0 z-40 border-b border-line/50 bg-paper/75 backdrop-blur-2xl">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-3 py-2.5 md:px-6">
          <button
            type="button"
            onClick={() => router.history.back()}
            className="pressable flex items-center gap-1 justify-self-start rounded-full px-2.5 py-2 text-sm font-semibold text-ink-soft hover:bg-muted hover:text-ink"
          >
            <ChevronLeft className="size-4" strokeWidth={1.8} />
            Back
          </button>
          <span className="max-w-40 truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint sm:max-w-xs">
            {label}
          </span>
          <span className="flex items-center justify-end justify-self-end pr-1">
            {action ?? <span className="block size-9" aria-hidden="true" />}
          </span>
        </div>
      </header>
      <main className="animate-page flex-1 px-5 pb-20 pt-6 md:px-8 md:pt-9">{children}</main>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-400">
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
      className="pressable w-full rounded-2xl border border-teal-400/25 bg-teal-tint/70 px-4 py-3.5 text-xs font-semibold text-teal-300 hover:border-teal-400/60 hover:bg-teal-tint"
    >
      Show more {label} · {remaining} remaining
    </button>
  );
}
