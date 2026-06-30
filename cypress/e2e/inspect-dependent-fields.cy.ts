import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect dependent partner fields", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures field ids before and after partner type selection", () => {
    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    partnersPage.openCreatePartnerForm();

    cy.get("input, textarea, select, [role='combobox']").then(($els) => {
      const before = Array.from($els).map((el, index) => ({
        index,
        tag: el.tagName,
        id: el.getAttribute("id"),
        type: el.getAttribute("type"),
        name: el.getAttribute("name"),
        placeholder: el.getAttribute("placeholder"),
        role: el.getAttribute("role"),
        ariaLabel: el.getAttribute("aria-label"),
        readOnly: (el as HTMLInputElement).readOnly ?? false,
        visible: (el as HTMLElement).offsetParent !== null,
      }));
      cy.writeFile("dependent-fields-before.json", before);
    });

    cy.get("#partner-type-field", { timeout: 20000 }).click({ force: true });
    cy.contains('[role="option"], .ant-select-item-option-content, li, div', /^Service$/i, { timeout: 20000 })
      .first()
      .click({ force: true });

    cy.wait(2000);

    cy.get("input, textarea, select, [role='combobox']").then(($els) => {
      const after = Array.from($els).map((el, index) => ({
        index,
        tag: el.tagName,
        id: el.getAttribute("id"),
        type: el.getAttribute("type"),
        name: el.getAttribute("name"),
        placeholder: el.getAttribute("placeholder"),
        role: el.getAttribute("role"),
        ariaLabel: el.getAttribute("aria-label"),
        readOnly: (el as HTMLInputElement).readOnly ?? false,
        visible: (el as HTMLElement).offsetParent !== null,
      }));
      cy.writeFile("dependent-fields-after.json", after);
    });

    cy.get("body").then(($body) => {
      cy.writeFile("dependent-fields-text.txt", $body.text().slice(0, 6000));
    });
  });
});

