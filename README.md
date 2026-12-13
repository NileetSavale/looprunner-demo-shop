# looprunner-demo-shop

A tiny shop checkout with real bugs, for trying [Loop Runner](https://github.com/NileetSavale/ai-loop-runner) from Jira.
Money is in cents. No dependencies: `npm test` runs Node's own test runner.

Each bug has its own failing test, so a Jira work item can name it as the check:

| Work item | Check |
|---|---|
| Quantities are ignored at checkout | `node --test test/quantity.test.js` |
| A 10% coupon makes the order free | `node --test test/coupon.test.js` |
| Orders of exactly $50 still pay shipping | `node --test test/shipping.test.js` |
| Receipts show $12.5 instead of $12.50 | `node --test test/format.test.js` |
| Half a cent of tax is rounded down | `node --test test/tax.test.js test/refund.test.js` |
