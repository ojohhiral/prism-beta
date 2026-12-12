import { useRef } from "react";
import type { KeyboardEvent, RefObject } from "react";
import { Activity, AlertCircle, Loader2 } from "lucide-react";
import type { TestScenario } from "../types/diagnosis";

interface DecisionInputProps {
  value: string;
  onChange: (value: string) => void;
  onDiagnose: () => void;
  onSelectScenario: (scenario: TestScenario) => void;
  scenarios: TestScenario[];
  activeScenarioId: string | null;
  isLoading: boolean;
  error: string | null;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  tailoredLabel?: string | null;
}

export function DecisionInput({
  value,
  onChange,
  onDiagnose,
  onSelectScenario,
  scenarios,
  activeScenarioId,
  isLoading,
  error,
  textareaRef,
  tailoredLabel,
}: DecisionInputProps) {
  const formRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!isLoading && value.trim()) {
        onDiagnose();
      }
    }
  };

  return (
    <section
      id="decision-input"
      ref={formRef}
      aria-labelledby="decision-input-label"
      className="scroll-mt-20"
    >
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <label
          id="decision-input-label"
          htmlFor="founder-decision-textarea"
          className="text-sm sm:text-[15px] font-medium text-[#D6E5E1]"
        >
          What decision, message, or move did you just make?
        </label>
        <span className="hidden sm:inline text-xs text-[#6E948C] tabular-nums">
          {value.length} / 2000
        </span>
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          id="founder-decision-textarea"
          rows={4}
          maxLength={2000}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe something you just did or are about to do — a team message, a client call, a new rule, or a quick change of plan..."
          className="w-full min-h-[124px] sm:min-h-[144px] rounded-xl bg-[#071D1B] border-[1.5px] border-[#C8F94C] px-4 py-3.5 sm:px-5 sm:py-4 text-[15px] sm:text-base leading-[1.6] text-[#EEF5F2] placeholder:text-[#5C827A] shadow-[0_0_24px_rgba(200,249,76,0.1)] focus:outline-none focus:ring-2 focus:ring-[#D2FE52]/40 focus:border-[#D2FE52] transition-shadow resize-y"
        />
      </div>

      {/* Example scenarios bar */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
        <span className="text-xs sm:text-[13px] font-medium text-[#7EA39B] shrink-0">
          Try an example:
        </span>
        <div
          role="group"
          aria-label="Sample founder situations"
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {scenarios.map((scenario) => {
            const isSelected = activeScenarioId === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => onSelectScenario(scenario)}
                className={`min-h-[38px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] ${
                  isSelected
                    ? "bg-[#113A34] border-[#C8F94C]/70 text-[#EEF5F2]"
                    : "bg-[#092421] border-[#1A4640] text-[#9EBDB6] hover:border-[#2C6B62] hover:text-[#EEF5F2]"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Error feedback (paired with icon, never color alone) */}
      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#2A1715] border border-[#DF7C5B]/50 px-4 py-3 text-sm text-[#F4C7B8]"
        >
          <AlertCircle className="w-4 h-4 text-[#DF7C5B] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Primary CTA row */}
      <div className="mt-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-[#6E948C]">
          {tailoredLabel ? (
            <span>
              Answers will be tailored to{" "}
              <span className="text-[#A7C2BC] font-medium">{tailoredLabel}</span>.
            </span>
          ) : (
            <span className="hidden sm:inline">
              Press <kbd className="font-mono text-[#A7C2BC]">⌘/Ctrl + Enter</kbd> to see the impact right away.
            </span>
          )}
        </p>

        <button
          type="button"
          disabled={isLoading || !value.trim()}
          onClick={onDiagnose}
          className="w-full sm:w-auto min-h-[46px] sm:min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D2FE52] hover:bg-[#DCFF70] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-[#071D1B] font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(210,254,82,0.28)] hover:shadow-[0_0_30px_rgba(210,254,82,0.42)] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D2F2B] focus-visible:ring-[#D2FE52]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-[18px] h-[18px] animate-spin" aria-hidden="true" />
              <span>Checking Impact…</span>
            </>
          ) : (
            <>
              <Activity className="w-[18px] h-[18px] stroke-[2.25]" aria-hidden="true" />
              <span>See the Impact</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
