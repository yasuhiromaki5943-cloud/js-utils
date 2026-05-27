# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run all tests
npm test

# Run a single test file (same as npm test — there is only one test file)
node --test test/index.test.js
```

There is no build step, no lint command, and no bundler. The library is plain CommonJS and runs directly in Node.js.

## Architecture

This is a zero-dependency Node.js utility library. All functions live in `src/index.js` and are exported via `module.exports`. Tests use Node's built-in test runner (`node:test` + `node:assert/strict`) in `test/index.test.js`.

**Current functions:** `clamp`, `capitalize`, `unique`, `isNil`.

New utilities follow the same pattern: add the function to `src/index.js`, add it to the `module.exports` object, and add corresponding `describe`/`it` blocks in the test file.
