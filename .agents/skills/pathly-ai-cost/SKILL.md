---
name: pathly-ai-cost
description: Measure and reduce Gemini token usage in AI Navigator while preserving the response contract.
---

1. Trace `src/server/services/aiNavigatorService.ts` and `src/server/validation/aiNavigator.ts`. Prepare synthetic minimal, complete and near-limit requests. Include a retry and a malformed response in mocks.
2. For an authorized benchmark, collect only numeric usage metadata from each attempt. Sum totalTokenCount per logical request, including retries. Track missing counts separately. Compare the same model, request set and configuration before and after.
3. Try one change at a time. Omit absent optional fields, consolidate repeated instructions or use a supported structured response schema. Check output limits for truncated JSON.
4. Validate every result with aiNavigatorGuidanceSchema. Compare valid response rate, allowed next-step links, latency and tokens per valid result. Keep the baseline if quality regresses. Mock responses test behavior but cannot establish real token savings.
