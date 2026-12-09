import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist",
      "dev-dist",
      ".claude/**",
      // Prueba de concepto del servidor Showdown (Fase 0 del plan de combate): código de terceros.
      "showdown-poc/**",
      // Zona protegida (Regla de Oro #1): archivo de datos sin uso (nadie lo importa)
      // con un error de sintaxis preexistente. No se modifica; solo se excluye del lint.
      "src/lib/saveParser/parsers/gen4_charset.ts",
    ],
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
  {
    // Lectores de partidas: intocables por Regla de Oro #1. Se silencian reglas
    // puramente estilisticas para no forzar cambios en codigo protegido.
    files: ["src/lib/saveParser/**/*.ts"],
    rules: {
      "prefer-const": "off",
    },
  },
);
