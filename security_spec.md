# Security Specification — RR Tech Labs Real-Time App Analytics

## 1. Data Invariants
1. Document IDs in `/appMetrics/{appId}` are strictly restricted to the 8 RR Tech Labs catalog apps: `app1`, `app2`, `app3`, `app4`, `app5`, `app6`, `app7`, `app8`.
2. Documents contain strictly 6 fields (`appId`, `downloads`, `views`, `shares`, `slideInteractions`, `updatedAt`) with zero PII.
3. Counter fields must always be non-negative integers (`>= 0`) and on public updates may only advance by `0` or `+1` per field, with at least one counter increasing by `1`.
4. `appId` is immutable after creation and must equal the document ID path segment.
5. `updatedAt` must always equal `request.time` (server timestamp).
6. Arbitrary overwrites, counter resets/decrements, shadow/ghost fields, and deletions are blocked for non-admin clients.

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Shadow field injection on create: `{ appId: 'app1', downloads: 1, views: 0, shares: 0, slideInteractions: 0, updatedAt: SERVER_TIME, isVerified: true }`
2. Invalid document ID poisoning: `/appMetrics/malicious_id_999` create attempt
3. Mass inflation on update: `{ downloads: 999999, updatedAt: SERVER_TIME }` (delta > 1)
4. Counter decrement/reset on update: `{ downloads: 0, updatedAt: SERVER_TIME }` when existing is `5`
5. Spoofed client timestamp: `{ downloads: existing.downloads + 1, updatedAt: '2026-01-01T00:00:00Z' }`
6. Missing required fields on create: `{ appId: 'app1', downloads: 1 }`
7. Wrong field type poisoning: `{ downloads: "100", updatedAt: SERVER_TIME }`
8. Changing immutable `appId`: `{ appId: 'app2', downloads: existing.downloads + 1, updatedAt: SERVER_TIME }` on `/appMetrics/app1`
9. No-op spam update (no counter incremented): `{ downloads: existing.downloads, updatedAt: SERVER_TIME }`
10. Unauthenticated/non-admin delete on `/appMetrics/app1`
11. Unauthenticated write to default-deny path `/admins/attacker`
12. Email spoofing without `email_verified == true` attempting admin override update
