Product Requirements Document (PRD)
Project: Ledger (Living Expense Book)
1. Product Spine (Non-Negotiable)
Ledger is a living financial ledger, not a tracker, not a chat app, not a dashboard.
Every interaction must feel like writing a permanent record in a physical account book.
AI must never announce itself.
Speed must be perceived, not measured.
If a feature breaks the illusion of a book that records truth, it is rejected.
2. Primary User Loop (Frozen)
This loop must not change without explicit decision.
User opens the app.
An open ledger page is visible immediately.
Cursor is ready on the next line.
User types or speaks a natural sentence.
User submits.
The line is inscribed into the page.
Balance updates visibly on the page.
Cursor advances to the next line.
No intermediate screens.
No confirmations.
No success dialogs.
3. Core Interaction Rules (Hard Constraints)
No spinners or loaders.
No modal dialogs for entry confirmation.
No tables or spreadsheet layouts.
No chat bubbles.
No AI explanations or “thinking” indicators.
One font family only.
Two ink colors max for amounts (positive / negative).
Animations must be subtle, mechanical, and under 150ms (except page turns).
Input must always be available within one interaction.
4. Ledger Mechanics (Required Behavior)
Text aligns to horizontal ledger lines.
Descriptions are left-aligned; amounts are right-aligned.
Amounts appear slightly after description.
On submit:
Text briefly lightens.
Ink settles.
Entry finalizes.
Page shifts subtly to accommodate the new line.
“Balance carried forward” is visible and updates in place.
The book reacts. The UI does not celebrate.
5. AI Integration Rules
AI output must never be shown raw.
Corrections must appear as if the user wrote them correctly.
Errors are resolved inline, quietly.
AI latency is masked by ink and motion, not messages.
The ledger “understands”. It does not explain.
6. Visibility & Privacy Rules
A user sees:
Their own entries.
Their balances with others.
Group summaries may exist, but never feel like a report.
Nothing should feel like surveillance.
Ledger is personal even when shared.
7. “Feels Wrong If…” (Taste Guardrail)
The product has failed if it:
Feels like a chat app.
Feels playful or gamified.
Looks like a finance dashboard.
Shows tables, grids, or charts prominently.
Explains what the AI is doing.
Interrupts writing flow.
Requires users to “think” before entering text.
8. Explicit Permission to Vibe Code
Everything outside the above constraints is allowed to emerge organically.
Visual experiments, micro-animations, page details, and stylistic refinements are encouraged as long as they do not violate Sections 1–7.
9. Success Definition (Internal)
The product succeeds when:
A user can add an entry without thinking.
The ledger feels calm, serious, and inevitable.
Users trust the numbers without questioning the system.
The app feels slower to look at than it is to use.