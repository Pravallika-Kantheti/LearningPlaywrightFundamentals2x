# Learning Playwright Fundamentals 2x

This repository contains sample tests and configurations for learning [Playwright](https://playwright.dev/) — a fast and reliable end-to-end testing framework for modern web apps.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)

## Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Pravallika-Kantheti/LearningPlaywrightFundamentals2x.git
   cd LearningPlaywrightFundamentals2x
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```bash
  npx playwright test
  ```

- Run tests in headed mode (see the browser):
  ```bash
  npx playwright test --headed
  ```

- Run a specific test file:
  ```bash
  npx playwright test tests/example.spec.ts
  ```

- View the HTML report:
  ```bash
  npx playwright show-report
  ```

## Project Structure

- `tests/` — Test files (e.g., `example.spec.ts`)
- `playwright.config.ts` — Playwright configuration
- `package.json` — Project dependencies
- `.gitignore` — Ignores `node_modules/`, test results, and Playwright reports

## Notes

- `node_modules/` and test artifacts (reports, traces) are excluded from version control.
- Refer to the [Playwright documentation](https://playwright.dev/docs/intro) for more details.
