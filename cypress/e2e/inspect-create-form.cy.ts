import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect create partner form", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("writes form element metadata to disk", () => {
    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    partnersPage.openCreatePartnerForm();

    cy.get("input, textarea, select, [role='combobox']").then(($els) => {
      const elements = Array.from($els).map((el, index) => ({
        index,
        tag: el.tagName,
        type: el.getAttribute("type"),
        name: el.getAttribute("name"),
        id: el.getAttribute("id"),
        placeholder: el.getAttribute("placeholder"),
        role: el.getAttribute("role"),
        ariaLabel: el.getAttribute("aria-label"),
        readOnly: (el as HTMLInputElement).readOnly ?? false,
        disabled: (el as HTMLInputElement).disabled ?? false,
        visible: (el as HTMLElement).offsetParent !== null,
        className: (el.getAttribute("class") || "").slice(0, 150),
      }));

      cy.writeFile("create-form-elements.json", elements);
    });

    cy.get("body").then(($body) => {
      cy.writeFile("create-form-text.txt", $body.text().slice(0, 5000));
    });
  });
});

