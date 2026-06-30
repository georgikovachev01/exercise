describe("Detailed login page inspection", () => {
  it("outputs actual element properties to console and file", { env: { logToConsole: true } }, () => {
    cy.visit("/login", { failOnStatusCode: false });

    cy.get("body").then(($body) => {
      // Find all input fields
      const inputs = $body.find("input");
      const inputDetails = Array.from(inputs).map((el, i) => ({
        index: i,
        type: el.getAttribute("type"),
        name: el.getAttribute("name"),
        id: el.getAttribute("id"),
        className: el.getAttribute("class"),
        placeholder: el.getAttribute("placeholder"),
        autocomplete: el.getAttribute("autocomplete"),
        value: el.getAttribute("value"),
        visible: el.offsetParent !== null
      }));
      cy.log(JSON.stringify(inputDetails, null, 2));

      // Find all clickable buttons
      const buttons = $body.find("button, [role='button']");
      const buttonDetails = Array.from(buttons).map((el, i) => ({
        index: i,
        text: el.textContent?.trim().substring(0, 100),
        className: el.getAttribute("class"),
        id: el.getAttribute("id"),
        type: el.getAttribute("type"),
        visible: el.offsetParent !== null
      }));
      cy.log("Buttons: " + JSON.stringify(buttonDetails, null, 2));

      // Try to find form elements
      const forms = $body.find("form");
      cy.log(`Found ${forms.length} forms`);
      forms.each((i, form) => {
        cy.log(`Form ${i} HTML: ${form.outerHTML.substring(0, 500)}`);
      });
    });
  });
});

