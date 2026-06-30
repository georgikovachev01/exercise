import { createPartnerData } from "../data/partnerFactory";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect open partner behavior", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("creates partner and inspects open action", () => {
    const partner = createPartnerData();

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();

    partnersPage.openCreatePartnerForm();
    partnersPage.fillPartnerForm(partner);
    partnersPage.savePartner();
    partnersPage.assertSaveSucceeded();

    partnersPage.goToList();
    partnersPage.searchPartner(partner.companyName);
    partnersPage.assertPartnerIsVisible(partner.companyName);

    partnersPage.openPartnerEditorByName(partner.companyName);

    cy.location().then((location) => {
      cy.get("body").then(($body) => {
        cy.writeFile("open-partner-inspection.json", {
          location,
          hasNameField: $body.find("#name-field").length > 0,
          hasEditButton: $body.text().includes("Edit"),
          textSnippet: $body.text().slice(0, 6000),
        });
      });
    });
  });
});
