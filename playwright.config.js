// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    baseURL: 'https://www.alphavantage.co',
    extraHTTPHeaders: {
      'Accept': 'application/json'
    }
  },
  timeout: 30000,
  retries: 1,
});
