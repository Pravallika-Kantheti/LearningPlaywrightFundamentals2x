# page.goto in Playwright

## Overview

`page.goto` is used to navigate to a URL in Playwright. It loads the page and waits for a specific state before proceeding.

**Syntax:**
```javascript
await page.goto(url, options);
```

---

## Arguments Table

| Argument | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `string` | — | The URL to navigate to. Can be absolute or relative. |
| `timeout` | `number` | `30000` | Max time (ms) to wait for navigation. `0` disables timeout. |
| `waitUntil` | `string` | `"load"` | When to consider navigation complete. |
| `referer` | `string` | — | Custom URL sent as the `Referer` HTTP header. |

---

## waitUntil Options

| Value | Meaning |
| :--- | :--- |
| `load` | Waits for the `load` event to fire (default). |
| `domcontentloaded` | Waits until the DOM is fully parsed and loaded. |
| `networkidle` | Waits until there are no network connections for at least 500ms. |
| `commit` | Waits until the network response is received (fastest, no DOM wait). |

---

## Understanding `referer`

The `referer` header tells the server **which page the user came from** before landing on the current URL.

### Why use it?

- Simulate traffic from Google, a partner site, or an ad campaign.
- Test websites that block or behave differently for direct traffic.
- Test referer-based logic like affiliate tracking.

### Example

```javascript
await page.goto('https://example.com/product', {
  referer: 'https://google.com/search?q=playwright'
});
```

> `example.com` will think the user came from a Google search.

---

## Example Usage

```javascript
// Basic navigation
await page.goto('https://example.com');

// With options
await page.goto('https://example.com', {
  waitUntil: 'networkidle',
  timeout: 60000
});

// Fast navigation (no wait for full load)
await page.goto('https://example.com', {
  waitUntil: 'domcontentloaded'
});

// With custom referer
await page.goto('https://example.com/product', {
  referer: 'https://google.com/search?q=playwright',
  waitUntil: 'networkidle'
});
```

---

## Notes

- Use `networkidle` when you need to ensure all API calls and assets are fully loaded.
- Use `domcontentloaded` for faster tests when you don't need to wait for images or stylesheets.
- Use `commit` for the fastest possible navigation when you only need the raw HTML response.
- `timeout: 0` disables the timeout entirely (use with caution).

---

# Locators in Playwright

## What are Locators?

**Locators** represent a way to **find and interact with elements** on a web page. They are the central piece of Playwright's auto-waiting and retry-ability mechanism.

Unlike raw element handles, locators are **lazy** — they find the element **only when an action is performed** (e.g., click, fill). This makes tests more resilient to dynamic pages.

---

## Why Use Locators?

| Feature | Benefit |
| :--- | :--- |
| **Auto-waiting** | Playwright waits for the element to be visible, enabled, and stable before acting. |
| **Retry-ability** | If the element changes, the locator retries the action automatically. |
| **Strict mode** | If multiple elements match, Playwright throws an error by default (prevents accidental clicks on wrong elements). |
| **Resilience** | Locators re-query the DOM each time, so they handle dynamic content. |

---

## Creating Locators

Use `page.locator()` with a CSS selector, XPath, or text-based selector:

```javascript
const locator = page.locator('button.submit');
```

---

## Built-in Locator Methods

Playwright provides **built-in locators** that are more resilient than raw CSS selectors:

| Method | Description | Example |
| :--- | :--- | :--- |
| `getByRole(role, options)` | Find by ARIA role (button, link, heading, etc.). | `page.getByRole('button', { name: 'Submit' })` |
| `getByText(text, options)` | Find by visible text. | `page.getByText('Welcome')` |
| `getByLabel(text, options)` | Find by associated `<label>` text. | `page.getByLabel('Password')` |
| `getByPlaceholder(text, options)` | Find by `placeholder` attribute. | `page.getByPlaceholder('Search')` |
| `getByTestId(testId)` | Find by `data-testid` attribute. | `page.getByTestId('login-button')` |
| `getByTitle(title, options)` | Find by `title` attribute. | `page.getByTitle('Close')` |
| `getByAltText(text, options)` | Find by `alt` text (images). | `page.getByAltText('Company logo')` |
| `locator(selector)` | Generic CSS/XPath selector. | `page.locator('.btn-primary')` |

---

## Example: Raw Selector vs. Built-in Locator

### Raw selector (less resilient)
```javascript
await page.click('button.submit'); // May break easily
```

### Built-in locator (recommended)
```javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

---

## Chaining & Filtering

You can chain and filter locators to narrow down elements:

```javascript
// Find a specific row in a table
const row = page.locator('tr').filter({ hasText: 'John Doe' });

// Find a button inside a specific card
const button = page.locator('.card').locator('button');
```

---

## Key Takeaways

- **Always prefer built-in locators** (`getByRole`, `getByText`, etc.) over raw CSS selectors.
- Locators **auto-wait** and **retry**, making tests stable.
- Locators enforce **strict mode** by default — one match = one action.
- Use `data-testid` (`getByTestId`) as a reliable fallback when text/role isn't stable.
