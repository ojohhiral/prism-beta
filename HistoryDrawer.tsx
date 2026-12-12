import { useState } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import type { DecisionRecord } from "../types/diagnosis";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  records: DecisionRecord[];
  activeRecordId: string | null;
  onSelectRecord: (record: DecisionRecord) => void;
  onDeleteRecord: (id: string) => void;
}

function formatShortDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function HistoryDrawer({
  isOpen,
  onClose,
  records,
  activeRecordId,
  onSelectRecord,
  onDeleteRecord,
}: HistoryDrawerProps) {
  const [filter, setFilter] = useState<"all" | "resolved">("all");

  if (!isOpen) return null;

  const filtered =
    filter === "resolved" ? records.filter((r) => r.actionTaken) : records;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#041110]/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#08201E] border-l border-[#18423D] h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-[#163D38] flex items-center justify-between gap-4">
          <h2
            id="history-drawer-title"
            className="font-serif text-lg font-semibold text-[#EEF5F2]"
          >
            Decision Log
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close decision log"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-lg text-[#9AB9B2] hover:text-[#EEF5F2] hover:bg-[#0D2F2B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#143833] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#051614] border border-[#153B36]">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`min-h-[32px] px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                filter === "all"
                  ? "bg-[#123A34] text-[#EEF5F2]"
                  : "text-[#83A79F] hover:text-[#EEF5F2]"
              }`}
            >
              All ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("resolved")}
              className={`min-h-[32px] px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                filter === "resolved"
                  ? "bg-[#123A34] text-[#D2FE52]"
                  : "text-[#83A79F] hover:text-[#EEF5F2]"
              }`}
            >
              Done ({records.filter((r) => r.actionTaken).length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#133631]">
          {filtered.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="text-sm font-medium text-[#C8DBD6]">
                {filter === "resolved"
                  ? "Nothing marked as done yet."
                  : "No saved decisions yet."}
              </p>
              <p className="mt-1.5 text-xs text-[#7B9F97]">
                Check a decision to keep your history saved here.
              </p>
            </div>
          ) : (
            filtered.map((record) => {
              const isSelected = record.id === activeRecordId;
              return (
                <div
                  key={record.id}
                  className={`group px-5 py-4 transition-colors ${
                    isSelected ? "bg-[#0D2F2B]" : "hover:bg-[#0B2824]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectRecord(record);
                        onClose();
                      }}
                      className="text-left flex-1 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#7EA39B] tabular-nums">
                        <span>{formatShortDate(record.createdAt)}</span>
                        {record.actionTaken && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#C8F94C] font-medium">
                              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                              Done
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 font-serif text-[16px] font-semibold text-[#EEF5F2] truncate">
                        {record.diagnosis.decisionSummary}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#9AB9B2] line-clamp-2 leading-relaxed">
                        {record.decision}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteRecord(record.id)}
                      aria-label={`Delete ${record.diagnosis.decisionSummary}`}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#668B83] hover:text-[#DF7C5B] hover:bg-[#192826] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF7C5B]"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
