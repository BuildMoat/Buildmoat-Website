---
name: Homepage section order
description: Full list of homepage sections after Aug 2026 redesign — component names, copy themes, and background colours.
---

# Homepage section order (as of Aug 2026)

Render order in `client/src/pages/Home.tsx`:

| Component | Copy theme | Background |
|---|---|---|
| `Hero` | "AI Accountability, Without the Paper Trail." | Dark (hero image + overlay) |
| `ProblemSection` | "AI is already making decisions." + 5 questions | bg-foreground (dark) |
| `SolutionSection` | "Stop reconstructing. Start capturing." + evidence chain | bg-background (light) |
| `HowItWorks` | APPROVE / MONITOR / ESCALATE / EVIDENCE | bg-foreground (dark) |
| `EvidenceCapture` | WHO / WHAT / WHY / WHEN / OVERSIGHT / OUTCOME | bg-background (light) |
| `AccountabilityChain` | "From accountability to evidence" — 6-step chain | bg-muted/30 (light-muted) |
| `WhoWeWorkWith` | "Built for regulated financial services" — 6 sectors | bg-foreground (dark) |
| `WhatYouGet` | "One accountability layer. Multiple obligations." — 5 frameworks | bg-background (light) |
| `WhyBuildMoat` | Policy / Approval / Control / Activity / Oversight / Evidence | bg-muted/30 (light-muted) |
| `FinalCTA` | "Ready when you need it." | bg-foreground (dark) |
| `DemoFormSection` | Inline form — "Prove it for one decision." | bg-foreground (dark) |

**New components** (created Aug 2026): `EvidenceCapture`, `AccountabilityChain`, `WhyBuildMoat`

## Design system conventions applied

- Section labels: `font-mono text-[10px] tracking-[0.2em] uppercase text-*/35`
- Grid cells: `gap-px bg-foreground/[0.08]` separator pattern (existing)
- Chain/step lists: `border-b border-foreground/[0.08]` with dot connectors
- Headline leading: `leading-[1.05]` (tighter than previous `[1.1]`)
- Hero: Playfair Display only — all other headings use Inter

**Why:** The demo modal was removed in favour of inline DemoFormSection. All CTAs use `scrollToDemo()` (scrolls to `#demo-form`) or `scrollToHowItWorks` (scrolls to `#how-it-works`).
