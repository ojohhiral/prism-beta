import { useState } from "react";
import { Check, CheckCircle2, Clock, Copy, ShieldCheck } from "lucide-react";
import type { CounterMeasure } from "../types/diagnosis";

interface CounterMeasureSectionProps {
  counterMeasure: CounterMeasure;
  actionTaken: boolean;
  onToggleActionTaken: () => void;
}

export function CounterMeasureSection({
  counterMeasure,
  actionTaken,
  onToggleActionTaken,
}: CounterMeasureSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(counterMeasure.exactScript);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy for restricted iframe contexts
      const el = document.createElement("textarea");
      el.value = counterMeasure.exactScript;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="counter-measure"
      aria-labelledby="counter-measure-heading"
      className="scroll-mt-20"
    >
      <div className="rounded-2xl bg-[#08201E] border border-[#18423D] p-5 sm:p-7 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#C8F94C] shrink-0" aria-hidden="true" />
            <h2
              id="counter-measure-heading"
              className="font-serif text-[21px] sm:text-2xl font-semibold tracking-tight text-[#EEF5F2]"
            >
              How to Turn This Around
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleActionTaken}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium border flex items-center gap-2 self-start sm:self-auto transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] ${
              actionTaken
                ? "bg-[#123D36] border-[#C8F94C]/60 text-[#D2FE52]"
                : "bg-[#0B2724] border-[#1D4B44] text-[#A7C2BC] hover:border-[#2C6B62] hover:text-[#EEF5F2]"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{actionTaken ? "Done" : "Mark as Done"}</span>
          </button>
        </div>

        <p className="mt-4 text-[15px] sm:text-base leading-[1.65] text-[#D3E3DF]">
          {counterMeasure.actionProtocol}
        </p>

        {/* Ready-to-Send Script Container */}
        <div className="mt-5 rounded-xl bg-[#051614] border border-[#163D38] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#11312D]">
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#8BB3AA]">
              What to Say
            </span>

            <button
              type="button"
              onClick={handleCopy}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] ${
                copied
                  ? "bg-[#123D36] border-[#C8F94C]/60 text-[#D2FE52]"
                  : "bg-[#0A2623] border-[#1D4B44] text-[#D6E6E2] hover:border-[#C8F94C]/50 hover:text-[#EEF5F2]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="font-mono text-[13.5px] sm:text-[14.5px] leading-[1.75] text-[#C8F94C] whitespace-pre-wrap break-words">
            {counterMeasure.exactScript}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs sm:text-[13px] text-[#83A79F]">
          <Clock className="w-3.5 h-3.5 shrink-0 text-[#52DCE3]" aria-hidden="true" />
          <span>Best way to share: {counterMeasure.deliveryChannel}</span>
        </div>
      </div>
    </section>
  );
}
