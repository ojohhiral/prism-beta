import { useState } from "react";
import { Globe, User, Users, Waves } from "lucide-react";
import type { RippleEffect } from "../types/diagnosis";

interface RippleEffectSectionProps {
  ripple: RippleEffect;
}

type LensFilter = "all" | "leader" | "team" | "customer";

const LENS_OPTIONS: { id: LensFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "leader", label: "Leader" },
  { id: "team", label: "Team" },
  { id: "customer", label: "Customer" },
];

export function RippleEffectSection({ ripple }: RippleEffectSectionProps) {
  const [mobileLens, setMobileLens] = useState<LensFilter>("all");

  const columns = [
    {
      id: "leader" as const,
      title: "You (The Leader)",
      Icon: User,
      accentHex: "#52DCE3",
      borderTopClass: "border-t-[#52DCE3]",
      textAccentClass: "text-[#52DCE3]",
      firstLabel: "Immediate Relief",
      firstBody: ripple.leader.firstOrderRelief,
      secondLabel: "Hidden Cost Later",
      secondBody: ripple.leader.latentDebt,
    },
    {
      id: "team" as const,
      title: "Your Team",
      Icon: Users,
      accentHex: "#C8F94C",
      borderTopClass: "border-t-[#C8F94C]",
      textAccentClass: "text-[#C8F94C]",
      firstLabel: "Effect on Ownership",
      firstBody: ripple.team.agencyImpact,
      secondLabel: "Day-to-Day Drag",
      secondBody: ripple.team.operationalExhaust,
    },
    {
      id: "customer" as const,
      title: "Your Customers",
      Icon: Globe,
      accentHex: "#DF7C5B",
      borderTopClass: "border-t-[#DF7C5B]",
      textAccentClass: "text-[#DF7C5B]",
      firstLabel: "What Customers Feel",
      firstBody: ripple.customer.experienceBleed,
      secondLabel: "How Your Brand Looks",
      secondBody: ripple.customer.brandPerception,
    },
  ];

  return (
    <section
      id="ripple-effect"
      aria-labelledby="ripple-effect-heading"
      className="scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <Waves className="w-5 h-5 text-[#C8F94C] shrink-0" aria-hidden="true" />
          <h2
            id="ripple-effect-heading"
            className="font-serif text-[22px] sm:text-2xl font-semibold tracking-tight text-[#EEF5F2]"
          >
            The Ripple Effect
          </h2>
        </div>

        {/* Fast stakeholder filter on mobile for rapid one-handed scanning */}
        <div
          role="tablist"
          aria-label="Filter organizational lens"
          className="flex lg:hidden items-center gap-1 p-1 rounded-xl bg-[#08201E] border border-[#18423D] self-start sm:self-auto"
        >
          {LENS_OPTIONS.map((opt) => {
            const active = mobileLens === opt.id;
            return (
              <button
                key={opt.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMobileLens(opt.id)}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] ${
                  active
                    ? "bg-[#133C36] text-[#EEF5F2]"
                    : "text-[#8BAEA6] hover:text-[#EEF5F2]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        {columns.map((col) => {
          const Icon = col.Icon;
          const isHiddenOnMobile = mobileLens !== "all" && mobileLens !== col.id;
          return (
            <article
              key={col.id}
              className={`${isHiddenOnMobile ? "hidden lg:flex" : "flex"} rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 ${col.borderTopClass} p-5 sm:p-6 flex-col justify-between transition-colors hover:border-[#225650]`}
            >
                <div>
                  <div className="flex items-center gap-2.5 pb-4 border-b border-[#143934]">
                    <Icon className={`w-[18px] h-[18px] shrink-0 ${col.textAccentClass}`} aria-hidden="true" />
                    <h3 className={`font-sans text-[16px] sm:text-[17px] font-semibold tracking-tight ${col.textAccentClass}`}>
                      {col.title}
                    </h3>
                  </div>

                  <div className="pt-5">
                    <p className={`text-[11px] font-semibold tracking-[0.09em] uppercase ${col.textAccentClass}`}>
                      {col.firstLabel}
                    </p>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#C8DBD6]">
                      {col.firstBody}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#143934]">
                  <p className={`text-[11px] font-semibold tracking-[0.09em] uppercase ${col.textAccentClass}`}>
                    {col.secondLabel}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#C8DBD6]">
                    {col.secondBody}
                  </p>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}
