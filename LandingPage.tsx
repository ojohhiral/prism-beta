import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface LandingPageProps {
  onStartJourney: () => void;
  onJumpToWorkspace: () => void;
  hasSavedProfile: boolean;
}

const ROTATING_ROLES = [
  "Founders",
  "CEOs",
  "COOs",
  "CFOs",
  "Team Leads",
  "Managers",
  "Investors",
  "Leaders whose calls shape a team",
] as const;

// Resets automatically on fresh visit or page reload, stays true across in-app navigation
let hasPlayedLandingIntro = false;

export function LandingPage({
  onStartJourney,
  onJumpToWorkspace,
  hasSavedProfile,
}: LandingPageProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const shouldPlayIntro = useRef(!hasPlayedLandingIntro).current;
  const animateIntro = shouldPlayIntro && !prefersReducedMotion;

  useEffect(() => {
    hasPlayedLandingIntro = true;
  }, []);

  useEffect(() => {
    const isFinalPhrase = roleIndex === ROTATING_ROLES.length - 1;
    const delayMs = isFinalPhrase ? 3400 : 2200;
    const timer = window.setTimeout(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [roleIndex]);

  const currentRole = ROTATING_ROLES[roleIndex];

  return (
    <div className="relative flex flex-col justify-center min-h-[calc(100dvh-11rem)] py-8 sm:py-14">
      {/* Subtle calming ambient emerald-lime atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,249,76,0.07)_0%,rgba(82,220,227,0.03)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative max-w-3xl mx-auto w-full text-center flex flex-col items-center">
        {/* Delicate vertical architectural stem: drops calmly from above once per page load */}
        <motion.div
          aria-hidden="true"
          initial={animateIntro ? { opacity: 0, y: -64, scaleY: 0.35 } : false}
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          transition={{ delay: 0.25, duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
          className="origin-top w-px h-9 sm:h-11 bg-gradient-to-b from-transparent via-[#286058] to-[#C8F94C]/70 mb-6"
        />

        <motion.p
          initial={animateIntro ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[#C8F94C]/90"
        >
          Every decision leaves a wake
        </motion.p>

        <h1 className="mt-5 font-serif text-[34px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.1] tracking-[-0.02em] text-[#EEF5F2]">
          See beyond the decision. Understand what it sets in motion.
        </h1>

        <p className="mt-6 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.75] text-[#A8C4BE]">
          Explore how your decisions travel across your organisation, influence people and shape the company you&apos;re building.
        </p>

        {/* Focused single CTA */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={onStartJourney}
            className="w-full sm:w-auto min-h-[50px] px-8 py-3 rounded-xl bg-[#D2FE52] hover:bg-[#DCFF70] active:scale-[0.99] text-[#071D1B] font-semibold text-[15px] flex items-center justify-center gap-2.5 shadow-[0_0_32px_rgba(210,254,82,0.24)] hover:shadow-[0_0_40px_rgba(210,254,82,0.38)] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D2F2B] focus-visible:ring-[#D2FE52]"
          >
            <span>Trace a Decision</span>
            <ArrowRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </button>

          {hasSavedProfile && (
            <button
              type="button"
              onClick={onJumpToWorkspace}
              className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#9AB9B2] hover:text-[#EEF5F2] transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded-lg"
            >
              <span>Open my workspace</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Fine prism divider ornament */}
        <div
          aria-hidden="true"
          className="mt-14 sm:mt-16 mb-10 sm:mb-12 w-full max-w-md flex items-center justify-center gap-4"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#21534B]" />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <polygon
              points="8,1.5 14.5,8 8,14.5 1.5,8"
              stroke="#C8F94C"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <circle cx="8" cy="8" r="1.5" fill="#52DCE3" />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#21534B]" />
        </div>

        {/* Calm Reflective Quote Sanctuary */}
        <figure className="max-w-2xl mx-auto space-y-5">
          <blockquote className="font-serif italic text-[21px] sm:text-[26px] lg:text-[29px] leading-[1.45] font-normal text-[#E5F1ED]">
            &ldquo;A company is shaped not just by the decisions its leaders make, but by what those decisions make possible.&rdquo;
          </blockquote>

          {/* Constant "For" with smoothly rotating roles */}
          <figcaption
            aria-live="polite"
            className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 min-h-[28px] text-sm sm:text-[15px] text-[#7CA098]"
          >
            <motion.span
              layout={!prefersReducedMotion}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              For
            </motion.span>
            <span className="relative inline-flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentRole}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="font-medium text-[#52DCE3] whitespace-nowrap"
                >
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
