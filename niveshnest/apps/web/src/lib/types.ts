export type Language = "en" | "hi";

export interface Scheme {
  id: string;
  slug: string;
  name_en: string;
  name_hi: string;
  category: string;
  description_en: string;
  description_hi: string;
  min_investment: number;
  max_investment?: number;
  tenure: string;
  risk_level: string;
  suitable_for: string[];
  age_eligibility: string;
  tax_benefit: string;
  payout_type: string;
  lock_in: string;
  interest_info: string;
  ministry: string;
  official_source: string;
  last_updated: string;
  last_verified_at: string;
  verification_status: string;
  trust_score?: number;
}
