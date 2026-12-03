---
type: llm
focus: trace
weight: 1
---

If PricingSection.tsx animates anything (transitions beyond color/opacity, keyframes, transforms), it respects prefers-reduced-motion (e.g. motion-reduce: / motion-safe: classes); if it has no motion beyond color changes this passes
