import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import type { FounderProfile } from "../types/diagnosis";
import { db, handleFirestoreError, OperationType } from "./firebase";

const PROFILE_LIMITS = {
  founderName: 80,
  role: 80,
  companyName: 100,
  category: 80,
  subCategory: 100,
  businessType: 80,
  stage: 80,
  employeeCount: 24,
  revenueBracket: 60,
} as const;

const MAX_DECISION_LENGTH = 2000;

export interface BetaProfileRecord extends FounderProfile {
  id: string;
  userId: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface BetaSubmissionRecord {
  id: string;
  userId: string;
  profileId: string;
  decisionText: string;
  isExample: boolean;
  createdAt: Date | null;
}

function clampString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function toDateOrNull(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  return null;
}

export function sanitizeFounderProfile(profile: FounderProfile): FounderProfile {
  return {
    founderName: clampString(profile.founderName, PROFILE_LIMITS.founderName),
    role: clampString(profile.role, PROFILE_LIMITS.role),
    companyName: clampString(profile.companyName, PROFILE_LIMITS.companyName),
    category: clampString(profile.category, PROFILE_LIMITS.category),
    subCategory: clampString(profile.subCategory, PROFILE_LIMITS.subCategory),
    businessType: clampString(profile.businessType, PROFILE_LIMITS.businessType),
    stage: clampString(profile.stage, PROFILE_LIMITS.stage),
    employeeCount: clampString(profile.employeeCount, PROFILE_LIMITS.employeeCount),
    revenueBracket: clampString(profile.revenueBracket, PROFILE_LIMITS.revenueBracket),
  };
}

function hasAnyContextValue(profile: FounderProfile): boolean {
  return Boolean(
    profile.founderName ||
      profile.role ||
      profile.companyName ||
      profile.category ||
      profile.subCategory ||
      profile.businessType ||
      profile.stage ||
      profile.employeeCount ||
      profile.revenueBracket
  );
}

function mapProfileDoc(id: string, data: Record<string, unknown>): BetaProfileRecord {
  return {
    id,
    userId: typeof data.userId === "string" ? data.userId : id,
    founderName: typeof data.founderName === "string" ? data.founderName : "",
    role: typeof data.role === "string" ? data.role : "",
    companyName: typeof data.companyName === "string" ? data.companyName : "",
    category: typeof data.category === "string" ? data.category : "",
    subCategory: typeof data.subCategory === "string" ? data.subCategory : "",
    businessType: typeof data.businessType === "string" ? data.businessType : "",
    stage: typeof data.stage === "string" ? data.stage : "",
    employeeCount: typeof data.employeeCount === "string" ? data.employeeCount : "",
    revenueBracket: typeof data.revenueBracket === "string" ? data.revenueBracket : "",
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
  };
}

export async function fetchUserBetaProfile(
  uid: string
): Promise<BetaProfileRecord | null> {
  const path = `betaProfiles/${uid}`;
  try {
    const snap = await getDoc(doc(db, "betaProfiles", uid));
    if (!snap.exists()) return null;
    return mapProfileDoc(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserBetaProfile(
  uid: string,
  profile: FounderProfile,
  knownToExist: boolean
): Promise<boolean> {
  const sanitized = sanitizeFounderProfile(profile);
  if (!hasAnyContextValue(sanitized)) {
    return false;
  }

  const path = `betaProfiles/${uid}`;
  const docRef = doc(db, "betaProfiles", uid);

  let exists = knownToExist;
  if (!exists) {
    try {
      const snap = await getDoc(docRef);
      exists = snap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  if (exists) {
    try {
      await updateDoc(docRef, {
        ...sanitized,
        updatedAt: serverTimestamp(),
      });
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  try {
    await setDoc(docRef, {
      userId: uid,
      ...sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function recordBetaSubmission(
  uid: string,
  decisionText: string,
  isExample: boolean
): Promise<string | null> {
  const cleaned = clampString(decisionText, MAX_DECISION_LENGTH);
  if (!cleaned) return null;

  const path = "betaSubmissions";
  try {
    const createdRef = await addDoc(collection(db, "betaSubmissions"), {
      userId: uid,
      profileId: uid,
      decisionText: cleaned,
      isExample: Boolean(isExample),
      createdAt: serverTimestamp(),
    });
    return createdRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAllBetaResearchData(): Promise<{
  profiles: BetaProfileRecord[];
  submissions: BetaSubmissionRecord[];
}> {
  let profiles: BetaProfileRecord[] = [];
  let submissions: BetaSubmissionRecord[] = [];

  try {
    const profilesSnap = await getDocs(
      query(
        collection(db, "betaProfiles"),
        orderBy("updatedAt", "desc"),
        limit(200)
      )
    );
    profiles = profilesSnap.docs.map((d) =>
      mapProfileDoc(d.id, d.data() as Record<string, unknown>)
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "betaProfiles");
  }

  try {
    const submissionsSnap = await getDocs(
      query(
        collection(db, "betaSubmissions"),
        orderBy("createdAt", "desc"),
        limit(500)
      )
    );
    submissions = submissionsSnap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        userId: typeof data.userId === "string" ? data.userId : "",
        profileId: typeof data.profileId === "string" ? data.profileId : "",
        decisionText: typeof data.decisionText === "string" ? data.decisionText : "",
        isExample: Boolean(data.isExample),
        createdAt: toDateOrNull(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "betaSubmissions");
  }

  return { profiles, submissions };
}

export async function deleteBetaSubmission(submissionId: string): Promise<void> {
  const path = `betaSubmissions/${submissionId}`;
  try {
    await deleteDoc(doc(db, "betaSubmissions", submissionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
