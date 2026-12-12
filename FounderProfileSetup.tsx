import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight, Building2, ChevronDown, LogIn, LogOut, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  BUSINESS_CATEGORIES,
  BUSINESS_STAGES,
  BUSINESS_SUBCATEGORIES,
  BUSINESS_TYPES,
  LEADER_ROLES,
  REVENUE_BRACKETS,
} from "../data/profileOptions";
import type { FounderProfile } from "../types/diagnosis";

export const EMPTY_PROFILE: FounderProfile = {
  founderName: "",
  role: "",
  companyName: "",
  category: "",
  subCategory: "",
  businessType: "",
  stage: "",
  employeeCount: "",
  revenueBracket: "",
};

interface FounderProfileSetupProps {
  mode: "onboarding" | "modal";
  initialProfile: FounderProfile;
  onSave: (profile: FounderProfile) => void | Promise<void>;
  onDismiss: () => void;
  onBackToHome?: () => void;
  userEmail?: string | null;
  onSignIn?: () => void | Promise<void>;
  onSignOut?: () => void | Promise<void>;
  isSigningIn?: boolean;
  isSavingProfile?: boolean;
  authError?: string | null;
}

const inputBaseClass =
  "w-full min-h-[46px] rounded-xl bg-[#051614] border border-[#1B4943] px-3.5 py-2.5 text-[15px] text-[#EEF5F2] placeholder:text-[#577D75] focus:outline-none focus:border-[#C8F94C] focus:ring-2 focus:ring-[#D2FE52]/25 transition-colors";

const selectBaseClass =
  "w-full min-h-[46px] appearance-none rounded-xl bg-[#051614] border border-[#1B4943] pl-3.5 pr-10 py-2.5 text-[15px] text-[#EEF5F2] focus:outline-none focus:border-[#C8F94C] focus:ring-2 focus:ring-[#D2FE52]/25 transition-colors cursor-pointer";

export function hasAnyProfileInfo(profile: FounderProfile): boolean {
  return Boolean(
    profile.founderName.trim() ||
      profile.role ||
      profile.companyName.trim() ||
      profile.category ||
      profile.subCategory ||
      profile.businessType ||
      profile.stage ||
      profile.employeeCount.trim() ||
      profile.revenueBracket
  );
}

