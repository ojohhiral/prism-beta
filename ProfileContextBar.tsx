import { Building2, LogIn, Pencil } from "lucide-react";
import type { FounderProfile } from "../types/diagnosis";
import { hasAnyProfileInfo } from "./FounderProfileSetup";

interface ProfileContextBarProps {
  profile: FounderProfile;
  onEdit: () => void;
  isSignedIn?: boolean;
  onSignIn?: () => void;
  isSigningIn?: boolean;
}

export function ProfileContextBar({
  profile,
  onEdit,
  isSignedIn = false,
  onSignIn,
  isSigningIn = false,
}: ProfileContextBarProps) {
  const isPopulated = hasAnyProfileInfo(profile);

  if (!isPopulated) {
    return (
      <div className="rounded-xl bg-[#08201E] border border-[#18423D] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#9AB9B2]">
          <Building2 className="w-4 h-4 text-[#C8F94C] shrink-0" aria-hidden="true" />
          <span>
            Add your business details so every answer fits your company size, stage, and industry.
          </span>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          {!isSignedIn && onSignIn && (
            <button
              type="button"
              onClick={onSignIn}
              disabled={isSigningIn}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#051614] border border-[#1E4F4B] hover:border-[#52DCE3]/60 text-xs font-medium text-[#52DCE3] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52DCE3]"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSigningIn ? "Signing in…" : "Sign in"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onEdit}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#0D2F2B] border border-[#235851] hover:border-[#C8F94C]/60 text-xs font-medium text-[#EEF5F2] hover:text-[#D2FE52] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
          >
            Add Business Details
          </button>
        </div>
      </div>
    );
  }

  const personLabel = [profile.founderName.trim(), profile.role]
    .filter(Boolean)
    .join(", ");

  const identityParts = [personLabel, profile.companyName.trim()].filter(Boolean);

  const detailParts = [
    profile.category,
    profile.subCategory,
    profile.businessType,
    profile.stage,
    profile.employeeCount.trim()
      ? `${profile.employeeCount.trim()} ${
          profile.employeeCount.trim() === "1" ? "person" : "people"
        }`
      : "",
    profile.revenueBracket && profile.revenueBracket !== "Prefer not to say"
      ? profile.revenueBracket
      : "",
  ].filter(Boolean);

  return (
    <div className="rounded-xl bg-[#08201E] border border-[#18423D] px-4 py-3 flex items-start sm:items-center justify-between gap-3">
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px]">
          <span className="text-[#7EA39B]">Tailored for</span>
          <span className="font-semibold text-[#EEF5F2]">
            {identityParts.length > 0 ? identityParts.join(" · ") : "Your Business"}
          </span>
        </div>

        {detailParts.length > 0 && (
          <p className="text-xs text-[#8EB2AA] leading-relaxed tabular-nums">
            {detailParts.join(" · ")}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {!isSignedIn && onSignIn && (
          <button
            type="button"
            onClick={onSignIn}
            disabled={isSigningIn}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#051614] border border-[#1E4F4B] hover:border-[#52DCE3]/60 text-xs font-medium text-[#52DCE3] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52DCE3]"
          >
            <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isSigningIn ? "Signing in…" : "Sign in"}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onEdit}
          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#0B2724] border border-[#1D4B44] hover:border-[#C8F94C]/50 text-xs font-medium text-[#C8DBD6] hover:text-[#D2FE52] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
        >
          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>
      </div>
    </div>
  );
}
