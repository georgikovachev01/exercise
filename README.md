# Avtoikonom E2E Automation Framework

A production-ready **Cypress + TypeScript** E2E testing framework for the Avtoikonom partner management system. This solution implements automated testing of the required partner lifecycle workflow with a maintainable page-object-based structure.

## ✅ Scope Covered

The primary automated scenario is designed to cover the full assignment workflow:
- User authentication (login)
- Navigation to the Partners section
- Partner creation with unique test data
- Validation that the created partner is visible and can be reopened
- Partner update with changed persisted fields
- Validation that the updated values are persisted correctly after reopening the entity

## Quick Start

### Install dependencies
```bash
npm install
```

### Run tests
```bash
# Headless mode (recommended for CI)
npm run test:e2e

# Interactive mode
npm run cy:open

# All specs
npm run cy:run:headless
```

## Main Test Flow

The main assignment scenario is implemented in `cypress/e2e/partner-lifecycle.cy.ts` and follows these phases:
1. Navigate to login page
2. Authenticate with provided credentials
3. Navigate to `Partners`
4. Create a new partner
5. Save and validate successful creation
6. Reopen the created partner and validate data
7. Update the partner
8. Save and validate successful update
9. Reopen the updated partner and validate persisted values

## Architecture & Design Decisions

### 🏗️ Layered Page Object Model
- **Specs** (`e2e/*.cy.ts`) - business workflows
- **Pages** (`pages/*.ts`) - reusable UI interactions and assertions
- **Data** (`data/partnerFactory.ts`) - unique and deterministic partner data generation
- **Support** (`support/commands.ts`, `support/e2e.ts`) - global bootstrap and commands
- **Utils** (`utils/ui.ts`) - lightweight DOM helpers

Why this structure:
- Clear separation between workflow intent and selector logic
- Easy selector maintenance in a single place
- Reusable methods for future partner scenarios
- Scales better than embedding selectors in specs

### 🎯 Selector Strategy
The framework uses fallback selectors to reduce brittleness:
- exact input types when available (`email`, `tel`)
- `name` / `placeholder` attribute matching
- text-based button discovery for actions such as save/create/update
- final positional fallback only when semantic selectors are unavailable

### 📊 Test Data Management
- `@faker-js/faker` is used to generate unique partner data per run
- partner names and emails include timestamps/random suffixes to avoid collisions
- update flow changes multiple persisted fields (`companyName`, `email`, `phone`) for stronger validation

### 🔐 Configuration & Environment
Credentials are configured in `cypress.config.js` and can be overridden with environment variables:
```bash
CYPRESS_EMAIL=test_qa_ex@example.com
CYPRESS_PASSWORD=test_qa_ex@example.com
```

### 🧪 Validation Strategy
To satisfy the assignment, validation is not limited to URL redirects.
The scenario validates persistence by:
- asserting successful save responses
- returning to the partners list
- finding the created/updated partner by name
- reopening the entity
- asserting field values in the form

## Project Structure

```text
cypress/
├── e2e/
│   ├── partner-lifecycle.cy.ts
│   ├── inspect-login.cy.ts
│   ├── inspect-detailed.cy.ts
│   └── inspect-post-save.cy.ts
├── pages/
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   └── PartnersPage.ts
├── data/
│   └── partnerFactory.ts
├── support/
│   ├── commands.ts
│   └── e2e.ts
├── utils/
│   └── ui.ts
└── fixtures/
    ├── users.json
    └── partner.template.json
```

## Assumptions

- The application is accessible at `https://dev.admin.avtoikonom.com`
- Login succeeds with the provided credentials
- Partners are reachable through `/partners`
- After save, the UI returns to a non-create/non-edit state
- Created/updated partners can be found again through list navigation or search
- Address is always populated with `Sofia, Bulgaria`
- Type is always selected as `Service / Сервиз`

## What I Would Improve With More Time

- Replace fallback selectors with product-owned `data-testid` hooks
- Add API-level cleanup for created entities
- Add richer reporting (Allure / JUnit / artifact publishing)
- Add negative and validation scenarios
- Extract environment profiles for dev/staging/prod
- Add dedicated diagnostics outside the main regression path

## Submission Guidance

Before submission, run:
```bash
npm install
npm run test:e2e
```

Then push the repository and provide:
- GitHub repository link
- instructions from this README
- any assumptions or known limitations

## Default Credentials

- Email: `test_qa_ex@example.com`
- Password: `test_qa_ex@example.com`
