import db from './providers.json';

export const providersMeta = db.meta;
export const providers = db.providers;

// Helper API (used by the app)
export function getProvidersByBenefit(benefitId: string) {
  const query = benefitId.toLowerCase();
  return providers.filter((p) =>
    query === 'all' ? true : (p.benefits ?? []).some((b: string) => b.toLowerCase().includes(query))
  );
}

// Convenience type
export type Provider = (typeof providers)[number];
