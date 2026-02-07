// TODO: M9 - Soft-Mandatory Rating Enforcement
// Tasks: T-075 to T-080
//
// Features to implement (per DL5 decision):
// - Skipable rating reminder pop-up after match (can dismiss)
// - Gatekeeping logic: block new match actions if previous rating incomplete
// - Clear UX message: "Henüz değerlendirilmemiş bir geçmiş maçınız var. Devam etmek için lütfen puanlayın."
// - One-tap rating UI (max 3 seconds to complete)
// - Incentive system: small "experience points" for completing ratings
//
// Implementation approach:
// - Check for pending ratings when user tries to:
//   - Create new match
//   - Apply to existing match
//   - Open match discovery
// - Show skipable pop-up initially (soft)
// - Block action if rating still pending (gatekeeping)
//
// Files to create:
// - src/components/RatingReminderModal.js
// - src/hooks/usePendingRatings.js
// - src/utils/ratingGatekeeper.js

export default {};
