import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowRight, Bookmark, Search, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { Wordmark } from "@/components/neoviv/chrome";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { MeetDroppy } from "@/components/neoviv/MeetDroppy";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/vials/group-longevity-and-cellular.webp";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to neoviv" },
      { name: "description", content: "A free, plain-English field guide to peptides and infusions." },
      { property: "og:title", content: "Welcome to neoviv" },
      { property: "og:description", content: "A free, plain-English field guide to peptides and infusions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const START_STEPS = [
  { number: "01", title: "Explore", body: "Browse clear peptide and infusion profiles.", icon: Search },
  { number: "02", title: "Save", body: "Keep the profiles you want to revisit.", icon: Bookmark },
  { number: "03", title: "Track", body: "Log your infusion history privately.", icon: Activity },
] as const;

function Welcome() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const markSeen = () => window.localStorage.setItem(WELCOMED_KEY, "1");

  // Once Welcome has been shown, Home opens normally, so the logo and
  // "Start here" never bounce back to this screen.
  useEffect(() => {
    try {
      window.localStorage.setItem(WELCOMED_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (!loading && user) {
      markSeen();
      void navigate({ to: "/", replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <div className="hero-surface min-h-dvh overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8 lg:px-10">
        <Wordmark className="text-3xl" />
        <span className="glass-subtle flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
          <Sparkles className="size-3.5 text-teal-300" />
          Free, always
        </span>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-[max(env(safe-area-inset-bottom),2rem)] pt-5 md:px-8 md:pt-10 lg:px-10">
        <section className="grid items-center gap-10 md:grid-cols-[1.02fr_0.98fr] md:gap-12 lg:gap-20">
          <div className="animate-rise space-y-7 text-center md:text-left">
            <div className="space-y-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300">The peptide &amp; infusion field guide</p>
              <h1 className="text-balance font-display text-[52px] font-medium leading-[0.94] tracking-[-0.035em] text-ink min-[390px]:text-[60px] md:text-[68px] lg:text-[76px]">
                Peptide knowledge, <span className="italic text-teal-300">beautifully clear.</span>
              </h1>
              <p className="mx-auto max-w-lg text-[15px] leading-7 text-ink-soft md:mx-0 md:text-base">
                Explore the science, potential benefits, and safety context behind peptides and IV infusions, all in plain English and all in one place.
              </p>
            </div>

            <div className="mx-auto flex max-w-sm flex-col gap-3 md:mx-0 md:max-w-none md:flex-row">
              <Button asChild size="lg" className="group w-full md:w-auto">
                <Link to="/" onClick={markSeen}>
                  Start here
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full md:w-auto">
                <Link to="/auth" search={{ mode: "signup" }} onClick={markSeen}>Create free account</Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-3 text-xs text-ink-soft md:justify-start">
              <span>Already have an account?</span>
              <Link to="/auth" search={{ mode: "signin" }} onClick={markSeen} className="font-semibold text-teal-300 underline decoration-teal-400/30 underline-offset-4 transition-colors hover:text-teal-400">
                Log in
              </Link>
            </div>
            <div className="flex justify-center pr-14 md:justify-start md:pr-0"><DisclaimerLine /></div>
          </div>

          <div className="animate-rise relative mx-auto w-full max-w-lg [--rise-delay:100ms]">
            <div className="absolute -inset-8 rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />
            <div className="glass-card relative overflow-hidden rounded-[30px] p-2.5 shadow-float">
              <img
                src={heroImg}
                alt="A curated set of research vials"
                loading="lazy"
                decoding="async"
                width={960}
                height={600}
                className="aspect-[4/3] w-full rounded-[22px] object-cover"
              />
              <div className="flex items-center justify-between gap-4 px-3 py-4">
                <div>
                  <p className="font-display text-2xl font-semibold leading-none text-ink">Curiosity, with context.</p>
                  <p className="mt-1.5 text-xs text-ink-soft">Research aware. Safety first. No noise.</p>
                </div>
                <span className="size-2.5 flex-none rounded-full bg-teal-400 shadow-[0_0_18px_var(--teal-400)]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto mt-12 max-w-3xl md:mt-16"><MeetDroppy /></div>

        <section aria-labelledby="start-flow" className="mt-12 md:mt-16">
          <div className="mb-4 flex items-center gap-3">
            <h2 id="start-flow" className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">Your start here flow</h2>
            <span className="h-px flex-1 bg-line/70" />
          </div>
          <ol className="grid gap-3 md:grid-cols-3">
            {START_STEPS.map(({ number, title, body, icon: Icon }, index) => (
              <li key={number} className="glass-subtle animate-rise flex items-center gap-4 rounded-[20px] p-4 [--rise-delay:180ms] md:block md:p-5" style={{ "--rise-delay": `${180 + index * 70}ms` } as never}>
                <div className="flex items-center justify-between md:mb-5">
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-tint text-teal-300">
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="hidden font-display text-2xl italic text-ink-faint md:block">{number}</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-none text-ink">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
