/**
 * tests/index.test.ts
 *
 * Tests run against built `dist` ESM files, so we import the final compiled JS.
 *
 * To run:
 *   npm run build
 *   npm test
 */

import { describe, it, expect } from "vitest";
import { validateEnvironment, builtInSchemas as v } from "../dist/index.js";
import { NoRequiredEnvVariableError, InvalidEnvVariableTypeError } from "../dist/errors.js";

describe("validateEnvironment - basic flows", () => {
    it("parses and coerces types correctly", () => {
        process.env.PORT = "3000";
        process.env.NODE_ENV = "production";
        process.env.DEBUG = "true";
        process.env.ADMIN_EMAIL = "admin@example.com";

        const env = validateEnvironment({
            PORT: v.number(),
            NODE_ENV: v.enum(["development", "production"] as const),
            DEBUG: v.stringbool().optional(),
            ADMIN_EMAIL: v.email().optional(),
        });

        expect(typeof env.PORT).toBe("number");
        expect(env.PORT).toBe(3000);
        expect(env.NODE_ENV).toBe("production");
        expect(env.DEBUG).toBe(true);
        expect(env.ADMIN_EMAIL).toBe("admin@example.com");
    });

    it("throws NoRequiredEnvVariableError when required var missing or empty", () => {
        delete process.env.PORT;
        expect(() =>
            validateEnvironment({
                PORT: v.number(),
            }),
        ).toThrow(NoRequiredEnvVariableError);
    });

    it("throws InvalidEnvVariableTypeError for bad types", () => {
        process.env.PORT = "not-a-number";

        expect(() =>
            validateEnvironment({
                PORT: v.number(),
            }),
        ).toThrow(InvalidEnvVariableTypeError);
    });

    it("stringbool supports custom truthy/falsy arrays", () => {
        process.env.MY_FLAG = "yes";
        const env = validateEnvironment({
            MY_FLAG: v.stringbool({ truthies: ["yes"], falsies: [] }),
        });
        expect(env.MY_FLAG).toBe(true);
    });
});
