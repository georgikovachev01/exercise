import { createPartnerData, createUpdatedPartnerData } from "../data/partnerFactory";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Partners lifecycle", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("creates a partner and updates it successfully", () => {
    const partner = createPartnerData();
    const updatedPartner = createUpdatedPartnerData(partner);
    const createdNameFragment = partner.companyName.split("-")[0];
    const updatedNameFragment = `${createdNameFragment} Updated`;

    cy.intercept({ method: "GET", url: "**/partners**" }).as("getPartners");

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    cy.wait("@getPartners", { timeout: 30000 }).its("response.statusCode").should("be.oneOf", [200, 304]);

    partnersPage.openCreatePartnerForm();
    partnersPage.fillPartnerForm(partner);
    partnersPage.savePartner();
    partnersPage.assertSaveSucceeded();
    cy.wait(2000);

    partnersPage.assertPartnerIsVisible(createdNameFragment);

    partnersPage.openPartnerEditorByName(createdNameFragment);
    partnersPage.assertFormContains(partner);

    partnersPage.fillPartnerForm(updatedPartner);
    partnersPage.savePartner();
    partnersPage.assertSaveSucceeded();
    cy.wait(2000);

    partnersPage.assertPartnerIsVisible(updatedNameFragment);

    partnersPage.openPartnerEditorByName(updatedNameFragment);
    partnersPage.assertFormContains(updatedPartner);
  });
});
