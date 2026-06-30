import { createPartnerData } from "../data/partnerFactory";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { PartnersPage } from "../pages/PartnersPage";

describe("Inspect partner save validation", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const partnersPage = new PartnersPage();

  it("captures filled form state and validation after save click", () => {
    const partner = createPartnerData();

    loginPage.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
    dashboardPage.openPartnersFromNavigation();
    partnersPage.openCreatePartnerForm();
    partnersPage.fillPartnerForm(partner);

    cy.get("body").then(($body) => {
      const snapshotBefore = {
        name: ($body.find("#name-field").val() as string) || null,
        typeFieldValue: ($body.find("#partner-type-field").val() as string) || null,
        serviceFieldValue: ($body.find("#service-types-field").val() as string) || null,
        subscriptionFieldValue: ($body.find("#subscription-tier-field").val() as string) || null,
        address: ($body.find("#address-field").val() as string) || null,
        phone: ($body.find("#phone-field").val() as string) || null,
        contactPerson: ($body.find("#contact-person-field").val() as string) || null,
        description: ($body.find("#description-field").val() as string) || null,
        visibleText: $body.text().slice(0, 7000),
      };
      cy.writeFile("save-validation-before.json", snapshotBefore);
    });

    cy.contains("button, [role='button']", /^save$/i).then(($btn) => {
      cy.writeFile("save-button-state.json", {
        disabled: $btn.is(":disabled"),
        ariaDisabled: $btn.attr("aria-disabled"),
        className: $btn.attr("class"),
        text: $btn.text(),
      });
    });

    cy.contains("button, [role='button']", /^save$/i).click({ force: true });
    cy.wait(3000);

    cy.get("body").then(($body) => {
      const errors = Array.from($body.find(".ant-form-item-explain-error, [role='alert'], .error, .ant-message-notice-content"))
        .map((el) => (el.textContent || "").trim())
        .filter(Boolean);

      const snapshotAfter = {
        visibleText: $body.text().slice(0, 9000),
        errors,
      };

      cy.writeFile("save-validation-after.json", snapshotAfter);
    });
  });
});

