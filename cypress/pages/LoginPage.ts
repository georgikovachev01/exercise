import { typeIntoFirstExisting } from "../utils/ui";

export class LoginPage {
  visit() {
    cy.visit("/login", { failOnStatusCode: false });
    cy.wait(2000);
  }

  login(email: string, password: string) {
    this.visit();

    // Strategy 1: Try to find and fill email input
    cy.get("input").then(($inputs) => {
      if ($inputs.length === 0) {
        cy.log("No inputs found on login page!");
        cy.screenshot("no-inputs-found");
        throw new Error("No input elements found on login page");
      }

      cy.log(`Found ${$inputs.length} input elements on page`);

      // Look for email-like inputs
      const emailInput = Array.from($inputs).find((el) => {
        const type = el.getAttribute("type");
        const name = (el.getAttribute("name") || "").toLowerCase();
        const placeholder = (el.getAttribute("placeholder") || "").toLowerCase();
        const id = (el.getAttribute("id") || "").toLowerCase();

        return (
          type === "email" ||
          name.includes("email") ||
          name.includes("username") ||
          placeholder.includes("email") ||
          placeholder.includes("username") ||
          id.includes("email")
        );
      });

      if (!emailInput) {
        cy.log("Could not find email input, using first input");
        cy.get("input").first().clear().type(email);
      } else {
        cy.wrap(emailInput).clear().type(email);
      }
    });

    // Strategy 2: Find and fill password
    cy.get("input").then(($inputs) => {
      const passwordInput = Array.from($inputs).find((el) => {
        const type = el.getAttribute("type");
        return type === "password";
      });

      if (passwordInput) {
        cy.wrap(passwordInput).clear().type(password, { log: false });
      } else {
        cy.log("No password input found, trying second input");
        cy.get("input").eq(1).clear().type(password, { log: false });
      }
    });

    // Strategy 3: Click login button
    cy.get("button").then(($buttons) => {
      const loginBtn = Array.from($buttons).find((el) =>
        /log in|login|sign in|submit|вход/i.test((el.textContent || "").trim())
      );

      if (loginBtn) {
        cy.wrap(loginBtn).click();
      } else {
        cy.log("No login button found by text, trying submit button");
        cy.get("button[type='submit']").first().click();
      }
    });

    // Wait for navigation away from login
    cy.url({ timeout: 30000 }).should("not.include", "/login");
  }
}
