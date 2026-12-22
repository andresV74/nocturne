import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import testingLibrary from "eslint-plugin-testing-library";

export default defineConfig([
  {
    extends: [...next],
  },
  {
    files: ["tests/unit/**/*.{ts,tsx}", "tests/integration/**/*.{ts,tsx}"],
    plugins: { 'testing-library': testingLibrary },
    rules: testingLibrary.configs.react.rules,
  },
  {
    ignores: [
      "coverage/**",
      "playwright-report/**",
      "test-results/**",
      "blob-report/**",
      "playwright/.cache/**",
    ],
  },
]);
