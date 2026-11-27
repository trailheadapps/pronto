"use strict";

const { defineConfig, globalIgnores } = require("eslint/config");
const salesforceLwcConfig = require("@salesforce/eslint-config-lwc/recommended");

module.exports = defineConfig([
  globalIgnores(["coverage/**"]),
  {
    files: ["**/lwc/**/*.js"],
    extends: [salesforceLwcConfig]
  }
]);
