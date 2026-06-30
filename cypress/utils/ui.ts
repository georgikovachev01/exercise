export const clickByText = (text: RegExp | string, selector = "button, a, [role='button'], [role='menuitem']") => {
  cy.contains(selector, text).should("be.visible").click();
};

export const typeIntoFirstExisting = (
  selectors: string[],
  value: string,
  options: Partial<Cypress.TypeOptions> = {}
) => {
  const combinedSelector = selectors.join(", ");

  cy.get(combinedSelector, { timeout: 30000 }).first().clear().type(value, options);
};
