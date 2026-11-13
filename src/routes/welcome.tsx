import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to neoviv" },
      { name: "description", content: "A free, plain-English field guide to peptides and infusions." },
      { property: "og:title", content: "Welcome to neoviv" },
      { property: "og:description", content: "A free, plain-English field guide to peptides and infusions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const markSeen = () => window.localStorage.setItem(WELCOMED_KEY, "1");

  useEffect(() => {
    if (!loading && user) {
      markSeen();
      void navigate({ to: "/", replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between px-6 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-16">
      <div className="animate-rise space-y-6 text-center">
        <span className="mx-auto flex size-20 animate-bob items-center justify-center rounded-full bg-teal-tint">
          <DropIcon className="h-11 w-8" />
        </span>
        <div className="space-y-2">
          <h1 className="font-display text-5xl font-bold tracking-tight text-ink">neoviv</h1>
          <p className="text-base leading-relaxed text-ink-soft">
            The plain-English field guide to peptides and infusions. Free, always.
          </p>
        </div>
      </div>
      <div className="space-y-3">
        <Link to="/auth" search={{ mode: "signup" }} onClick={markSeen} className="pressable block rounded-2xl bg-teal-700 px-4 py-3.5 text-center text-sm font-semibold text-onfill">
          Sign up
        </Link>
        <Link to="/auth" search={{ mode: "signin" }} onClick={markSeen} className="pressable block rounded-2xl border border-line bg-paper-raised px-4 py-3.5 text-center text-sm font-semibold text-ink">
          Log in
        </Link>
        <Link to="/" onClick={markSeen} className="block py-2 text-center text-sm font-semibold text-teal-700">
          Browse as guest
        </Link>
        <p className="pt-2 text-center text-[11px] leading-relaxed text-ink-faint">{EDUCATIONAL_DISCLAIMER}</p>
      </div>
    </div>
  );
}
