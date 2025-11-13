import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

const eslintConfig = defineConfig([
  // eslint-config-next/core-web-vitals includes @next/eslint-plugin-next
  ...nextVitals,
  // eslint-config-next/typescript rules are based on plugin:@typescript-eslint/recommended
  ...nextTs,
  // Enables eslint-plugin-prettier and eslint-config-prettier.
  // This will display prettier errors as ESLint errors. Make sure this is always the last configuration in the extends array.
  eslintPluginPrettierRecommended,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
  // Override rules here
  {
    files: ['**/*.{ts,tsx,mts,cts,js,mjs,cjs,jsx,mdx}'],
    rules: {
      'import/order': [
        'error',
        {
          groups: [
            ['builtin', 'external'],
            ['internal', 'parent', 'sibling', 'index', 'object'],
          ],
          pathGroups: [
            {
              pattern: '{@next/**,next,next/**,react}',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '@/**',
              group: 'internal',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['{@next/**,next,next/**,react}', '@/**'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'always',
        },
      ],
      'newline-before-return': 'error',
      'no-constant-binary-expression': 'error',
      'prettier/prettier': 'error',
      'sort-imports': [
        'error',
        {
          ignoreCase: true,
          ignoreMemberSort: false,
          ignoreDeclarationSort: true,
        },
      ],
      'spaced-comment': ['error', 'always'],
    },
  },
  {
    files: ['**/*.{ts,tsx,mts,cts,mdx}'],
    // TODO This doesn't work with next.js strangely. They're using babel parser vs tsc.
    // languageOptions: {
    //   parserOptions: {
    //     projectService: true,
    //   },
    // },
    rules: {
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-check': 'allow-with-description',
          'ts-expect-error': 'allow-with-description',
          'ts-ignore': 'allow-with-description',
          'ts-nocheck': 'allow-with-description',
        },
      ],
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        {
          assertionStyle: 'as',
        },
      ],
      // Works in conjunction with import/consistent-type-specifier-style, see below
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: false,
          fixStyle: 'separate-type-imports',
          prefer: 'type-imports',
        },
      ],
      '@typescript-eslint/explicit-function-return-type': [
        'error',
        {
          allowExpressions: true,
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      // TODO This rule needs languageOptions.parserOptions configured
      // '@typescript-eslint/no-redundant-type-constituents': 'error',
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              importNames: ['default'],
              message:
                "Please use only named imports, like: import { useCallback, useEffect, useState } from 'react'; And reference types with globally declared namespace React, like: React.FC",
            },
          ],
          patterns: [
            {
              group: ['app/*', '**./app', 'libs/*', '**./libs'],
              message:
                "Instead, import using '@/*' or disable the rule for this line if you know what you're doing.",
            },
          ],
        },
      ],
      // Using "noUnusedLocals": true in tsconfig instead
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-use-before-define': 'error',
      '@typescript-eslint/no-useless-empty-export': 'error',
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
    },
  },
  {
    files: ['**/*.{tsx,jsx,mdx}'],
    rules: {
      'react/jsx-no-useless-fragment': [
        'warn',
        {
          allowExpressions: true,
        },
      ],
      'react/jsx-boolean-value': 'error',
      'react/jsx-curly-brace-presence': [
        'error',
        {
          props: 'never',
          children: 'never',
        },
      ],
      'react/jsx-no-bind': 'error',
      'react/self-closing-comp': 'error',
    },
  },
]);

export default eslintConfig;
