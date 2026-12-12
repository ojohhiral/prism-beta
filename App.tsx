import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { TopNav } from "./components/TopNav";
import type { AppView, SectionId } from "./components/TopNav";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { LandingPage } from "./components/LandingPage";
import { DecisionInput } from "./components/DecisionInput";
import { RippleEffectSection } from "./components/RippleEffectSection";
import { TangibleOutcomesSection } from "./components/TangibleOutcomesSection";
import { PlaybookSection } from "./components/PlaybookSection";
import { CounterMeasureSection } from "./components/CounterMeasureSection";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { BetaInsightsDrawer } from "./components/BetaInsightsDrawer";
import { DiagnosisSkeleton } from "./components/DiagnosisSkeleton";
import {
  EMPTY_PROFILE,
  FounderProfileSetup,
  hasAnyProfileInfo,
} from "./components/FounderProfileSetup";
import { ProfileContextBar } from "./components/ProfileContextBar";
import { DEFAULT_SCENARIO, TEST_SCENARIOS } from "./data/scenarios";
import {
  auth,
  isAdminUser,
  signInWithGoogle,
  signOutUser,
} from "./lib/firebase";
import {
  fetchUserBetaProfile,
  recordBetaSubmission,
  saveUserBetaProfile,
} from "./lib/betaStorage";
import type {
  DecisionRecord,
  DiagnosisResult,
  FounderProfile,
  TestScenario,
} from "./types/diagnosis";

const HISTORY_STORAGE_KEY = "ojoh-prism-decision-history-v1";
const PROFILE_STORAGE_KEY = "ojoh-prism-founder-profile-v1";

function loadInitialHistory(): DecisionRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialProfile(): FounderProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return EMPTY_PROFILE;
    return {
      founderName: typeof parsed.founderName === "string" ? parsed.founderName : "",
      role: typeof parsed.role === "string" ? parsed.role : "",
      companyName: typeof parsed.companyName === "string" ? parsed.companyName : "",
      category: typeof parsed.category === "string" ? parsed.category : "",
      subCategory: typeof parsed.subCategory === "string" ? parsed.subCategory : "",
      businessType: typeof parsed.businessType === "string" ? parsed.businessType : "",
      stage: typeof parsed.stage === "string" ? parsed.stage : "",
      employeeCount: typeof parsed.employeeCount === "string" ? parsed.employeeCount : "",
      revenueBracket: typeof parsed.revenueBracket === "string" ? parsed.revenueBracket : "",
    };
  } catch {
    return EMPTY_PROFILE;
  }
}

