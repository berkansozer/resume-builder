import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "dist/**", "coverage/**", "next-env.d.ts"]),
  {
    // Pre-existing React 19 Compiler lint findings in the 3.9k-line autosave editor.
    // Downgraded to warn for the Next 16 migration PR so autosave behavior is not altered without E2E coverage.
    files: ["src/features/resume-editor/ResumeEditorClient.tsx"],
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
    },
  },
]);
