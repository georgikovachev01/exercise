# Cypress E2E Test Suite - Partner Workflows

End-to-end test suite for partner workflows using Cypress + TypeScript.

---

# Installation and Run

## Prerequisites

- Node.js 18+ (recommended LTS)
- npm 9+
- Access to the target environment under test
- Valid test credentials (email/password)

---

## Install dependencies

```bash
npm install
```

---

## Configure environment variables

This project expects credentials through Cypress environment values:

- `EMAIL`
- `PASSWORD`

Credentials can be provided using `cypress.env.json` (local only, do not commit secrets):

```json
{
  "EMAIL": "your-test-email@example.com",
  "PASSWORD": "your-test-password"
}
```

or using CLI flags:

```bash
npx cypress run --env EMAIL=your-test-email@example.com,PASSWORD=your-test-password
```

---

## Run tests

### Headless mode

```bash
npx cypress run
```

### Interactive UI mode

```bash
npx cypress open
```

### Run a single spec

```bash
npx cypress run --spec "cypress/e2e/partner-lifecycle.cy.ts"
```

---

# Assumptions Made During Implementation

- A stable test environment is available and accessible during execution.
- Test credentials are valid and have permissions required for partner-related actions.
- UI selectors (IDs, classes, roles) are stable enough for automated testing.
- Partner-related UI labels and workflows do not change frequently.
- Test execution is independent, but shared environments may require external data cleanup.
- Generated JSON/text files from inspection tests are acceptable artifacts for debugging and analysis.

---

# Important Architectural and Technical Decisions

## Page Object Model (POM)

The project uses Page Object Model architecture.

Application pages are separated into reusable classes under:

```
cypress/pages/
```

Examples:

- LoginPage
- DashboardPage
- PartnersPage

This reduces duplicated selectors and keeps test scenarios easier to maintain.

---

## TypeScript-based implementation

Tests and helpers are implemented using TypeScript to provide:

- Better editor support
- Safer refactoring
- Improved code readability

---

## Separation of concerns

Project structure:

```
cypress/
│
├── e2e/        # test scenarios and specs
│
├── pages/      # page objects and UI interactions
│
├── data/       # test data generation/factories
│
├── fixtures/   # static test data
│
├── support/    # Cypress commands and configuration
│
└── utils/      # reusable helper functions
```

---

## Inspection tests

Besides functional lifecycle tests, additional inspection specs are used to capture UI states such as:

- dropdown options
- validation states
- available values

The collected data can be stored as JSON for traceability.

---

## Credential handling

Sensitive data is not hardcoded inside tests.

Credentials are provided through Cypress environment variables/configuration.

---

## CI readiness

The repository is prepared for automated execution through CI workflow configuration:

```
.github/workflows/e2e.yml
```

---

# What I Would Improve or Extend With More Time

- Add automated test data setup and cleanup APIs to reduce environment dependency.
- Introduce more stable selectors using `data-testid`.
- Reduce dependency on CSS selectors where possible.
- Improve retry strategy and flaky test handling.
- Add network-level assertions instead of relying only on UI waits.
- Add richer test reporting (JUnit, Allure, Mochawesome).
- Add environment profiles for different targets (dev/stage/prod).
- Increase negative-path coverage:
  - invalid inputs
  - permissions
  - edge cases
- Add linting and formatting rules.
- Add pre-commit checks for better code consistency.
- Improve reusable fixtures and factories for different partner scenarios.
- Add smoke/regression tagging for faster CI execution.
- Document common troubleshooting cases:
  - authentication issues
  - selector changes
  - unstable UI states
