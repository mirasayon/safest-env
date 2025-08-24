# safest-env

**A tiny TypeScript library for precise validation of environment variables using Zod.**

Lightweight, typed helper to validate `process.env` values at application startup and to convert/coerce common types (numbers, integers, booleans, URLs, emails, enums, etc.).

Repository: [github.com/mirasayon/safest-env](https://github.com/mirasayon/safest-env#readme)

NPM package: [www.npmjs.com/package/safest-env](https://www.npmjs.com/package/safest-env)

[![npm version](https://img.shields.io/npm/v/safest-env.svg)](https://www.npmjs.com/package/safest-env)

## Why

-   Avoid runtime crashes due to missing or malformed environment variables.
-   Keep validation logic in a single place and get typed `env` values for the rest of your app.
-   Built on top of [Zod](https://github.com/colinhacks/zod) so you can combine built-in validators with custom Zod schemas.

## Install

```bash
npm install safest-env
```

## Quick example

```ts
import { validateEnvironment, builtInSchemas as v } from "safest-env";
const env = validateEnvironment({
    NODE_ENV: v.enum(["development", "test", "production"] as const),
    PORT: v.integer(),
    DEBUG: v.stringbool().optional(),
});
// `env` is typed: env.PORT is number, env.NODE_ENV is 'development' | 'production', etc.
console.log("Port: ", env.PORT);
```

## API

### `validateEnvironment(config)`

Validate `process.env` against a record of Zod schemas.

-   **Input:** `{ [ENV_NAME]: ZodSchema }`
-   **Output:** typed record `{ [ENV_NAME]: ParsedValue }` or throws:
    -   `NoRequiredEnvVariableError` — if a required env var is missing or empty.
    -   `InvalidEnvVariableTypeError` — if a value fails validation; error contains `cause` and messages from Zod.

**Notes:**

-   This package is ESM-only and ships types
-   If a schema accepts `undefined` (e.g. `.optional()`), the variable is considered optional.
-   The function uses `schema.safeParse(process.env[ENV_NAME])` so it will coerce when you pass coercion schemas such as `z.coerce.number()`.

### `builtInSchemas`

A small helper collection returning common Zod schemas:

-   `.string()` — `z.string()`
-   `.email()` — `z.string().email()`
-   `.url()` — `z.string().url()`
-   `.number()` — `z.coerce.number()`
-   `.integer()` — `z.coerce.number().int()`
-   `.stringbool(opts?)` — string -> boolean coercion using common truthy/falsy values (configurable)
-   `.enum([...])` — `z.enum([...])`

## Errors

The library throws two custom error classes to help you catch and log problems early:

-   `NoRequiredEnvVariableError` — thrown when a non-optional env var is missing or the value is an empty string.
-   `InvalidEnvVariableTypeError` — thrown when a value fails schema validation. The error message contains Zod's `treeifyError(...).errors` list.

## License

MIT
