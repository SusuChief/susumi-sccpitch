# Project rules
- Round terms (USD, December 2026 Bullish V2) live in `seedRound` in `src/lib/financial-reference.ts`, covered by its bun test file; update both together. Why: one source for figures shown in several sections.
- All pitch figures come from the Bullish V2 workbook (pitch case, with Conservative/Optimistic in Growth); do not derive monthly break-even from annual totals. Why: the deck and model are one source now.
- Standalone investor PDFs are generated into Files, not served by the app, to avoid bypassing the existing access gate.
- Centralise version, jurisdiction restrictions and attestation expiry in the shared attestation-rules module, re-exported by src/lib, with concrete tests so browser and server use the same rules; save completed forms through the server atomically with code consumption before granting access.
- Admin access log lives at /admin, gated by Supabase Auth plus has_role admin; investors still use access codes only. Why: admin data needs real server-side checks.

- Section visibility tracking uses `useSectionView` in src/hooks. Why: one IntersectionObserver pattern for all pitch sections.
