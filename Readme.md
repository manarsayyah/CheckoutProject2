# Frontend Checkout Flow

A clean, responsive multi-step checkout flow built with pure HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.

---

## Project Description

This project implements a complete payment checkout experience across five steps:

1. **Order Summary** — displays cart items, subtotals, tax, and total
2. **Personal Information** — collects full name, email, and phone number
3. **Shipping Address** — collects street, city, state, ZIP, and country
4. **Payment Details** — collects card number, expiry, CVV, and cardholder name
5. **Confirmation** — shows a success screen with order reference, or a failure screen with retry option

---

## Features

- Inline field validation with clear error messages
- Real-time card number formatting (e.g. `1234 5678 9012 3456`)
- Card brand detection (Visa, Mastercard, Amex)
- Loading spinner during payment submission simulation
- Success and failure states
- "Same as billing" checkbox on address step
- Fully responsive — works on mobile, tablet, and desktop
- No frameworks, no npm, no build step — one HTML file

---

## How to Run Locally

**Option 1 — Open directly in a browser (simplest):**

```bash
# Just double-click checkout.html, or open it from your browser:
File → Open File → select checkout.html
```

**Option 2 — Serve with a local server (recommended to avoid any browser restrictions):**

Using Python (built into most systems):

```bash
# Python 3
python -m http.server 8080

# Then open in your browser:
# http://localhost:8080/checkout.html
```

Using Node.js:

```bash
npx serve .
# Then open the URL shown in the terminal
```

---

## Project Structure

```
checkout.html    ← entire app: HTML structure, CSS styles, and JS logic
README.md        ← this file
```

Everything lives in a single self-contained file for simplicity and portability.

---

## Simulating Payment States

| Scenario       | How to trigger                                      |
|----------------|-----------------------------------------------------|
| ✅ Success      | Enter any valid card number (e.g. `4111 1111 1111 1111`) |
| ❌ Failure      | Enter a card number starting with `0000`            |

---

## Design Decisions

**Single file** — keeping HTML, CSS, and JS in one file makes the project zero-dependency and trivial to run or share.

**Step-by-step flow** — breaking the form into logical steps reduces cognitive load and makes validation per-step clearer for the user.

**Inline validation** — errors appear immediately on submission attempt, next to the relevant field, rather than in a summary at the top.

**Simulated async** — a 2.2-second delay with a spinner mimics a real API call and demonstrates loading state UX without requiring a backend.

**Responsive grid** — the form uses a two-column CSS grid that collapses to one column on small screens via a single media query.