// eslint.config.mjs
import { FlatCompat } from '@eslint/eslintrc'
import globals from 'globals'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const compat = new FlatCompat({ baseDirectory: __dirname })

export default [
  // 1) Bring in "standard"
  ...compat.extends('standard'),

  // 2) Your project rules + explicit file targets
  {
    files: ['**/*.{js,mjs,cjs}'],           // <— tell ESLint what to lint
    ignores: ['**/node_modules/**', '**/dist/**', '**/build/**'],
    languageOptions: {
      globals: { ...globals.node, ...globals.jest }
    },
    rules: {
      semi: ['error', 'never']
    }
  }
]