export default function App() {
  const [founderProfile, setFounderProfile] = useState<FounderProfile>(() =>
    loadInitialProfile()
  );
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);

  const [decisionText, setDecisionText] = useState<string>(DEFAULT_SCENARIO.decision);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(DEFAULT_SCENARIO.id);
  const [activeDiagnosis, setActiveDiagnosis] = useState<DiagnosisResult | null>(
    DEFAULT_SCENARIO.diagnosis
  );
  const [history, setHistory] = useState<DecisionRecord[]>(() => loadInitialHistory());
  const [activeRecordId, setActiveRecordId] = useState<string | null>(null);
  const [actionTakenMap, setActionTakenMap] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isBetaInsightsOpen, setIsBetaInsightsOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<SectionId>("decision-input");

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [hasCloudProfile, setHasCloudProfile] = useState<boolean>(false);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [isSavingProfile, setIsSavingProfile] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const founderProfileRef = useRef<FounderProfile>(founderProfile);
  const isSavingProfileRef = useRef<boolean>(false);

  useEffect(() => {
    founderProfileRef.current = founderProfile;
  }, [founderProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(founderProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [founderProfile]);

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      setAuthUser(user);
      setAuthError(null);

      if (!user || !user.emailVerified) {
        setHasCloudProfile(false);
        setIsBetaInsightsOpen(false);
        return;
      }

      // If handleSaveProfile is actively signing in and saving, let it own the write.
      if (isSavingProfileRef.current) {
        return;
      }

      try {
        const remote = await fetchUserBetaProfile(user.uid);
        if (!active) return;

        if (remote) {
          setFounderProfile({
            founderName: remote.founderName,
            role: remote.role,
            companyName: remote.companyName,
            category: remote.category,
            subCategory: remote.subCategory,
            businessType: remote.businessType,
            stage: remote.stage,
            employeeCount: remote.employeeCount,
            revenueBracket: remote.revenueBracket,
          });
          setHasCloudProfile(true);
        } else {
          setHasCloudProfile(false);
          const localProfile = founderProfileRef.current;
          if (hasAnyProfileInfo(localProfile)) {
            const saved = await saveUserBetaProfile(user.uid, localProfile, false);
            if (active && saved) {
              setHasCloudProfile(true);
            }
          } else if (user.displayName && !localProfile.founderName) {
            setFounderProfile((prev) =>
              prev.founderName ? prev : { ...prev, founderName: user.displayName ?? "" }
            );
          }
        }
      } catch (err) {
        console.error("Could not load beta profile:", err);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const switchView = useCallback((nextView: AppView) => {
    setCurrentView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Keep desktop and mobile navigation indicators synced with scroll position inside workspace
  useEffect(() => {
    if (currentView !== "workspace") return;

    const sectionIds: SectionId[] = [
      "decision-input",
      "ripple-effect",
      "tangible-outcomes",
      "playbook",
      "counter-measure",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeDiagnosis, isLoading, currentView]);

  const navigateToSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSignIn = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      const user = await signInWithGoogle();
      return user;
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (
        code === "auth/popup-closed-by-user" ||
        code === "auth/cancelled-popup-request"
      ) {
        setAuthError(
          "Sign-in was cancelled. Try again to save your profile, or skip to the workspace."
        );
      } else if (code === "auth/popup-blocked") {
        setAuthError(
          "Your browser blocked the Google sign-in popup. Please allow popups and try again."
        );
      } else {
        setAuthError("Could not sign in with Google right now. Please try again.");
      }
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setAuthError(null);
    try {
      await signOutUser();
      setHasCloudProfile(false);
      setIsBetaInsightsOpen(false);
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  }, []);

  const handleSaveProfile = async (nextProfile: FounderProfile) => {
    setFounderProfile(nextProfile);
    founderProfileRef.current = nextProfile;
    setAuthError(null);
    isSavingProfileRef.current = true;

    try {
      let targetUser = authUser;
      if (!targetUser && currentView === "profile") {
        targetUser = await handleSignIn();
        if (!targetUser) {
          // User cancelled sign-in; keep them on the form with their answers intact so they can retry or skip.
          return;
        }
      }

      if (targetUser && targetUser.emailVerified) {
        setIsSavingProfile(true);
        try {
          const saved = await saveUserBetaProfile(
            targetUser.uid,
            nextProfile,
            hasCloudProfile
          );
          if (saved) {
            setHasCloudProfile(true);
          }
        } catch (err) {
          console.error("Failed to save beta profile:", err);
          setAuthError(
            "We saved your profile locally, though cloud sync hit a snag. You can still continue."
          );
        } finally {
          setIsSavingProfile(false);
        }
      }

      setIsEditingProfile(false);
      if (currentView !== "workspace") {
        switchView("workspace");
      }
    } finally {
      isSavingProfileRef.current = false;
    }
  };

  const handleDecisionChange = (nextValue: string) => {
    setDecisionText(nextValue);
    if (error) setError(null);
    const matched = TEST_SCENARIOS.find((s) => s.decision === nextValue);
    setActiveScenarioId(matched ? matched.id : null);
  };

  const handleSelectScenario = (scenario: TestScenario) => {
    setError(null);
    setDecisionText(scenario.decision);
    setActiveScenarioId(scenario.id);
    setActiveDiagnosis(scenario.diagnosis);
    setActiveRecordId(null);
  };

  const handleDiagnose = async () => {
    const trimmed = decisionText.trim();
    if (!trimmed) {
      setError("Please describe a decision, message, or move to check.");
      textareaRef.current?.focus();
      return;
    }

    setError(null);
    setIsLoading(true);

    // Once the beta user's profile has been saved in Firestore, collect ONLY
    // the question/decision/message typed into "What decision, message, or move did you just make?"
    if (authUser?.emailVerified && hasCloudProfile) {
      const isExample = TEST_SCENARIOS.some(
        (scenario) => scenario.decision.trim() === trimmed
      );
      void recordBetaSubmission(authUser.uid, trimmed, isExample).catch((err) => {
        console.error("Failed to record beta decision submission:", err);
      });
    }

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision: trimmed,
          profile: hasAnyProfileInfo(founderProfile) ? founderProfile : undefined,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || !payload?.diagnosis) {
        throw new Error(
          payload?.error || "Couldn't check this decision right now. Please try again."
        );
      }

      const diagnosis = payload.diagnosis as DiagnosisResult;
      const newRecord: DecisionRecord = {
        id:
          typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `rec-${Date.now()}`,
        decision: trimmed,
        diagnosis,
        createdAt: new Date().toISOString(),
        actionTaken: false,
        sourceScenarioId: activeScenarioId ?? undefined,
      };

      setActiveDiagnosis(diagnosis);
      setActiveRecordId(newRecord.id);
      setHistory((prev) => [newRecord, ...prev].slice(0, 40));

      window.requestAnimationFrame(() => {
        const rippleEl = document.getElementById("ripple-effect");
        if (rippleEl) {
          rippleEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while checking this decision.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewDecision = () => {
    if (currentView !== "workspace") {
      switchView("workspace");
      return;
    }
    setDecisionText("");
    setActiveScenarioId(null);
    setActiveRecordId(null);
    setError(null);
    navigateToSection("decision-input");
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 180);
  };

  const handleSelectRecord = (record: DecisionRecord) => {
    setCurrentView("workspace");
    setDecisionText(record.decision);
    setActiveDiagnosis(record.diagnosis);
    setActiveRecordId(record.id);
    setActiveScenarioId(record.sourceScenarioId ?? null);
    setError(null);
    window.requestAnimationFrame(() => {
      navigateToSection("ripple-effect");
    });
  };

  const handleDeleteRecord = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (activeRecordId === id) {
      setActiveRecordId(null);
    }
  };

  const currentActionTaken = activeRecordId
    ? Boolean(history.find((r) => r.id === activeRecordId)?.actionTaken)
    : Boolean(activeScenarioId && actionTakenMap[activeScenarioId]);

  const handleToggleActionTaken = () => {
    if (activeRecordId) {
      setHistory((prev) =>
        prev.map((item) =>
          item.id === activeRecordId ? { ...item, actionTaken: !item.actionTaken } : item
        )
      );
      return;
    }

    if (activeScenarioId) {
      const nextVal = !actionTakenMap[activeScenarioId];
      setActionTakenMap((prev) => ({ ...prev, [activeScenarioId]: nextVal }));

      if (nextVal && activeDiagnosis) {
        const saved: DecisionRecord = {
          id: `scn-${Date.now()}`,
          decision: decisionText,
          diagnosis: activeDiagnosis,
          createdAt: new Date().toISOString(),
          actionTaken: true,
          sourceScenarioId: activeScenarioId,
        };
        setHistory((prev) => [saved, ...prev].slice(0, 40));
        setActiveRecordId(saved.id);
      }
    }
  };

  const hasSavedProfile = hasAnyProfileInfo(founderProfile);
  const adminAuthorized = isAdminUser(authUser);

  // Discreet keyboard shortcut (Ctrl/Cmd + Shift + K) strictly for the verified admin
  useEffect(() => {
    if (!adminAuthorized) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsBetaInsightsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [adminAuthorized]);

  const tailoredLabel = hasSavedProfile
    ? founderProfile.companyName.trim() ||
      founderProfile.role ||
      founderProfile.businessType ||
      founderProfile.category ||
      "your business"
    : null;

  return (
    <div id="top" className="min-h-dvh bg-[#0D2F2B] text-[#EEF5F2] flex flex-col">
      <TopNav
        currentView={currentView}
        activeSection={activeSection}
        onGoHome={() => switchView("landing")}
        onStartJourney={() => switchView("profile")}
        onNavigate={navigateToSection}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onNewDecision={handleNewDecision}
        historyCount={history.length}
        hasDiagnosis={currentView === "workspace" && Boolean(activeDiagnosis)}
      />

      <main
        className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 ${
          currentView === "workspace" ? "pb-24 md:pb-16" : "pb-16"
        } space-y-6 sm:space-y-8`}
      >
        {currentView === "landing" && (
          <motion.div
            key="view-landing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <LandingPage
              onStartJourney={() => switchView("profile")}
              onJumpToWorkspace={() => switchView("workspace")}
              hasSavedProfile={hasSavedProfile}
            />
          </motion.div>
        )}

        {currentView === "profile" && (
          <motion.div
            key="view-profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <FounderProfileSetup
              mode="onboarding"
              initialProfile={founderProfile}
              onSave={handleSaveProfile}
              onDismiss={() => switchView("workspace")}
              onBackToHome={() => switchView("landing")}
              userEmail={authUser?.email ?? null}
              onSignIn={async () => {
                await handleSignIn();
              }}
              onSignOut={handleSignOut}
              isSigningIn={isSigningIn}
              isSavingProfile={isSavingProfile}
              authError={authError}
            />
          </motion.div>
        )}

        {currentView === "workspace" && (
          <motion.div
            key="view-workspace"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Compact Active Context Strip */}
            <ProfileContextBar
              profile={founderProfile}
              onEdit={() => setIsEditingProfile(true)}
              isSignedIn={Boolean(authUser)}
              onSignIn={() => {
                void handleSignIn();
              }}
              isSigningIn={isSigningIn}
            />

            {/* Screen 1: Decision Logger */}
            <DecisionInput
              value={decisionText}
              onChange={handleDecisionChange}
              onDiagnose={handleDiagnose}
              onSelectScenario={handleSelectScenario}
              scenarios={TEST_SCENARIOS}
              activeScenarioId={activeScenarioId}
              isLoading={isLoading}
              error={error}
              textareaRef={textareaRef}
              tailoredLabel={tailoredLabel}
            />

            {/* Subtle structural divider separating input from output */}
            <div className="border-t border-[#18423D]" aria-hidden="true" />

            {/* Output Stack: Ripple Effect -> Real-World Impact -> Playbook -> Next Move */}
            {isLoading ? (
              <DiagnosisSkeleton />
            ) : activeDiagnosis ? (
              <motion.div
                key={`${activeDiagnosis.decisionSummary}-${activeRecordId ?? activeScenarioId ?? "live"}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 sm:space-y-10"
              >
                <RippleEffectSection ripple={activeDiagnosis.rippleEffect} />
                <TangibleOutcomesSection
                  outcomes={activeDiagnosis.tangibleOutcomes}
                  onGenerateMissing={handleDiagnose}
                  isGenerating={isLoading}
                />
                <PlaybookSection playbook={activeDiagnosis.playbook} />
                <CounterMeasureSection
                  counterMeasure={activeDiagnosis.counterMeasure}
                  actionTaken={currentActionTaken}
                  onToggleActionTaken={handleToggleActionTaken}
                />
              </motion.div>
            ) : null}
          </motion.div>
        )}
      </main>

      <footer
        className={`${
          currentView === "workspace" ? "hidden md:block" : "block"
        } border-t border-[#163D38]/80 bg-[#0A2724]/50 py-7`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7EA39B]">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-sm font-medium text-[#D6E5E1]">
              OJOH Prism
            </span>
            <span aria-hidden="true" className="text-[#3C6A62]">
              ·
            </span>
            <span>Clarity before action</span>
          </div>
          <div className="flex items-center gap-3 text-[#6B9189]">
            <span>Built for leaders whose calls shape a team</span>
            {adminAuthorized && (
              <>
                <span aria-hidden="true" className="text-[#265049]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setIsBetaInsightsOpen(true)}
                  className="text-[#6B9189] hover:text-[#52DCE3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52DCE3] rounded"
                >
                  Insights
                </button>
              </>
            )}
          </div>
        </div>
      </footer>

      {currentView === "workspace" && (
        <MobileBottomNav
          activeSection={activeSection}
          onNavigate={navigateToSection}
          hasDiagnosis={Boolean(activeDiagnosis)}
        />
      )}

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        records={history}
        activeRecordId={activeRecordId}
        onSelectRecord={handleSelectRecord}
        onDeleteRecord={handleDeleteRecord}
      />

      {adminAuthorized && (
        <BetaInsightsDrawer
          isOpen={isBetaInsightsOpen}
          onClose={() => setIsBetaInsightsOpen(false)}
        />
      )}

      {isEditingProfile && (
        <FounderProfileSetup
          mode="modal"
          initialProfile={founderProfile}
          onSave={handleSaveProfile}
          onDismiss={() => setIsEditingProfile(false)}
          userEmail={authUser?.email ?? null}
          onSignIn={async () => {
            await handleSignIn();
          }}
          onSignOut={handleSignOut}
          isSigningIn={isSigningIn}
          isSavingProfile={isSavingProfile}
          authError={authError}
        />
      )}
    </div>
  );
}
