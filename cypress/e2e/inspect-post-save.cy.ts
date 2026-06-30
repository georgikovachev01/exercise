import { createPartnerData } from "../data/partnerFactory";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Partner lifecycle - Diagnostics", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures state at each step after partner creation", () => {
    const partner = createPartnerData();

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();

    // Screenshot of partners list
    cy.screenshot("01-partners-list");
    cy.url().then((url) => cy.log(`Partners list URL: ${url}`));
    cy.get("body").then(($b) => cy.log(`Page text sample: ${$b.text().substring(0, 200)}`));

    partnersPage.openCreatePartnerForm();
    cy.screenshot("02-create-form-opened");
    cy.url().then((url) => cy.log(`Create form URL: ${url}`));

    // Log all form inputs
    cy.get("input, select, textarea").then(($inputs) => {
      const details = Array.from($inputs).map((el, i) => ({
        i,
        tag: el.tagName,
        type: el.getAttribute("type"),
        name: el.getAttribute("name"),
        id: el.getAttribute("id"),
        placeholder: el.getAttribute("placeholder"),
        className: el.getAttribute("class")?.substring(0, 30),
      }));
      cy.log("Form elements: " + JSON.stringify(details));
    });

    partnersPage.fillPartnerForm(partner);
    cy.screenshot("03-form-filled");

    partnersPage.savePartner();
    cy.wait(3000);
    cy.screenshot("04-after-save");

    cy.url().then((url) => {
      cy.log(`Post-save URL: ${url}`);
    });

    cy.get("body").then(($body) => {
      const text = $body.text();
      cy.log(`Has company name in DOM: ${text.includes(partner.companyName)}`);
      cy.log(`Page text sample: ${text.substring(0, 500)}`);

      // Log all buttons visible
      const buttons = Array.from($body.find("button, a[href]")).map((el, i) => ({
        i,
        tag: el.tagName,
        text: el.textContent?.trim().substring(0, 40),
        href: el.getAttribute("href"),
      }));
      cy.log("Buttons/links: " + JSON.stringify(buttons.slice(0, 20)));
    });
  });
});

