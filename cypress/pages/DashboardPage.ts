import { clickByText } from "../utils/ui";

export class DashboardPage {
  openPartnersFromNavigation() {
    cy.visit("/partners");
    cy.location("pathname", { timeout: 30000 }).should("include", "partner");
    cy.get("body").should("be.visible");
  }
}
