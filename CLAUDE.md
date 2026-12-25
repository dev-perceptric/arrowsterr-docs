# Working in this repo

This repo is the public docs site, docs.arrowsterr.com. A push to `main` deploys it.

## Technical voice for every page

- Write precise, neutral reference docs. The reader is an SEO engineer, a technical marketer or a developer.
- Use the exact term, such as percentage points, idempotent, payload, canonical URL or HMAC-SHA256. Define a term once, and only when it's specific to Arrowsterr.
- Use present tense and active voice: "Arrowsterr caches the report for 3 hours." Use must, can and doesn't for rules.
- Every sentence adds a fact. More detail means more verified facts, never longer sentences.
- Keep a reason when it explains real behavior. Leave out pep talk, friendly sign-offs and soft openers such as "try" or "it helps to".
- Stay respectful to the reader and fair to other companies.
- Avoid em dashes, "not X, Y" and "X, not Y" patterns, groups of three used for rhythm, hype words (delve, unlock, leverage, seamless, robust, game-changer, supercharge), chatbot lines, sarcasm, "obviously" and "simply".

## What a page covers

Skip any item that has nothing real to say.

1. **Requirements:** plan, toolset, role and task cost, in a table near the top.
2. **How it works:** what triggers it, order of steps, schedule, time zone, retries and what is saved.
3. **Metrics:** the formula in a `text` code block, what's excluded, how it's rounded, and one worked example.
4. **Fields and options:** type or allowed values, default, limits and validation.
5. **States:** each status, and what moves between them.
6. **Data handling:** caching, retention, deduplication, what a delete removes, and what happens at a limit.
7. **Programmatic access:** links to the matching REST endpoint, MCP tool and webhook event.
8. **Errors:** the exact message, the cause and the fix.
9. **Related:** link cards at the end.

Use tables for reference data and numbered steps for procedures.

## Accuracy

- Check every fact, number and message against the app's code. If the code can't confirm it, leave it out and say so in your report.
- Write UI labels exactly as the app shows them, in bold.
- When a fact changes, search all of `src` for it, because limits, prices and task costs appear on several pages.
- Never publish internals: data suppliers, model names, prompts, environment variables, database tables, file paths, internal routes, internal cost caps or abuse thresholds. Describe the behavior a customer sees.

## Before you finish

- Search `src` for a heading's anchor before you rename the heading, because other pages may link to it.
- In MDX, escape `{` and `<` in prose, or put them in code.
- Run `npm run build`, then check internal links and anchors, and syntax-check any code sample you changed.
