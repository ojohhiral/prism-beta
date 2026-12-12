import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Download,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import {
  fetchAllBetaResearchData,
  type BetaProfileRecord,
  type BetaSubmissionRecord,
} from "../lib/betaStorage";

interface BetaInsightsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type InsightsTab = "submissions" | "profiles";

function escapeCsvCell(value: string): string {
  const safe = value.replace(/\r?\n/g, " ").trim();
  if (safe.includes(",") || safe.includes('"') || safe.includes("\n")) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
  const csvContent = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((row) => row.map(escapeCsvCell).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatDate(date: Date | null): string {
  if (!date) return "Just now";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatIso(date: Date | null): string {
  return date ? date.toISOString() : "";
}

export function BetaInsightsDrawer({
  isOpen,
  onClose,
}: BetaInsightsDrawerProps) {
  const [profiles, setProfiles] = useState<BetaProfileRecord[]>([]);
  const [submissions, setSubmissions] = useState<BetaSubmissionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<InsightsTab>("submissions");
  const [searchQuery, setSearchQuery] = useState("");
  const [customOnly, setCustomOnly] = useState(true);
  const [expandedProfileId, setExpandedProfileId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await fetchAllBetaResearchData();
      setProfiles(data.profiles);
      setSubmissions(data.submissions);
    } catch (err) {
      console.error("Failed to fetch beta research data:", err);
      setLoadError("Could not load insights data. Please try refreshing.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      void loadData();
    }
  }, [isOpen, loadData]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const profileById = useMemo(() => {
    const map = new Map<string, BetaProfileRecord>();
    for (const p of profiles) {
      map.set(p.id, p);
    }
    return map;
  }, [profiles]);

  const submissionsByProfile = useMemo(() => {
    const map = new Map<string, BetaSubmissionRecord[]>();
    for (const s of submissions) {
      const list = map.get(s.profileId) ?? [];
      list.push(s);
      map.set(s.profileId, list);
    }
    return map;
  }, [submissions]);

  const customSubmissionCount = useMemo(
    () => submissions.filter((s) => !s.isExample).length,
    [submissions]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      if (customOnly && sub.isExample) return false;
      if (!normalizedQuery) return true;
      const prof = profileById.get(sub.profileId);
      const haystack = [
        sub.decisionText,
        prof?.founderName,
        prof?.role,
        prof?.companyName,
        prof?.category,
        prof?.subCategory,
        prof?.businessType,
        prof?.stage,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [submissions, customOnly, normalizedQuery, profileById]);

  const filteredProfiles = useMemo(() => {
    if (!normalizedQuery) return profiles;
    return profiles.filter((prof) => {
      const userSubs = submissionsByProfile.get(prof.id) ?? [];
      const haystack = [
        prof.founderName,
        prof.role,
        prof.companyName,
        prof.category,
        prof.subCategory,
        prof.businessType,
        prof.stage,
        prof.employeeCount,
        prof.revenueBracket,
        ...userSubs.map((s) => s.decisionText),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [profiles, submissionsByProfile, normalizedQuery]);

  const handleExportProfilesCsv = () => {
    const headers = [
      "User ID",
      "Your Name",
      "Position / Role",
      "Company Name",
      "Business Category",
      "Sub-Category",
      "Type of Business",
      "Current Stage",
      "Number of Employees",
      "Annual Revenue",
      "Total Decisions Asked",
      "Profile Created At",
      "Profile Updated At",
    ];
    const rows = profiles.map((p) => [
      p.userId,
      p.founderName,
      p.role,
      p.companyName,
      p.category,
      p.subCategory,
      p.businessType,
      p.stage,
      p.employeeCount,
      p.revenueBracket,
      String((submissionsByProfile.get(p.id) ?? []).length),
      formatIso(p.createdAt),
      formatIso(p.updatedAt),
    ]);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`ojoh-prism-beta-profiles-${stamp}.csv`, headers, rows);
  };

  const handleExportSubmissionsCsv = () => {
    const headers = [
      "Submission ID",
      "Submitted At",
      "Decision / Question Asked",
      "Source",
      "User ID",
      "Your Name",
      "Position / Role",
      "Company Name",
      "Business Category",
      "Sub-Category",
      "Type of Business",
      "Current Stage",
      "Number of Employees",
      "Annual Revenue",
    ];
    const rows = filteredSubmissions.map((s) => {
      const p = profileById.get(s.profileId);
      return [
        s.id,
        formatIso(s.createdAt),
        s.decisionText,
        s.isExample ? "Example Scenario" : "Custom Input",
        s.userId,
        p?.founderName ?? "",
        p?.role ?? "",
        p?.companyName ?? "",
        p?.category ?? "",
        p?.subCategory ?? "",
        p?.businessType ?? "",
        p?.stage ?? "",
        p?.employeeCount ?? "",
        p?.revenueBracket ?? "",
      ];
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`ojoh-prism-beta-decisions-${stamp}.csv`, headers, rows);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Prism Insights"
    >
      <div
        className="fixed inset-0 bg-[#041110]/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-2xl bg-[#08201E] border-l border-[#18423D] h-dvh flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#18423D] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#EEF5F2]">
              Prism Insights
            </h2>
            <p className="text-xs text-[#8EB2AA] mt-0.5">
              Leader context profiles and submitted decisions
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={isLoading}
              aria-label="Refresh insights"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9AB9B2] hover:text-[#EEF5F2] hover:bg-[#0D2F2B] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close insights drawer"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9AB9B2] hover:text-[#EEF5F2] hover:bg-[#0D2F2B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Metrics & Export Bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#143934] bg-[#061A18] space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#7EA39B]">
                Profiles
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#EEF5F2] tabular-nums">
                {profiles.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#7EA39B]">
                Decisions
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#52DCE3] tabular-nums">
                {submissions.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#7EA39B]">
                Custom Asked
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#C8F94C] tabular-nums">
                {customSubmissionCount}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-4 text-sm font-medium border-b border-transparent">
              <button
                type="button"
                onClick={() => setActiveTab("submissions")}
                className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "submissions"
                    ? "border-[#D2FE52] text-[#EEF5F2]"
                    : "border-transparent text-[#8EB2AA] hover:text-[#EEF5F2]"
                }`}
              >
                Decisions ({filteredSubmissions.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("profiles")}
                className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "profiles"
                    ? "border-[#52DCE3] text-[#EEF5F2]"
                    : "border-transparent text-[#8EB2AA] hover:text-[#EEF5F2]"
                }`}
              >
                Profiles ({filteredProfiles.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportProfilesCsv}
                disabled={profiles.length === 0}
                className="min-h-[34px] px-3 py-1.5 rounded-lg bg-[#0B2724] border border-[#1D4B44] hover:border-[#52DCE3]/60 text-xs font-medium text-[#C8DBD6] hover:text-[#52DCE3] transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Profiles CSV</span>
              </button>
              <button
                type="button"
                onClick={handleExportSubmissionsCsv}
                disabled={filteredSubmissions.length === 0}
                className="min-h-[34px] px-3 py-1.5 rounded-lg bg-[#0B2724] border border-[#1D4B44] hover:border-[#C8F94C]/60 text-xs font-medium text-[#C8DBD6] hover:text-[#D2FE52] transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Decisions CSV</span>
              </button>
            </div>
          </div>

          {/* Search + Custom Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#6B9189] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by question, role, company, or stage…"
                className="w-full min-h-[38px] rounded-lg bg-[#051614] border border-[#1B4943] pl-9 pr-3 py-1.5 text-xs sm:text-sm text-[#EEF5F2] placeholder:text-[#577D75] focus:outline-none focus:border-[#52DCE3]"
              />
            </div>

            {activeTab === "submissions" && (
              <label className="inline-flex items-center gap-2 text-xs text-[#9AB9B2] cursor-pointer select-none whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={customOnly}
                  onChange={(e) => setCustomOnly(e.target.checked)}
                  className="accent-[#D2FE52] w-3.5 h-3.5 rounded cursor-pointer"
                />
                <span>Hide built-in examples</span>
              </label>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-3">
          {loadError && (
            <p role="alert" className="text-sm text-[#DF7C5B]">
              {loadError}
            </p>
          )}

          {isLoading && profiles.length === 0 && submissions.length === 0 ? (
            <p className="text-sm text-[#8EB2AA] py-8 text-center">
              Loading records…
            </p>
          ) : activeTab === "submissions" ? (
            filteredSubmissions.length === 0 ? (
              <div className="py-12 text-center space-y-1.5">
                <p className="text-sm font-medium text-[#C8DBD6]">
                  No submitted decisions yet
                </p>
                <p className="text-xs text-[#7EA39B]">
                  Once users complete their context profile and ask a question, their exact decision text will appear here.
                </p>
              </div>
            ) : (
              filteredSubmissions.map((sub) => {
                const prof = profileById.get(sub.profileId);
                const contextParts = [
                  prof?.founderName,
                  prof?.role,
                  prof?.companyName,
                  prof?.category,
                  prof?.subCategory,
                  prof?.businessType,
                  prof?.stage,
                  prof?.employeeCount ? `${prof.employeeCount} people` : "",
                  prof?.revenueBracket,
                ].filter(Boolean);

                return (
                  <article
                    key={sub.id}
                    className="rounded-xl bg-[#051614] border border-[#163D38] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#7EA39B]">
                      <span>
                        {sub.isExample ? "Example scenario" : "Custom decision"}
                      </span>
                      <span className="tabular-nums">
                        {formatDate(sub.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-[#EEF5F2] leading-relaxed whitespace-pre-wrap">
                      {sub.decisionText}
                    </p>
                    <p className="text-xs text-[#8EB2AA] pt-1 border-t border-[#12332F] leading-relaxed">
                      {contextParts.length > 0
                        ? contextParts.join(" · ")
                        : `User ${sub.userId.slice(0, 8)}`}
                    </p>
                  </article>
                );
              })
            )
          ) : filteredProfiles.length === 0 ? (
            <div className="py-12 text-center space-y-1.5">
              <p className="text-sm font-medium text-[#C8DBD6]">
                No profiles recorded yet
              </p>
              <p className="text-xs text-[#7EA39B]">
                When signed-in users save their context details, all 9 fields will appear here.
              </p>
            </div>
          ) : (
            filteredProfiles.map((prof) => {
              const userSubs = submissionsByProfile.get(prof.id) ?? [];
              const isExpanded = expandedProfileId === prof.id;
              const headline =
                [prof.founderName, prof.role, prof.companyName]
                  .filter(Boolean)
                  .join(" · ") || `Leader ${prof.id.slice(0, 8)}`;

              return (
                <article
                  key={prof.id}
                  className="rounded-xl bg-[#051614] border border-[#163D38] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedProfileId(isExpanded ? null : prof.id)
                    }
                    className="w-full text-left p-4 hover:bg-[#081F1C] transition-colors cursor-pointer space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-[#52DCE3] shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#7EA39B] shrink-0" />
                        )}
                        <p className="text-sm font-semibold text-[#EEF5F2] truncate">
                          {headline}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#C8F94C] tabular-nums shrink-0">
                        {userSubs.length}{" "}
                        {userSubs.length === 1 ? "decision" : "decisions"}
                      </span>
                    </div>

                    <div className="pl-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
                      <div>
                        <span className="text-[#6B9189]">Category: </span>
                        <span className="text-[#C8DBD6]">
                          {prof.category || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B9189]">Sub-Category: </span>
                        <span className="text-[#C8DBD6]">
                          {prof.subCategory || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B9189]">Type: </span>
                        <span className="text-[#C8DBD6]">
                          {prof.businessType || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B9189]">Stage: </span>
                        <span className="text-[#C8DBD6]">
                          {prof.stage || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B9189]">Team: </span>
                        <span className="text-[#C8DBD6] tabular-nums">
                          {prof.employeeCount || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B9189]">Revenue: </span>
                        <span className="text-[#C8DBD6]">
                          {prof.revenueBracket || "—"}
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#12332F] bg-[#041210] space-y-2.5">
                      <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#7EA39B]">
                        Decisions asked by this user ({userSubs.length})
                      </p>
                      {userSubs.length === 0 ? (
                        <p className="text-xs text-[#6B9189]">
                          Profile completed; no decisions submitted yet.
                        </p>
                      ) : (
                        <ul className="space-y-2">
                          {userSubs.map((sub) => (
                            <li
                              key={sub.id}
                              className="rounded-lg bg-[#08201E] border border-[#163D38] px-3 py-2.5 space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#7EA39B]">
                                <span>
                                  {sub.isExample ? "Example" : "Custom"}
                                </span>
                                <span className="tabular-nums">
                                  {formatDate(sub.createdAt)}
                                </span>
                              </div>
                              <p className="text-xs sm:text-[13px] text-[#DCEBE7] leading-relaxed whitespace-pre-wrap">
                                {sub.decisionText}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
