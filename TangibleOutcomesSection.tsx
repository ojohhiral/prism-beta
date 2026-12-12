import { useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Globe,
  RefreshCw,
  Target,
  User,
  Users,
} from "lucide-react";
import type { TangibleOutcomeItem, TangibleOutcomes } from "../types/diagnosis";

interface TangibleOutcomesSectionProps {
  outcomes?: TangibleOutcomes;
  onGenerateMissing?: () => void;
  isGenerating?: boolean;
}

type DomainFilter = "all" | "leader" | "team" | "customer";

const DOMAIN_FILTERS: { id: DomainFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "leader", label: "You" },
  { id: "team", label: "Your Team" },
  { id: "customer", label: "Customers" },
];

interface OutcomeRowConfig {
  sourceLabel: string;
  item: TangibleOutcomeItem;
}

export function TangibleOutcomesSection({
  outcomes,
  onGenerateMissing,
  isGenerating = false,
}: TangibleOutcomesSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>("all");

  if (!outcomes) {
    return (
      <section
        id="tangible-outcomes"
        aria-labelledby="tangible-outcomes-heading"
        className="scroll-mt-20"
      >
        <div className="rounded-2xl bg-[#08201E] border border-[#18423D] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Target className="w-5 h-5 text-[#C8F94C] shrink-0" aria-hidden="true" />
              <h2
                id="tangible-outcomes-heading"
                className="font-serif text-[21px] sm:text-2xl font-semibold tracking-tight text-[#EEF5F2]"
              >
                How This Shows Up in Real Life
              </h2>
            </div>
            <p className="mt-2 text-sm sm:text-[15px] text-[#9AB9B2] leading-relaxed">
              This older saved entry doesn&apos;t have real-world outcomes yet. Refresh it to see how each hidden effect turns into real hours, team habits, and sales.
            </p>
          </div>
          {onGenerateMissing && (
            <button
              type="button"
              disabled={isGenerating}
              onClick={onGenerateMissing}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#D2FE52] hover:bg-[#DCFF70] disabled:opacity-50 text-[#071D1B] font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
            >
              <RefreshCw
                className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{isGenerating ? "Updating…" : "Show Real-World Outcomes"}</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const groups: {
    id: "leader" | "team" | "customer";
    title: string;
    Icon: typeof User;
    borderTopClass: string;
    textAccentClass: string;
    rows: OutcomeRowConfig[];
  }[] = [
    {
      id: "leader",
      title: "You (The Leader)",
      Icon: User,
      borderTopClass: "border-t-[#52DCE3]",
      textAccentClass: "text-[#52DCE3]",
      rows: [
        {
          sourceLabel: "Immediate Relief",
          item: outcomes.leader.fromFirstOrderRelief,
        },
        {
          sourceLabel: "Hidden Cost Later",
          item: outcomes.leader.fromLatentDebt,
        },
      ],
    },
    {
      id: "team",
      title: "Your Team",
      Icon: Users,
      borderTopClass: "border-t-[#C8F94C]",
      textAccentClass: "text-[#C8F94C]",
      rows: [
        {
          sourceLabel: "Effect on Ownership",
          item: outcomes.team.fromAgencyImpact,
        },
        {
          sourceLabel: "Day-to-Day Drag",
          item: outcomes.team.fromOperationalExhaust,
        },
      ],
    },
    {
      id: "customer",
      title: "Your Customers",
      Icon: Globe,
      borderTopClass: "border-t-[#DF7C5B]",
      textAccentClass: "text-[#DF7C5B]",
      rows: [
        {
          sourceLabel: "What Customers Feel",
          item: outcomes.customer.fromExperienceBleed,
        },
        {
          sourceLabel: "How Your Brand Looks",
          item: outcomes.customer.fromBrandPerception,
        },
      ],
    },
  ];

  const visibleGroups =
    selectedDomain === "all"
      ? groups
      : groups.filter((group) => group.id === selectedDomain);

  return (
    <section
      id="tangible-outcomes"
      aria-labelledby="tangible-outcomes-heading"
      className="scroll-mt-20"
    >
      {/* Section header + interactive domain filter */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 text-[#C8F94C] shrink-0" aria-hidden="true" />
            <h2
              id="tangible-outcomes-heading"
              className="font-serif text-[22px] sm:text-2xl font-semibold tracking-tight text-[#EEF5F2]"
            >
              How This Shows Up in Real Life
            </h2>
          </div>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[#8EB2AA] leading-relaxed">
            How each hidden effect turns into real time, team habits, and business results.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter real-world results"
          className="flex items-center gap-1 p-1 rounded-xl bg-[#08201E] border border-[#18423D] overflow-x-auto self-start lg:self-auto max-w-full"
        >
          {DOMAIN_FILTERS.map((filter) => {
            const isActive = selectedDomain === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedDomain(filter.id)}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] ${
                  isActive
                    ? "bg-[#133C36] text-[#EEF5F2]"
                    : "text-[#8BAEA6] hover:text-[#EEF5F2]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Causal Translation Ledger: Hidden Effect -> Real-World Result */}
      <div className="space-y-4 sm:space-y-5">
        {visibleGroups.map((group) => {
          const Icon = group.Icon;
          return (
            <div
              key={group.id}
              className={`rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 ${group.borderTopClass} overflow-hidden`}
            >
              {/* Domain Header Row */}
              <div className="px-5 sm:px-6 py-4 border-b border-[#143934] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${group.textAccentClass}`}
                    aria-hidden="true"
                  />
                  <h3
                    className={`font-sans text-[16px] sm:text-[17px] font-semibold tracking-tight ${group.textAccentClass}`}
                  >
                    {group.title}
                  </h3>
                </div>
                <span className="hidden md:inline text-xs text-[#6E948C]">
                  Hidden Effect → Real-World Result
                </span>
              </div>

              {/* Two Cause-to-Effect Rows separated by clean hairline divider */}
              <div className="divide-y divide-[#143934]">
                {group.rows.map(({ sourceLabel, item }) => (
                  <div
                    key={sourceLabel}
                    className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[minmax(0,220px)_24px_minmax(0,1fr)] gap-3.5 md:gap-5 items-start"
                  >
                    {/* Left Column: Intangible Origin */}
                    <div className="space-y-1">
                      <p
                        className={`text-[11px] font-semibold tracking-[0.09em] uppercase ${group.textAccentClass}`}
                      >
                        {sourceLabel}
                      </p>
                      <p className="font-serif text-[16px] sm:text-[17px] font-medium leading-snug text-[#EEF5F2]">
                        {item.intangibleAnchor}
                      </p>
                    </div>

                    {/* Causal Connector */}
                    <div
                      aria-hidden="true"
                      className="flex items-center md:justify-center md:pt-4 text-[#4A776E]"
                    >
                      <ArrowDown className="w-4 h-4 md:hidden" />
                      <ArrowRight className="w-4 h-4 hidden md:block" />
                    </div>

                    {/* Right Column: Tangible Real-World Manifestation + Metric Telemetry */}
                    <div className="min-w-0 space-y-3">
                      <p className="text-[15px] leading-[1.65] text-[#D3E3DF]">
                        {item.tangibleManifestation}
                      </p>

                      {/* Clean unboxed metric & horizon metadata with typographic separators */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tabular-nums">
                        <span className={`font-medium ${group.textAccentClass}`}>
                          {item.measurableSignal}
                        </span>
                        <span aria-hidden="true" className="text-[#4B756D]">
                          ·
                        </span>
                        <span className="text-[#8EB2AA]">{item.timeHorizon}</span>
                      </div>

                      {/* Early Warning Signal */}
                      <div className="pt-2 border-t border-[#12332F] flex items-start gap-2 text-xs sm:text-[13px] text-[#9AB9B2] leading-relaxed">
                        <AlertTriangle
                          className="w-3.5 h-3.5 text-[#7CA29A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-medium text-[#C8DBD6]">Watch for:</strong>{" "}
                          {item.earlyWarning}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
