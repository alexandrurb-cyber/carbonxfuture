// CXF Portal configuration — these values are public by design.
// Real security is enforced by database Row Level Security policies.
const CXF_SUPABASE_URL = 'https://zohskwbavtzvecqziklq.supabase.co';
const CXF_SUPABASE_KEY = 'sb_publishable_K-4sl6hEk75fByleZEZcfA_f_Zha9aI';
const CXF_ADMIN_EMAILS = ['desk@carbonxfuture.com', 'alexandrurb@icloud.com', 'carbonxfuture@gmail.com'];

// CXF Quantification Methodology v1.0-draft factors (tCO2 / tCO2e per 1,000 US gallons).
// Interim pending independent expert opinion. CXF-FC: not offered (would double count).
const CXF_FACTORS = {
  collection:              { factor: 6.3,  label: 'Collection (CXF-CO — v1.0-draft, eligibility-gated)' },
  collection_rerefining:   { factor: 0.60, label: 'Re-refining (CXF-RR Tier 1 — v1.0-draft)' }
  // Factors are per 1,000 US gallons — canonical basis of the CXF Quantification Methodology v1.0-draft (Aug 2026).
  // CXF-CO requires the E1–E4 eligibility conditions (demonstrated uncontrolled-combustion baseline).
  // CXF-RR Tier 2 (measured facility data) up to ≈1.3 t/1,000 gal is desk-assessed, not self-served.
};

// Market Access subscriptions ($199 collector / $299 processor), billed from day one
// since 2026-12-12 (no free trial). Members approved before that date are
// grandfathered with subscription_status 'exempt' (portal/schema-paid-membership.sql).
// New members start as 'unpaid' and need 'active' for market features
// ('trial' kept only for any Stripe trial started before the change).
const CXF_ENFORCE_SUBSCRIPTION = true;
const CXF_SUB_OK = ['active', 'exempt', 'trial'];
