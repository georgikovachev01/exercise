import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect required partner dropdowns", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  const captureVisibleOptions = (fileName: string) => {
    cy.get("body").then(($body) => {
      const visibleDropdown = $body
        .find(".ant-select-dropdown")
        .filter((_, el) => (el as HTMLElement).offsetParent !== null)
        .last();

      const options = Array.from(
        (visibleDropdown.length > 0 ? visibleDropdown : $body).find(
          '.ant-select-item-option-content, .ant-select-item-option, [role="option"], li'
        )
      )
        .map((el) => (el.textContent || "").trim())
        .filter((text) => text.length > 0)
        .slice(0, 200);

      cy.writeFile(fileName, options);
    });
  };

  it("captures service type and subscription plan options", () => {
    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    partnersPage.openCreatePartnerForm();

    cy.get("#partner-type-field", { timeout: 20000 }).click({ force: true });
    cy.contains('.ant-select-item-option-content, [role="option"]', /^Service$/i, { timeout: 20000 })
      .click({ force: true });

    cy.get("#service-types-field", { timeout: 20000 }).click({ force: true });
    captureVisibleOptions("service-type-options.json");
    cy.get("body").type('{esc}');

    cy.get("#subscription-tier-field", { timeout: 20000 }).click({ force: true });
    captureVisibleOptions("subscription-plan-options.json");
  });
});

