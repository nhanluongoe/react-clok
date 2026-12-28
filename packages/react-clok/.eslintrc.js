/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ["@repo/eslint-config/react-internal.js"],
  parser: "@typescript-eslint/parser",
  rules: {
    // Allow imports named like browser globals, e.g. "screen" in the tests
    "no-redeclare": ["warn", { builtinGlobals: false }],
  },
};
