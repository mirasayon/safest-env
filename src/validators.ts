import { z } from "zod";
/**
 * A small factory of commonly used Zod schemas for environment variables.
 * Each method returns a fresh schema so you can chain transforms or `.optional()` safely.
 */
export const builtInSchemas = new (class builtInSchemas {
    email = () => z.email();
    url = () => z.url();
    string = () => z.string();
    number = () => z.coerce.number();
    /**
     * A schema that parses string-like booleans.
     * Accepts configurable additional truthy/falsy values.
     * @default
     * truthy: ["1", "true"],
     * falsy: ["0", "false"],
     */
    stringbool = (extendsOpts?: { truthies?: string[]; falsies?: string[] }) => {
        if (extendsOpts) {
            const _truthies = extendsOpts.truthies ?? [];
            const _falsies = extendsOpts.falsies ?? [];
            return z.stringbool({
                truthy: ["1", "true", ..._truthies],
                falsy: ["0", "false", ..._falsies],
            });
        }
        return z.stringbool({
            truthy: ["1", "true"],
            falsy: ["0", "false"],
        });
    };
    integer = () => z.coerce.number().int();
    enum = <T extends readonly string[]>(enums: T) => {
        return z.enum(enums);
    };
})();
