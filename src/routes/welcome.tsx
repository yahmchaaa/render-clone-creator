import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import heroImg from "@/assets/categories/longevity-and-cellular.webp";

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
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between px-5 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-10">
      <div className="animate-rise space-y-6 text-center">
        <img src={heroImg} alt="" width={960} height={600} className="h-56 w-full rounded-[24px] object-cover ring-1 ring-line/60" />
        <span className="mx-auto flex size-14 animate-bob items-center justify-center rounded-full bg-teal-tint">
          <DropIcon className="h-8 w-6" />
        </span>
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-semibold text-ink">neoviv</h1>
          <p className="text-base leading-relaxed text-ink-soft">
            The plain-English field guide to peptides and infusions. Free, always.
          </p>
        </div>
      </div>
      <div className="space-y-3">
        <Link to="/auth" search={{ mode: "signup" }} onClick={markSeen} className="pressable block rounded-2xl bg-teal-500 px-4 py-3.5 text-center text-sm font-semibold text-onfill">
          Sign up
        </Link>
        <Link to="/auth" search={{ mode: "signin" }} onClick={markSeen} className="pressable block rounded-[20px] bg-paper-raised ring-1 ring-line/60 px-4 py-3.5 text-center text-sm font-semibold text-ink">
          Log in
        </Link>
        <Link to="/" onClick={markSeen} className="block py-2 text-center text-sm font-semibold text-teal-400">
          Browse as guest
        </Link>
        <div className="flex justify-center pt-2"><DisclaimerLine /></div>
      </div>
    </div>
  );
}
