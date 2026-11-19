export const EDUCATIONAL_DISCLAIMER = 'neoviv is a tracking and educational tool. It does not provide medical advice, diagnosis, or dosing recommendations. Always consult a licensed provider.';

export const freeAccess = () => ({ status: 'free' as const, isMember: true, trialEndsAt: null, currentPeriodEnd: null });