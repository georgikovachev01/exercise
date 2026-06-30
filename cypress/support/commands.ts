declare global {
  namespace Cypress {
    interface Chainable {
      login(email?: string, password?: string): Chainable<void>;
      byTestId(testId: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

Cypress.Commands.add("byTestId", (testId: string) => {
  return cy.get(`[data-testid="${testId}"], [data-cy="${testId}"]`);
});

Cypress.Commands.add("login", (email?: string, password?: string) => {
  const resolvedEmail = email || Cypress.env("EMAIL");
  const resolvedPassword = password || Cypress.env("PASSWORD");

  cy.visit("/");

  cy.get('input[type="email"], input[name*="email"]').first().clear().type(resolvedEmail);
  cy.get('input[type="password"], input[name*="password"]').first().clear().type(resolvedPassword, { log: false });
  cy.contains('button, [role="button"]', /log in|login|sign in/i).click();

  // Landing page checks are intentionally broad until product-owned test ids are available.
  cy.url().should("not.include", "login");
});

export {};
