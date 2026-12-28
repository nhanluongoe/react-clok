/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ["@repo/eslint-config/next.js"],
  // Tool configs are not part of tsconfig.json, which the parser needs
  ignorePatterns: ["*.config.js", "*.config.mjs"],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: true,
  },
};
