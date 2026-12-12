import { Landmark, PenLine, ShieldCheck, Target, Waves } from "lucide-react";
import type { SectionId } from "./TopNav";

interface MobileBottomNavProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  hasDiagnosis: boolean;
}

const MOBILE_TABS: {
  id: SectionId;
  label: string;
  Icon: typeof PenLine;
}[] = [
  { id: "decision-input", label: "Log", Icon: PenLine },
  { id: "ripple-effect", label: "Ripple", Icon: Waves },
  { id: "tangible-outcomes", label: "Impact", Icon: Target },
  { id: "playbook", label: "Playbook", Icon: Landmark },
  { id: "counter-measure", label: "Script", Icon: ShieldCheck },
];

export function MobileBottomNav({
  activeSection,
  onNavigate,
  hasDiagnosis,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Quick section jump"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#08201E]/95 backdrop-blur-md border-t border-[#18423D] pb-safe"
    >
      <div className="grid grid-cols-5 h-14 max-w-lg mx-auto">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          const disabled = !hasDiagnosis && id !== "decision-input";
          return (
            <button
              key={id}
              type="button"
              disabled={disabled}
              onClick={() => onNavigate(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D2FE52] ${
                disabled
                  ? "text-[#3E635B] cursor-not-allowed"
                  : isActive
                    ? "text-[#D2FE52]"
                    : "text-[#8BAEA6] active:text-[#EEF5F2]"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="text-[11px] font-medium leading-none tracking-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
