const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 1440,
  viewportHeight: 900,
  defaultCommandTimeout: 12000,
  pageLoadTimeout: 90000,
  video: true,
  screenshotOnRunFailure: true,
  retries: {
    runMode: 2,
    openMode: 0,
  },
  chromeWebSecurity: false,
  env: {
    EMAIL: process.env.CYPRESS_EMAIL || "test_qa_ex@example.com",
    PASSWORD: process.env.CYPRESS_PASSWORD || "test_qa_ex@example.com",
  },
  e2e: {
    baseUrl: "https://dev.admin.avtoikonom.com",
    specPattern: "cypress/e2e/**/*.cy.{js,ts}",
    supportFile: "cypress/support/e2e.ts",
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
