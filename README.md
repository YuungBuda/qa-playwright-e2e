# QA Automation — Playwright E2E Suite

![Playwright E2E](https://github.com/YuungBuda/qa-playwright-e2e/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation for a public demo e-commerce application
([Sauce Demo](https://www.saucedemo.com)), written in **JavaScript** with
**Playwright**.

**21 automated scenarios · 3 browser projects · runs in CI on every push**

---

## Why this repository exists

A portfolio test suite is only convincing if it looks like something a team
would actually maintain. This one is built the way a real suite is built:
page objects instead of selectors scattered through the specs, test data kept
out of the test logic, assertions that describe behaviour, and failure
artifacts that let you debug a red build without re-running it locally.

## Stack

| Layer | Choice |
|---|---|
| Test runner | Playwright Test |
| Language | JavaScript (Node 18+) |
| Pattern | Page Object Model |
| CI | GitHub Actions (Chromium + Firefox) |
| Reporting | HTML report, JUnit XML, traces, video |

## Project structure

```
.
├── fixtures/
│   └── users.js               # accounts and product data used by the specs
├── pages/
│   ├── BasePage.js            # shared navigation behaviour
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── login.spec.js          # 6 scenarios
│   ├── inventory.spec.js      # 5 scenarios
│   ├── cart.spec.js           # 6 scenarios
│   └── checkout.spec.js       # 4 scenarios
├── playwright.config.js
└── .github/workflows/playwright.yml
```

## Coverage

| Area | Scenarios |
|---|---|
| Authentication | valid login, wrong password, locked-out account, empty form, password masking, dismissible error banner |
| Product catalogue | catalogue renders, sort by price (asc/desc), sort by name (A–Z, Z–A) |
| Cart | add one, add many, remove from catalogue, cart listing, remove from cart page, persistence across navigation |
| Checkout | full purchase flow, missing first name, missing postal code, cancel returns to cart |

## Design decisions

- **Page Object Model.** Every selector lives in one place. When the UI
  changes, exactly one file changes.
- **Stable selectors.** The suite targets `data-test` attributes instead of
  CSS chains, so a layout refactor does not break the tests.
- **Test data is data.** Accounts and product names live in `fixtures/`, not
  inline in the specs, so a scenario can be re-pointed at another environment.
- **Failures are debuggable.** `trace: on-first-retry`,
  `screenshot: only-on-failure` and `video: retain-on-failure` mean a red
  build comes with everything needed to understand it.
- **Retries only in CI.** Local runs fail fast and honestly; CI retries twice
  to absorb network flakiness against a third-party site.
- **Bounded parallelism on CI.** Two workers in CI, unlimited locally, so the
  demo host is not hammered.

## Running locally

```bash
npm install
npx playwright install
npm test
```

Useful variants:

```bash
npm run test:headed      # watch the browser
npm run test:chromium    # single browser
npm run test:ui          # Playwright's UI mode
npm run report           # open the last HTML report
```

Point the suite at another environment with `BASE_URL`:

```bash
BASE_URL=https://staging.example.com npm test
```

## Continuous integration

`.github/workflows/playwright.yml` runs the suite on every push and pull
request, in a matrix of **Chromium** and **Firefox**, uploading the HTML
report as an artifact on success and failure.

## Notes

The target application is Sauce Demo, a site published specifically for test
automation practice, so the suite is reproducible by anyone who clones it.
