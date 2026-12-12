import { ArrowRight, History, Plus } from "lucide-react";

export type AppView = "landing" | "profile" | "workspace";

export type SectionId =
  | "decision-input"
  | "ripple-effect"
  | "tangible-outcomes"
  | "playbook"
  | "counter-measure";

interface TopNavProps {
  currentView: AppView;
  activeSection: SectionId;
  onGoHome: () => void;
  onStartJourney: () => void;
  onNavigate: (section: SectionId) => void;
  onOpenHistory: () => void;
  onNewDecision: () => void;
  historyCount: number;
  hasDiagnosis: boolean;
}

const WORKSPACE_NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "decision-input", label: "Decision" },
  { id: "ripple-effect", label: "Ripple Effect" },
  { id: "tangible-outcomes", label: "Real Impact" },
  { id: "playbook", label: "Playbook" },
  { id: "counter-measure", label: "Next Move" },
];

export function TopNav({
  currentView,
  activeSection,
  onGoHome,
  onStartJourney,
  onNavigate,
  onOpenHistory,
  onNewDecision,
  historyCount,
  hasDiagnosis,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 h-14 md:h-16 bg-[#0D2F2B]/90 backdrop-blur-md border-b border-[#18423D]/80">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#EEF5F2] hover:text-[#D2FE52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded"
        >
          OJOH Prism
        </a>

        {/* Zone 2: Clean single-line navigation for active workflow views */}

        {currentView === "profile" && (
          <nav
            aria-label="Progress"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="py-1 text-[#9AB9B2] hover:text-[#EEF5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <span className="relative py-1 text-[#EEF5F2] whitespace-nowrap shrink-0">
              Your Context
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#D2FE52]"
              />
            </span>
            <span className="py-1 text-[#4D736B] whitespace-nowrap shrink-0">
              Your Decision
            </span>
          </nav>
        )}

        {currentView === "workspace" && (
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
          >
            {WORKSPACE_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const disabled = !hasDiagnosis && item.id !== "decision-input";
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded ${
                    disabled
                      ? "text-[#4D736B] cursor-not-allowed"
                      : isActive
                        ? "text-[#EEF5F2]"
                        : "text-[#9AB9B2] hover:text-[#EEF5F2] cursor-pointer"
                  }`}
                >
                  {item.label}
                  {isActive && !disabled && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#D2FE52]"
                    />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenHistory}
              className="py-1 text-[#9AB9B2] hover:text-[#EEF5F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded"
            >
              History ({historyCount})
            </button>
          </nav>
        )}

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          {currentView === "landing" && (
            <button
              type="button"
              onClick={onStartJourney}
              className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071D1B] bg-[#D2FE52] hover:bg-[#DCFF70] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
            >
              <span>Begin</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          {currentView === "profile" && (
            <button
              type="button"
              onClick={onNewDecision}
              className="min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#EEF5F2] bg-[#08201E] border border-[#225650] hover:border-[#D2FE52]/60 hover:text-[#D2FE52] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
            >
              Skip to Workspace
            </button>
          )}

          {currentView === "workspace" && (
            <>
              <button
                type="button"
                onClick={onOpenHistory}
                aria-label={`Decision history (${historyCount})`}
                className="md:hidden min-h-[44px] min-w-[44px] px-2.5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#A7C2BC] hover:text-[#EEF5F2] transition-colors rounded-lg whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
              >
                <History className="w-4 h-4" aria-hidden="true" />
                <span>{historyCount}</span>
              </button>

              <button
                type="button"
                onClick={onNewDecision}
                className="min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#EEF5F2] bg-[#08201E] border border-[#225650] hover:border-[#D2FE52]/60 hover:text-[#D2FE52] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>New Log</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
