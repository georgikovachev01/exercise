import { createPartnerData } from "../data/partnerFactory";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect partner row actions", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures actions available for a partner row", () => {
    const partner = createPartnerData();

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();

    partnersPage.openCreatePartnerForm();
    partnersPage.fillPartnerForm(partner);
    partnersPage.savePartner();
    partnersPage.assertSaveSucceeded();

    partnersPage.goToList();
    partnersPage.searchPartner(partner.companyName);

    cy.contains("td, div, span", partner.companyName, { timeout: 20000 }).then(($cell) => {
      const row = $cell.closest("tr");

      if (row.length > 0) {
        const allCells = Array.from(row.find("td")).map((el, index) => ({
          index,
          text: (el.textContent || "").trim().slice(0, 400),
          className: el.getAttribute("class"),
          html: el.outerHTML.slice(0, 4000),
        }));

        const buttons = Array.from(row.find("button, a, [role='button'], [aria-label], [title]")).map((el) => ({
          tag: el.tagName,
          text: (el.textContent || "").trim(),
          className: el.getAttribute("class"),
          ariaLabel: el.getAttribute("aria-label"),
          title: el.getAttribute("title"),
          role: el.getAttribute("role"),
        }));

        cy.writeFile("row-actions.json", {
          mode: "table-row",
          rowHtml: row.get(0)?.outerHTML?.slice(0, 50000),
          allCells,
          buttons,
        });
      } else {
        const container = $cell.closest("div");
        const buttons = Array.from(container.find("button, a, [role='button'], [aria-label], [title]")).map((el) => ({
          tag: el.tagName,
          text: (el.textContent || "").trim(),
          className: el.getAttribute("class"),
          ariaLabel: el.getAttribute("aria-label"),
          title: el.getAttribute("title"),
          role: el.getAttribute("role"),
        }));

        cy.writeFile("row-actions.json", {
          mode: "div-container",
          containerHtml: container.get(0)?.outerHTML?.slice(0, 50000),
          buttons,
        });
      }
    });
  });
});
