import { BookOpen, Landmark } from "lucide-react";
import type { PlaybookPrecedent } from "../types/diagnosis";

interface PlaybookSectionProps {
  playbook: PlaybookPrecedent;
}

export function PlaybookSection({ playbook }: PlaybookSectionProps) {
  return (
    <section
      id="playbook"
      aria-labelledby="playbook-heading"
      className="scroll-mt-20"
    >
      <div className="relative rounded-2xl bg-[#08201E] border border-[#C8F94C]/35 overflow-hidden">
        {/* Signature left vertical lime bar from OJOH Prism reference screen */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px] bg-[#C8F94C]"
        />

        <div className="p-5 sm:p-7 lg:p-8 pl-6 sm:pl-8 lg:pl-9">
          {/* Executive Precedent Block */}
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="w-11 h-11 rounded-full bg-[#0C2B27] border border-[#1E4F48] flex items-center justify-center shrink-0 mt-0.5">
              <Landmark className="w-5 h-5 text-[#C8F94C]" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C8F94C]">
                The Playbook
              </p>
              <h2
                id="playbook-heading"
                className="mt-1 font-serif text-[21px] sm:text-2xl font-semibold leading-snug text-[#EEF5F2]"
              >
                <span>{playbook.leaderName}</span>{" "}
                <span className="font-normal text-[#87AAA2]">at</span>{" "}
                <span className="text-[#C8F94C]">{playbook.company}</span>
              </h2>
            </div>
          </div>

          <blockquote className="mt-5 sm:ml-[60px] border-l border-[#275C54] pl-4 sm:pl-5">
            <p className="text-[15px] sm:text-[15.5px] italic leading-[1.7] text-[#C8DBD6]">
              &ldquo;{playbook.precedent}&rdquo;
            </p>
          </blockquote>

          {/* Book Principle & Guiding Quote Block */}
          <div className="mt-6 pt-6 sm:ml-[60px] border-t border-[#153D37]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#52DCE3]">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{playbook.principleName}</span>
              </span>
              <span aria-hidden="true" className="text-[#4B756D]">·</span>
              <span className="text-[#9AB9B2] font-medium">{playbook.bookTitle}</span>
              <span aria-hidden="true" className="text-[#4B756D]">·</span>
              <span className="text-[#7B9F97]">{playbook.bookAuthor}</span>
            </div>

            <p className="mt-2.5 font-serif italic text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#E4F0EC]">
              &ldquo;{playbook.bookQuote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
