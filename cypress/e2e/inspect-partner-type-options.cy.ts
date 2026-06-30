import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect partner type options", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures visible partner type options", () => {
    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    partnersPage.openCreatePartnerForm();

    cy.get("#partner-type-field", { timeout: 20000 }).click({ force: true });

    cy.get("body").then(($body) => {
      const options = Array.from(
        $body.find('[role="option"], .ant-select-item-option-content, .ant-select-item-option, li')
      )
        .map((el) => (el.textContent || "").trim())
        .filter((text) => text.length > 0)
        .slice(0, 100);

      cy.writeFile("partner-type-options.json", options);
    });
  });
});

