import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });
const config = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  { ignores: ['studio-ctc/**', 'out/**', 'test-results/**', 'playwright-report/**', '.claude/**', '.next/**', 'next-env.d.ts'] },
  {
    rules: {
      'no-restricted-syntax': ['error', {
        selector: "JSXAttribute[name.name=/^(href|next)$/] > Literal[value=/^\\//]",
        message: "Internal links come from ROUTES in content/routes.ts, not a string literal.",
      }],
    },
  },
];
export default config;
