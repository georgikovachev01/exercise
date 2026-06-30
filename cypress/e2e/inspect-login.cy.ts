describe("Inspect login page structure (debug only)", () => {
  it("logs DOM structure to understand selectors", () => {
    cy.visit("/login", { failOnStatusCode: false });

    cy.get("body").then(($body) => {
      const html = $body.html();
      cy.log("=== FULL BODY ===");
      cy.log(html.substring(0, 2000));

      const inputs = $body.find("input");
      cy.log(`Found ${inputs.length} input elements`);

      inputs.each((i, el) => {
        cy.log(`Input ${i}: type=${el.getAttribute("type")} name=${el.getAttribute("name")} id=${el.getAttribute("id")} placeholder=${el.getAttribute("placeholder")}`);
      });

      const buttons = $body.find("button, [role='button']");
      cy.log(`Found ${buttons.length} buttons`);
      buttons.each((i, el) => {
        cy.log(`Button ${i}: ${el.textContent?.substring(0, 50)}`);
      });

      const labels = $body.find("label");
      cy.log(`Found ${labels.length} labels`);
      labels.each((i, el) => {
        cy.log(`Label ${i}: ${el.textContent?.substring(0, 50)}`);
      });
    });

    cy.screenshot("login-structure");
  });
});