export function FounderProfileSetup({
  mode,
  initialProfile,
  onSave,
  onDismiss,
  onBackToHome,
  userEmail = null,
  onSignIn,
  onSignOut,
  isSigningIn = false,
  isSavingProfile = false,
  authError = null,
}: FounderProfileSetupProps) {
  const [form, setForm] = useState<FounderProfile>(initialProfile);
  const [validationError, setValidationError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setForm(initialProfile);
    setValidationError(null);
  }, [initialProfile]);

  const updateField = <K extends keyof FounderProfile>(
    key: K,
    value: FounderProfile[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (validationError) setValidationError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned: FounderProfile = {
      founderName: form.founderName.trim(),
      role: form.role,
      companyName: form.companyName.trim(),
      category: form.category,
      subCategory: form.subCategory,
      businessType: form.businessType,
      stage: form.stage,
      employeeCount: form.employeeCount.trim(),
      revenueBracket: form.revenueBracket,
    };

    if (!hasAnyProfileInfo(cleaned)) {
      setValidationError(
        "Fill in at least a couple of details so we can tailor your answers, or skip for now."
      );
      return;
    }

    await onSave(cleaned);
  };

  const formContent = (
    <div className="rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 border-t-[#C8F94C] p-5 sm:p-8 shadow-2xl">
      {mode === "onboarding" && (
        <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[#143934]">
          {onBackToHome ? (
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[36px] -ml-1.5 px-1.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#8EB2AA] hover:text-[#EEF5F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          ) : (
            <span />
          )}
          <span className="font-mono text-xs text-[#7EA39B] tabular-nums">
            Step 1 of 2 · Your Context
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#0D2F2B] border border-[#1D4E47] flex items-center justify-center shrink-0 mt-0.5">
            <Building2 className="w-5 h-5 text-[#C8F94C]" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-serif text-[22px] sm:text-2xl font-semibold tracking-tight text-[#EEF5F2]">
              {mode === "onboarding"
                ? "Tell us about yourself and your business."
                : "Your Role & Business Profile"}
            </h1>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#9AB9B2] leading-relaxed">
              Your role, your company&apos;s journey and the environment you operate in will help us build a profile rooted in your reality, not generic business assumptions.
            </p>
          </div>
        </div>

        {mode === "modal" && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close business profile"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 flex items-center justify-center rounded-lg text-[#9AB9B2] hover:text-[#EEF5F2] hover:bg-[#0D2F2B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Beta Google Sign-In Bar */}
      {(onSignIn || userEmail) && (
        <div className="mt-5 rounded-xl bg-[#051614] border border-[#163D38] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          {userEmail ? (
            <>
              <div className="text-xs sm:text-[13px] text-[#9AB9B2] min-w-0 truncate">
                <span>Signed in as </span>
                <span className="text-[#EEF5F2] font-medium">{userEmail}</span>
              </div>
              {onSignOut && (
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="min-h-[34px] px-2.5 py-1 text-xs font-medium text-[#8EB2AA] hover:text-[#EEF5F2] transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52]"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              )}
            </>
          ) : (
            <>
              <p className="text-xs sm:text-[13px] text-[#9AB9B2] leading-relaxed">
                Sign in with Google to save your profile and keep your context across sessions.
              </p>
              {onSignIn && (
                <button
                  type="button"
                  onClick={() => void onSignIn()}
                  disabled={isSigningIn}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#0D2F2B] border border-[#235851] hover:border-[#52DCE3]/70 text-xs sm:text-[13px] font-medium text-[#EEF5F2] hover:text-[#52DCE3] transition-colors inline-flex items-center justify-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52DCE3]"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#52DCE3]" aria-hidden="true" />
                  <span>{isSigningIn ? "Signing in…" : "Sign in with Google"}</span>
                </button>
              )}
            </>
          )}
        </div>
      )}

      {authError && (
        <p role="alert" className="mt-3 text-xs sm:text-sm text-[#DF7C5B]">
          {authError}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Your Name */}
          <div>
            <label
              htmlFor="profile-founder-name"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Your Name
            </label>
            <input
              id="profile-founder-name"
              type="text"
              maxLength={80}
              value={form.founderName}
              onChange={(e) => updateField("founderName", e.target.value)}
              placeholder="e.g., Hiral"
              className={inputBaseClass}
            />
          </div>

          {/* Your Position / Role */}
          <div>
            <label
              htmlFor="profile-role"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Your Position / Role
            </label>
            <div className="relative">
              <select
                id="profile-role"
                value={form.role}
                onChange={(e) => updateField("role", e.target.value)}
                className={`${selectBaseClass} ${!form.role ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select position (Founder, CEO, Manager…)</option>
                {LEADER_ROLES.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Company Name (full width anchor for clean 2-col symmetry) */}
          <div className="sm:col-span-2">
            <label
              htmlFor="profile-company-name"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Company Name
            </label>
            <input
              id="profile-company-name"
              type="text"
              maxLength={100}
              value={form.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              placeholder="e.g., Ojoh Studio"
              className={inputBaseClass}
            />
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="profile-category"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Business Category
            </label>
            <div className="relative">
              <select
                id="profile-category"
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className={`${selectBaseClass} ${!form.category ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select category (B2B, D2C, B2C…)</option>
                {BUSINESS_CATEGORIES.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Sub-Category */}
          <div>
            <label
              htmlFor="profile-subcategory"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Sub-Category
            </label>
            <div className="relative">
              <select
                id="profile-subcategory"
                value={form.subCategory}
                onChange={(e) => updateField("subCategory", e.target.value)}
                className={`${selectBaseClass} ${!form.subCategory ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select sub-category (Services, Hard Goods…)</option>
                {BUSINESS_SUBCATEGORIES.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Type of Business */}
          <div>
            <label
              htmlFor="profile-business-type"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Type of Business
            </label>
            <div className="relative">
              <select
                id="profile-business-type"
                value={form.businessType}
                onChange={(e) => updateField("businessType", e.target.value)}
                className={`${selectBaseClass} ${!form.businessType ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select type (Family Business, Startup, MSME…)</option>
                {BUSINESS_TYPES.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Stage */}
          <div>
            <label
              htmlFor="profile-stage"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Current Stage
            </label>
            <div className="relative">
              <select
                id="profile-stage"
                value={form.stage}
                onChange={(e) => updateField("stage", e.target.value)}
                className={`${selectBaseClass} ${!form.stage ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select stage (Pre-Revenue, Seed, Series A…)</option>
                {BUSINESS_STAGES.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Number of Employees */}
          <div>
            <label
              htmlFor="profile-employees"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Number of Employees
            </label>
            <input
              id="profile-employees"
              type="text"
              inputMode="numeric"
              maxLength={20}
              value={form.employeeCount}
              onChange={(e) => updateField("employeeCount", e.target.value)}
              placeholder="e.g., 25"
              className={`${inputBaseClass} tabular-nums`}
            />
          </div>

          {/* Annual Revenue */}
          <div>
            <label
              htmlFor="profile-revenue"
              className="block text-xs sm:text-[13px] font-medium text-[#C8DBD6] mb-1.5"
            >
              Annual Revenue
            </label>
            <div className="relative">
              <select
                id="profile-revenue"
                value={form.revenueBracket}
                onChange={(e) => updateField("revenueBracket", e.target.value)}
                className={`${selectBaseClass} ${!form.revenueBracket ? "text-[#6D928A]" : ""}`}
              >
                <option value="">Select revenue bracket</option>
                {REVENUE_BRACKETS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#08201E] text-[#EEF5F2]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#7EA39B] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {validationError && (
          <p role="alert" className="text-sm text-[#DF7C5B]">
            {validationError}
          </p>
        )}

        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#8EB2AA] hover:text-[#EEF5F2] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FE52] rounded-lg"
          >
            {mode === "onboarding" ? "Skip to Workspace" : "Cancel"}
          </button>

          <button
            type="submit"
            disabled={isSavingProfile || isSigningIn}
            className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-xl bg-[#D2FE52] hover:bg-[#DCFF70] active:scale-[0.99] text-[#071D1B] font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(210,254,82,0.25)] transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08201E] focus-visible:ring-[#D2FE52]"
          >
            <span>
              {isSavingProfile
                ? "Saving Profile…"
                : mode === "onboarding"
                  ? userEmail
                    ? "Continue to OJOH Prism"
                    : "Sign in & Continue"
                  : "Save Profile"}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );

  if (mode === "onboarding") {
    return (
      <div className="max-w-3xl mx-auto w-full py-2 sm:py-6 space-y-6 sm:space-y-8">
        <div className="relative max-w-2xl mx-auto text-center px-2 pt-1">
          {/* Soft ambient glow behind the framing line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,249,76,0.08)_0%,rgba(82,220,227,0.03)_48%,transparent_75%)] blur-xl"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative font-serif italic text-[18px] sm:text-[21px] leading-[1.6] text-[#DCEBE7]"
          >
            Before exploring a decision, we need to understand{" "}
            <span className="text-[#52DCE3]">the world it sits in</span> because
            the same decision can create{" "}
            <span className="text-[#C8F94C]">very different outcomes</span> in
            different organisations.
          </motion.p>

          {/* Calm expanding prism underline */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.25 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-5 mx-auto max-w-xs flex items-center justify-center gap-3 origin-center"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#52DCE3]/45 to-[#C8F94C]/70" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C8F94C] shrink-0" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#52DCE3]/45 to-[#C8F94C]/70" />
          </motion.div>
        </div>

        {formContent}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Edit role and business profile"
    >
      <div
        className="fixed inset-0 bg-[#041110]/75 backdrop-blur-xs"
        onClick={onDismiss}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl my-auto max-h-[92dvh] overflow-y-auto rounded-2xl">
        {formContent}
      </div>
    </div>
  );
}
