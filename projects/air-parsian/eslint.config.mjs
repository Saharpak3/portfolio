import js from '@eslint/js'
import tseslint from 'typescript-eslint'
export default [
 {ignores:['.next/**','out/**','next-env.d.ts']},
 js.configs.recommended,
 ...tseslint.configs.recommended,
 {files:['**/*.mjs'], languageOptions:{globals:{process:'readonly'}}}
]
