# Copilot Instructions for Playwright Agent Demo

## Project Overview
This is a Playwright testing project (`playwright_agent_demo`) for browser automation and end-to-end testing. The project uses CommonJS modules and npm for dependency management.

## Key Architecture & Patterns

### Project Type
- **Technology Stack**: Playwright (browser automation framework)
- **Module System**: CommonJS (`"type": "commonjs"` in package.json)
- **Entry Point**: `index.js` (as defined in `main` field)

## Setup & Dependencies
- Install dependencies with `npm install` before adding Playwright tests
- Ensure `playwright` package is added to `package.json` dependencies
- Browser binaries are typically managed by Playwright's postinstall scripts

## Testing Conventions
- Tests are currently unconfigured - establish a test framework (Jest, Mocha, or Playwright's built-in test runner)
- When setting up tests, update the `test` script in `package.json` (currently just echoes an error)
- Playwright projects typically use configuration files (`playwright.config.js` or `playwright.config.ts`)

## Development Workflows
- **Running tests**: Will depend on chosen test framework once established
- **Debugging**: Use Playwright's debug mode with `--debug` flag
- **Browser launches**: Playwright typically runs in headless mode by default for CI/CD, headed mode for local development

## File Organization Guidance
When building out the project:
- Keep test files separate from source code (common pattern: `tests/` or `specs/` directory)
- Configuration files at project root: `playwright.config.js`
- Page objects or test utilities in dedicated directories to maintain test scalability
- Use CommonJS syntax throughout (require/module.exports, not ES6 imports)

## Important Notes
- Project is in initial state - establish core testing infrastructure early
- Document Playwright browser targets, timeouts, and retry logic in `playwright.config.js`
- Consider cross-browser testing setup (Chromium, Firefox, WebKit)
