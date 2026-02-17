export function canUseAdvancedRecommendations(tier: "FREE" | "PRO") {
  return tier === "PRO";
}

export function canUseFutureARPreview(tier: "FREE" | "PRO") {
  return tier === "PRO";
}
