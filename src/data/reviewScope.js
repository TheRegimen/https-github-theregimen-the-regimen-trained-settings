const retiredOffering = /\b(?:kids?|children|youth|teens?|nutrition|personal[-\s]+train(?:ing|ers?)|one[-\s]+on[-\s]+one|1(?::|[-\s]+on[-\s]+)1|open[-\s]+gym|regimen cup|hope for the cities|sponsorships?)\b/i

export function isGroupClassReview(text) {
  return typeof text === 'string' && Boolean(text.trim()) && !retiredOffering.test(text)
}
