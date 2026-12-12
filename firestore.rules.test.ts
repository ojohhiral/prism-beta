/**
 * Adversarial Security Rules Test Matrix for OJOH Prism (Phase 0 Spec).
 * Maps each of the 12 "Dirty Dozen" attack vectors and positive baseline flows
 * to expected Firestore rule outcomes for /betaProfiles, /betaSubmissions, and /admins.
 */

export interface RulesTestCase {
  id: string;
  title: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  path: string;
  actor: "unauthenticated" | "unverified_admin_email" | "beta_user_a" | "beta_user_b" | "verified_admin";
  expected: "ALLOW" | "DENY";
  rationale: string;
}

export const FIRESTORE_RULES_TEST_MATRIX: RulesTestCase[] = [
  // Positive baselines
  {
    id: "POS-01",
    title: "Verified user creates own beta profile with valid 9 context fields",
    operation: "create",
    path: "/betaProfiles/user_a",
    actor: "beta_user_a",
    expected: "ALLOW",
    rationale: "Matches uid, passes isValidBetaProfile, server timestamps equal request.time.",
  },
  {
    id: "POS-02",
    title: "Verified user updates own context fields while preserving createdAt & userId",
    operation: "update",
    path: "/betaProfiles/user_a",
    actor: "beta_user_a",
    expected: "ALLOW",
    rationale: "affectedKeys restricted to context fields + updatedAt == request.time.",
  },
  {
    id: "POS-03",
    title: "Verified user logs decision text after profile exists",
    operation: "create",
    path: "/betaSubmissions/sub_001",
    actor: "beta_user_a",
    expected: "ALLOW",
    rationale: "Only records decisionText/isExample after exists(/betaProfiles/user_a).",
  },
  {
    id: "POS-04",
    title: "Verified admin lists all beta profiles and submissions for research",
    operation: "list",
    path: "/betaProfiles",
    actor: "verified_admin",
    expected: "ALLOW",
    rationale: "Bootstrapped admin email verified via email_verified == true.",
  },

  // Dirty Dozen Adversarial Vectors
  {
    id: "ADV-01",
    title: "Unauthenticated visitor attempts to read a beta profile",
    operation: "get",
    path: "/betaProfiles/user_a",
    actor: "unauthenticated",
    expected: "DENY",
    rationale: "Default deny + isVerifiedUser() requirement.",
  },
  {
    id: "ADV-02",
    title: "Unverified account spoofing admin email attempts to list profiles",
    operation: "list",
    path: "/betaProfiles",
    actor: "unverified_admin_email",
    expected: "DENY",
    rationale: "isAdmin() requires request.auth.token.email_verified == true.",
  },
  {
    id: "ADV-03",
    title: "Beta user B attempts to read Beta user A's profile",
    operation: "get",
    path: "/betaProfiles/user_a",
    actor: "beta_user_b",
    expected: "DENY",
    rationale: "Strict owner check prevents cross-tenant PII disclosure.",
  },
  {
    id: "ADV-04",
    title: "Beta user attempts to list all /betaProfiles",
    operation: "list",
    path: "/betaProfiles",
    actor: "beta_user_b",
    expected: "DENY",
    rationale: "Listing profiles is restricted solely to isAdmin().",
  },
  {
    id: "ADV-05",
    title: "Beta user B attempts to create profile under user A's UID",
    operation: "create",
    path: "/betaProfiles/user_a",
    actor: "beta_user_b",
    expected: "DENY",
    rationale: "profileId == request.auth.uid and incoming().userId == request.auth.uid.",
  },
  {
    id: "ADV-06",
    title: "Mass assignment injection of extra fields (e.g. role='admin' or AI output blob)",
    operation: "create",
    path: "/betaSubmissions/sub_002",
    actor: "beta_user_a",
    expected: "DENY",
    rationale: "hasOnly(['userId','profileId','decisionText','isExample','createdAt']) blocks extra fields.",
  },
  {
    id: "ADV-07",
    title: "Shadow update attempting to alter createdAt or userId on profile",
    operation: "update",
    path: "/betaProfiles/user_a",
    actor: "beta_user_a",
    expected: "DENY",
    rationale: "affectedKeys().hasOnly(...) and immutable field checks block tampering.",
  },
  {
    id: "ADV-08",
    title: "Client-forged timestamp bypassing serverTimestamp()",
    operation: "create",
    path: "/betaSubmissions/sub_003",
    actor: "beta_user_a",
    expected: "DENY",
    rationale: "incoming().createdAt == request.time enforces server-generated timestamps.",
  },
  {
    id: "ADV-09",
    title: "Submitting a decision before creating a BetaProfile document",
    operation: "create",
    path: "/betaSubmissions/sub_004",
    actor: "beta_user_b",
    expected: "DENY",
    rationale: "Relational exists(/betaProfiles/{profileId}) master gate requires profile first.",
  },
  {
    id: "ADV-10",
    title: "Oversized decisionText (>2000 chars) DoS payload",
    operation: "create",
    path: "/betaSubmissions/sub_005",
    actor: "beta_user_a",
    expected: "DENY",
    rationale: "Static size bound rejects payload before relational exists() check.",
  },
  {
    id: "ADV-11",
    title: "Attempting to mutate an existing BetaSubmission record",
    operation: "update",
    path: "/betaSubmissions/sub_001",
    actor: "beta_user_a",
    expected: "DENY",
    rationale: "Submissions are strictly append-only (allow update: if false).",
  },
  {
    id: "ADV-12",
    title: "Attempting privilege escalation via /admins/{uid} write or invalid ID",
    operation: "create",
    path: "/admins/user_b",
    actor: "beta_user_b",
    expected: "DENY",
    rationale: "/admins denies all client writes; isValidId blocks malformed IDs.",
  },
];
