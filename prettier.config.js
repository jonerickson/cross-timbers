/** @type {import('prettier').Options} */
module.exports = {
  singleQuote: true,
  semi: false,
  plugins: ['prettier-plugin-tailwindcss', 'prettier-plugin-organize-imports'],
  // Tailwind v4 keeps its config in CSS, so the class sorter needs pointing at it.
  tailwindStylesheet: './src/app/globals.css',
}
