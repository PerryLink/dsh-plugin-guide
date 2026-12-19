export const MAX_GUIDE_INDEX_TOKENS = 600;

/**
 * Enforces the <=600-token first-screen index budget for dsh-plugin-guide
 * and routes conformance checks cleanly to dsh-standards.
 * @param {string | undefined} skillMarkdown
 */
export function evaluateGuideIndexV2(skillMarkdown) {
  const text = String(skillMarkdown || '');
  const estimatedTokens = Math.ceil(text.length / 3.5);
  return {
    estimatedTokens,
    withinBudget: estimatedTokens <= MAX_GUIDE_INDEX_TOKENS,
    routedChecker: 'dsh-standards',
  };
}
