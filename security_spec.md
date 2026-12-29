# Security Specification — Trinity and I

## 1. Data Invariants
1. **Admin Authority**: Content mutations (`siteSettings`, `projects`, `mediaGallery`, `annualPlans`, `accountabilityRecords`, `resources`, `admins`) and PII reads/updates (`partnershipApplications`, `contactMessages`) require a verified authenticated administrator (`request.auth.token.email_verified == true` and either bootstrapped owner email or `/admins/{uid}` document).
2. **Draft Isolation**: Unauthenticated public visitors can only `get` and `list` documents in `projects`, `mediaGallery`, `annualPlans`, `accountabilityRecords`, and `resources` when `resource.data.published == true`.
3. **PII Isolation**: `partnershipApplications` and `contactMessages` are write-once from the public (`create` only) with strict schema validation, forced initial status (`'New'` / `'Unread'`), `consent == true` (for partnerships), and `createdAt == request.time`. Public visitors cannot `get`, `list`, `update`, or `delete` any submitted applications or messages.
4. **No Shadow Fields**: Every collection enforces `keys().hasAll(...)` and `keys().hasOnly(...)` on create, and `affectedKeys().hasOnly(...)` on update.
5. **Path ID & String Size Guardrails**: Document IDs must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and list field enforces explicit `.size()` bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated write to `/siteSettings/main` -> `PERMISSION_DENIED`
2. Unverified email (`email_verified: false`) admin spoofing write to `/projects/love-beyond-bars` -> `PERMISSION_DENIED`
3. Non-admin authenticated user listing `/partnershipApplications` -> `PERMISSION_DENIED`
4. Non-admin authenticated user reading `/contactMessages/msg1` -> `PERMISSION_DENIED`
5. Public visitor creating `partnershipApplications` with `status: "Active"` (state shortcutting) -> `PERMISSION_DENIED`
6. Public visitor creating `partnershipApplications` with shadow field `isAdmin: true` -> `PERMISSION_DENIED`
7. Public visitor creating `partnershipApplications` with `consent: false` -> `PERMISSION_DENIED`
8. Public visitor creating `contactMessages` with forged past `createdAt` timestamp (`!= request.time`) -> `PERMISSION_DENIED`
9. Unauthenticated user reading unpublished draft project (`published: false`) -> `PERMISSION_DENIED`
10. Admin creating document with oversized ID (> 128 chars or invalid chars `../hack`) -> `PERMISSION_DENIED`
11. Non-admin user creating `/admins/{uid}` self-promotion document -> `PERMISSION_DENIED`
12. Public visitor updating an existing `contactMessages` document -> `PERMISSION_DENIED`
