# OJOH Prism — Firestore Security Specification

## 1. Security Model & Roles
- **Unauthenticated Visitor**: Zero Firestore read or write access.
- **Verified Beta User (`isVerifiedUser()`)**: Authenticated via Google Sign-In (`request.auth != null && request.auth.token.email_verified == true`).
  - May create, read (`get`), and update their own `/betaProfiles/{uid}` document (`profileId == request.auth.uid`).
  - May **not** list `/betaProfiles` (prevents PII leakage of other founders' names, companies, or revenue brackets).
  - May create immutable `/betaSubmissions/{submissionId}` documents **only after** `/betaProfiles/{uid}` already exists in Firestore, containing only `userId`, `profileId`, `decisionText`, `isExample`, and `createdAt`.
  - May read (`get`/`list`) only their own `/betaSubmissions` (`resource.data.userId == request.auth.uid`).
  - May **not** update or delete `/betaSubmissions` or delete `/betaProfiles`.
- **Admin (`isAdmin()`)**: Verified user whose email is `ojohbyhiral@gmail.com` or who has an entry in `/admins/{uid}`.
  - May read (`get`/`list`) all `/betaProfiles` and `/betaSubmissions` for beta analysis and CSV export.
  - May delete spam/test records in `/betaProfiles` or `/betaSubmissions`.
- **Admin Allowlist (`/admins/{adminId}`)**: Completely immutable from client SDKs (`list, create, update, delete: if false`).

## 2. Data Invariants & Size Bounds
| Entity | Field | Type | Bounds / Constraint |
| --- | --- | --- | --- |
| `BetaProfile` | `userId` | `string` | `1..128`, equals `request.auth.uid` on create, immutable on update |
| `BetaProfile` | `founderName` | `string` | `0..80` |
| `BetaProfile` | `role` | `string` | `0..80` |
| `BetaProfile` | `companyName` | `string` | `0..100` |
| `BetaProfile` | `category` | `string` | `0..80` |
| `BetaProfile` | `subCategory` | `string` | `0..100` |
| `BetaProfile` | `businessType` | `string` | `0..80` |
| `BetaProfile` | `stage` | `string` | `0..80` |
| `BetaProfile` | `employeeCount` | `string` | `0..24` |
| `BetaProfile` | `revenueBracket` | `string` | `0..60` |
| `BetaProfile` | `createdAt` | `timestamp` | `== request.time` on create, immutable on update |
| `BetaProfile` | `updatedAt` | `timestamp` | `== request.time` on create and update |
| `BetaProfile` | Context completeness | invariant | At least 1 of the 9 context fields must be non-empty |
| `BetaSubmission` | `userId` | `string` | `1..128`, equals `request.auth.uid` |
| `BetaSubmission` | `profileId` | `string` | `1..128`, equals `request.auth.uid`, `/betaProfiles/{profileId}` MUST exist |
| `BetaSubmission` | `decisionText` | `string` | `1..2000` (non-empty) |
| `BetaSubmission` | `isExample` | `bool` | strict boolean |
| `BetaSubmission` | `createdAt` | `timestamp` | `== request.time` |

## 3. Dirty Dozen Adversarial Payloads (Must All Fail / Deny)
1. **Unauthenticated read of `/betaProfiles/{uid}`**: `auth = null`, `GET /betaProfiles/user_a` -> **DENY** (Auth gate).
2. **Unverified email spoof**: `auth = { uid: "u1", token: { email: "ojohbyhiral@gmail.com", email_verified: false } }`, `LIST /betaProfiles` -> **DENY** (`email_verified == true` required).
3. **Cross-user profile read (PII leak)**: `auth = user_b`, `GET /betaProfiles/user_a` -> **DENY** (`profileId == request.auth.uid` fails).
4. **Non-admin profile enumeration**: `auth = user_b`, `LIST /betaProfiles` -> **DENY** (`allow list: if isAdmin()`).
5. **Cross-user profile impersonation on create**: `auth = user_b`, `CREATE /betaProfiles/user_a` with `userId: "user_a"` -> **DENY**.
6. **Mass-assignment / extra field injection**: `CREATE /betaProfiles/user_a` with extra key `isAdmin: true` or `diagnosisBlob: "..."` -> **DENY** (`hasOnly` rejects unknown keys).
7. **Shadow update of immutable keys**: `UPDATE /betaProfiles/user_a` attempting to change `userId` or `createdAt` -> **DENY** (`affectedKeys().hasOnly(...)` + equality checks).
8. **Timestamp spoofing**: `CREATE /betaProfiles/user_a` with client-forged `createdAt` != `request.time` -> **DENY**.
9. **Submission before profile exists**: `auth = user_new` (no `/betaProfiles/user_new` doc), `CREATE /betaSubmissions/sub_1` -> **DENY** (`exists(/databases/.../betaProfiles/...)` gate).
10. **Oversized payload DoS**: `CREATE /betaSubmissions/sub_1` with `decisionText` of 2,500 chars -> **DENY** (`size() <= 2000`).
11. **Mutating an immutable submission**: `UPDATE /betaSubmissions/sub_1` by owner or admin -> **DENY** (`allow update: if false`).
12. **Self-promotion to admin / path-traversal ID**: `CREATE /admins/user_b` or `GET /betaProfiles/..%2Fadmins` -> **DENY** (`admins` write denied; `isValidId` rejects non-`[a-zA-Z0-9_-]` IDs).
