import love from 'eslint-config-love'
import react from 'eslint-plugin-react'
import prettier from 'eslint-config-prettier'

const files = ['**/*.{js,jsx,mjs,ts,tsx}']

export default [
  { ignores: ['dist/', '.astro/', '.vercel/'] },
  { ...love, files },
  { ...react.configs.flat.recommended, files, settings: { react: { version: 'detect' } } },
  prettier
]
