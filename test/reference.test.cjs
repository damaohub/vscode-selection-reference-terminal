const assert = require('node:assert/strict')
const test = require('node:test')
const { formatSelectionReference } = require('../dist/reference.js')

test('formats a selected line with an at-sign and quoted path', () => {
  assert.equal(
    formatSelectionReference('src/file.ts', 4, 4, 12),
    '@"src/file.ts L5-L5"',
  )
})

test('does not include the next line when selection ends at its first column', () => {
  assert.equal(
    formatSelectionReference('src/file.ts', 2, 5, 0),
    '@"src/file.ts L3-L5"',
  )
})

test('includes the end line when the selection ends within it', () => {
  assert.equal(
    formatSelectionReference('src/file.ts', 2, 5, 8),
    '@"src/file.ts L3-L6"',
  )
})
