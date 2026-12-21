import js from "@eslint/js";
import unicorn from "eslint-plugin-unicorn";

/* eslint-disable array-element-newline */

export default [
  js.configs.all,
  unicorn.configs.all,
  {
    "languageOptions": {
      "ecmaVersion": 2021,
      "globals": {
        "console": "readonly",
        "document": "readonly",
        "DOMParser": "readonly",
        "fetch": "readonly",
        "Intl": "readonly",
        "location": "readonly",
        "require": "readonly",
        "URL": "readonly",
        "URLSearchParams": "readonly"
      },
      "sourceType": "commonjs"
    },
    "linterOptions": {
      "reportUnusedDisableDirectives": true
    },
    "rules": {
      "array-element-newline": [ "error", { "ArrayExpression": "always", "ArrayPattern": "never" } ],
      "indent": [ "error", 2 ],
      "init-declarations": "off",
      "max-lines": "off",
      "max-lines-per-function": "off",
      "max-params": "off",
      "max-statements": "off",
      "multiline-comment-style": [ "error", "separate-lines" ],
      "multiline-ternary": [ "error", "always-multiline" ],
      "new-cap": [ "error", { "capIsNew": false } ],
      "no-confusing-arrow": [ "error", { "allowParens": true } ],
      "no-extra-parens": [ "error", "functions" ],
      "no-magic-numbers": "off",
      "no-plusplus": "off",
      "no-ternary": "off",
      "object-curly-newline": [ "error", { "ObjectExpression": { "consistent": true }, "ObjectPattern": { "consistent": true }, "ImportDeclaration": "never", "ExportDeclaration": "never" } ],
      "one-var": [ "error", "never" ],
      "padded-blocks": [ "error", "never" ],
      "prefer-named-capture-group": "off",
      "sort-keys": "off",

      "unicorn/consistent-arrow-return-style": "off",
      "unicorn/name-replacements": [ "error", { "replacements": { "err": false, "props": false, "req": false, "res": false } } ],
      "unicorn/no-array-callback-reference": "off",
      "unicorn/no-magic-escape-sequences": "off",
      "unicorn/no-null": "off",
      "unicorn/no-this-outside-of-class": "off",
      "unicorn/no-unreadable-array-destructuring": "off",
      "unicorn/no-unreadable-new-expression": "off",
      "unicorn/no-unsafe-string-replacement": "off",
      "unicorn/prefer-await": "off",
      "unicorn/prefer-module": "off",
      "unicorn/prefer-query-selector": "off",
      "unicorn/prefer-string-raw": "off",
      "unicorn/prefer-temporal": "off",
      "unicorn/prefer-top-level-await": "off",
      "unicorn/prevent-abbreviations": "off",
      "unicorn/single-line-block-comment-style": [ "error", "multiline", { "ignore": [ /^@type(?:def)? /u ] } ]
    }
  },
  {
    "files": [
      "**/*.jsx"
    ],
    "languageOptions": {
      "parserOptions": {
        "ecmaFeatures": {
          "jsx": true
        }
      }
    }
  },
  {
    "files": [
      "**/*.mjs"
    ],
    "languageOptions": {
      "sourceType": "module"
    }
  }
];
