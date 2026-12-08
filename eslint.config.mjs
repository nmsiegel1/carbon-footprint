import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: ['**/node_modules/', '**/build/', '**/dist/'],
  },
  js.configs.recommended,
  {
    rules: {
      'no-undef-init': 'error',
      'no-empty-function': 'error',
      curly: 'error',
      'dot-notation': 'error',
      eqeqeq: 'error',
      'default-case': 'error',
      'no-use-before-define': 'error',
      radix: 'off',
    },
  },
  // Express/GraphQL server (CommonJS)
  {
    files: ['server/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
  // React client (ES modules + JSX)
  {
    files: ['client/**/*.{js,jsx}'],
    languageOptions: {
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },
  {
    files: ['client/vite.config.js'],
    languageOptions: { globals: globals.node },
  },
  // turn off rules that conflict with Prettier; formatting is Prettier's job
  prettier,
];
