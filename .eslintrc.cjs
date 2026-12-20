module.exports = {
  env: {
    browser: true,
    es2020: true,
    node: true,  // Add this line
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
  ],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
  },
  rules: {
    "react/prop-types": "off",
  },
};