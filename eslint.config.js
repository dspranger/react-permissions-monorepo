import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import prettier from "eslint-config-prettier";

export default tseslint.config(
    eslint.configs.recommended,
    tseslint.configs.recommended,
    react.configs.flat.recommended,
    react.configs.flat["jsx-runtime"],
    {
        // Manually wired because eslint-plugin-react-hooks hasn't fully migrated
        // to flat config format yet — plugins must be an object, not an array of strings
        plugins: { "react-hooks": reactHooks },
        rules: {
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
        },
    },
    prettier,
    {
        settings: {
            react: { version: "detect" },
        },
        rules: {
            "@typescript-eslint/consistent-type-imports": "error",
        },
    },
);
