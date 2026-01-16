# Ledger — a Living Expense Book

Ledger is a friend-expense tracker designed as a **living ledger book**, not a spreadsheet.  
You don’t “add transactions” — you **write entries**, and the book records them.

The UI is intentionally old-school. The behavior is modern.

---

## Core Idea

- Money feels permanent when it’s written.
- Software should feel instant even when it’s doing heavy work.
- AI should be invisible, not theatrical.

Ledger combines:
- Natural language input (text or voice)
- AI parsing (hidden)
- A mechanical, book-like interaction model users already understand

---

## Experience Model

**Mental model:** writing in a physical account book.

**User flow:**
1. Open the app → a ledger page is already open.
2. Type or speak:  
   `rajveer owes me 50 for bread`
3. The line is written into the page.
4. Ink settles. Balance updates. Page accepts the entry.
5. Cursor moves to the next line. Ready again.

No forms. No confirmations. No friction.

---

## Design Principles

- **Ledger first**: the book is the product.
- **Zero lag perception**: every action responds immediately with motion.
- **Mechanical feedback**: snapping lines, ink settling, page shifts.
- **Minimalism with weight**: nothing decorative without meaning.
- **Familiarity over novelty**: school registers, bank passbooks, account ledgers.

---

## Key UI Concepts

### Ledger Page
- Aged paper texture (subtle).
- Horizontal ledger lines.
- Fixed left margin for descriptions.
- Fixed right column for amounts.
- Date header at top.
- “Balance carried forward” at bottom.

### Entry Behavior
- Text snaps to ledger lines.
- Amounts appear slightly after description.
- Right-aligned amounts only.
- Cursor jumps with a small vertical drop (ledger return).

### AI Inference (Hidden)
- On submit:
  - Text briefly lightens.
  - Ink spread animation (50–100ms).
  - Line reappears finalized.
- No loaders. No spinners. No “AI thinking”.

### Page Motion
- Page shifts upward slightly after each entry.
- Page turns only on:
  - Date change
  - Group change
  - History navigation

---

## Navigation

Bottom navigation (icon-only):
- **Ledger** — write & view current page
- **Overview** — balances (still ledger-styled)
- **History** — older pages

The Ledger screen remains the primary surface.

---

## Voice Input

- Native speech recognition (React Native).
- Mic integrated into the page, not floating UI.
- Voice → text appears directly on the ledger.
- Same submission behavior as typing.

Voice never changes the mental model.

---

## Data Model (Conceptual)

- Groups (shared ledgers)
- Members (names mapped to users)
- Entries (raw text + parsed structure)
- Balances (derived, not primary)

Under the hood: fully structured, exportable, auditable.  
On the surface: handwritten permanence.

---

## Non-Goals

- No spreadsheet tables.
- No visible AI explanations.
- No excessive textures or effects.
- No gamification.
- No notifications that break the illusion.

---

## Why This Exists

Most expense apps feel like accounting software.  
Ledger feels like **writing the truth down**.

> “It feels like a book.  
> It behaves like software.”

That sentence governs every design and engineering decision.

---

## Status

Early concept → design-driven build.  
Expect iteration, restraint, and removal of anything that feels clever instead of inevitable.
![alt text](<ChatGPT Image Jan 16, 2026 at 10_37_55 PM.png>)