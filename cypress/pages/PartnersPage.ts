import { PartnerData } from "../data/partnerFactory";

export class PartnersPage {
  openCreatePartnerForm() {
    cy.contains("button, a, [role='button']", /new partner|create partner|add partner|нов партньор/i, {
      timeout: 20000,
    }).click();
  }

  fillPartnerForm(data: PartnerData) {
    cy.get("#name-field", { timeout: 20000 }).clear().type(data.companyName);

    this.selectComboboxValue("#partner-type-field", data.type);
    this.selectComboboxValue("#service-types-field", data.serviceType);
    this.selectComboboxValue("#subscription-tier-field", data.subscriptionPlan);

    cy.get("#address-field").clear().type(data.address);
    cy.contains("div[role='option'], .pac-item", /sofia, bulgaria/i, { timeout: 20000 })
      .first()
      .click({ force: true });

    cy.get("#phone-field").clear().type(data.phone.replace(/^\+359/, ""));
    cy.get("#contact-person-field").clear().type(data.contactPerson);
    cy.get("#description-field").clear().type(data.description);

    cy.get('input[name="file-upload"]', { timeout: 20000 }).selectFile("cypress/fixtures/logo.svg", {
      force: true,
    });

    this.confirmLogoUploadIfNeeded();
  }

  savePartner() {
    cy.contains("button, [role='button']", /^save$/i, {
      timeout: 15000,
    })
      .scrollIntoView()
      .click({ force: true });
  }

  assertSaveSucceeded() {
    cy.location("pathname", { timeout: 30000 }).should((pathname) => {
      expect(pathname.toLowerCase()).to.not.match(/create|edit/);
    });
  }

  goToList() {
    cy.visit("/partners");
    cy.location("pathname", { timeout: 30000 }).should("include", "partner");
  }

  searchPartner(name: string) {
    cy.get("#search-partners", { timeout: 20000 }).clear().type(name);
    cy.wait(1500);
  }

  assertPartnerIsVisible(nameOrFragment: string) {
    cy.get("body", { timeout: 30000 }).should("contain.text", nameOrFragment);
  }

  openPartnerEditorByName(nameOrFragment: string) {
    cy.contains("tr", nameOrFragment, { timeout: 30000 }).within(() => {
      cy.get("#action-button", { timeout: 10000 }).click({ force: true });
    });

    cy.contains(".ant-menu-item, [role='menuitem']", /^edit$/i, { timeout: 10000 }).click({ force: true });
    cy.get("#name-field", { timeout: 20000 }).should("be.visible");
  }

  assertFormContains(data: PartnerData) {
    cy.get("#name-field", { timeout: 20000 }).should("have.value", data.companyName);
    cy.get("#phone-field").should(($input) => {
      expect(($input.val() as string).replace(/\s+/g, "")).to.include(data.phone.replace(/^\+359/, ""));
    });
    cy.get("#contact-person-field").should("have.value", data.contactPerson);
    cy.get("#description-field").should("have.value", data.description);
  }

  private selectComboboxValue(selector: string, value: string) {
    cy.get(selector, { timeout: 20000 }).should("exist").click({ force: true });

    cy.get("body").then(($body) => {
      const visibleDropdown = $body
        .find(".ant-select-dropdown")
        .filter((_, el) => (el as HTMLElement).offsetParent !== null)
        .last();

      const looseOption = new RegExp(this.escapeRegex(value).replace(/\s+/g, "\\s+"), "i");

      if (visibleDropdown.length > 0) {
        cy.wrap(visibleDropdown)
          .contains('.ant-select-item-option-content, [role="option"]', looseOption, { timeout: 20000 })
          .click({ force: true });
      } else {
        cy.contains('.ant-select-item-option-content, [role="option"], li, div', looseOption, {
          timeout: 20000,
        }).click({ force: true });
      }
    });
  }

  private confirmLogoUploadIfNeeded() {
    cy.wait(500);
    cy.get("body").then(($body) => {
      const visibleModal = $body
        .find(".ant-modal")
        .filter((_, el) => (el as HTMLElement).offsetParent !== null)
        .last();

      if (visibleModal.length === 0) {
        return;
      }

      cy.wrap(visibleModal).within(() => {
        cy.contains("button", /^save$/i, { timeout: 10000 }).click({ force: true });
      });

      cy.get("body").then(($bodyAfterSave) => {
        const confirmModal = $bodyAfterSave
          .find(".ant-modal")
          .filter((_, el) => (el as HTMLElement).offsetParent !== null)
          .last();

        if (confirmModal.length > 0) {
          cy.wrap(confirmModal).within(() => {
            cy.contains("button", /^ok$/i, { timeout: 10000 }).click({ force: true });
          });
        }
      });
    });
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
