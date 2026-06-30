import { createPartnerData } from "../data/partnerFactory";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect partner row menu", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures row action menu entries", () => {
    const partner = createPartnerData();

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();

    partnersPage.openCreatePartnerForm();
    partnersPage.fillPartnerForm(partner);
    partnersPage.savePartner();
    partnersPage.assertSaveSucceeded();

    partnersPage.goToList();
    partnersPage.searchPartner(partner.companyName);

    cy.contains("tr", partner.companyName, { timeout: 20000 }).within(() => {
      cy.get("#action-button").click({ force: true });
    });

    cy.wait(500);

    cy.get("body").then(($body) => {
      const menuItems = Array.from($body.find('.ant-menu-submenu-popup:visible .ant-menu-item, .ant-menu-item'))
        .map((el) => (el.textContent || "").trim())
        .filter(Boolean);

      cy.writeFile("row-menu-items.json", {
        menuItems,
        textSnippet: $body.text().slice(0, 6000),
      });
    });
  });
});
